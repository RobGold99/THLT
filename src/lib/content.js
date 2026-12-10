'use strict';

// Where the site's content comes from.
// With Supabase configured: the published rows of site_content, projects and services,
// merged over the defaults and kept in memory for CONTENT_CACHE_MS (30 s by default).
// Without Supabase, or if it cannot be reached: the defaults in src/data/defaults.js
// (or the last content that loaded successfully), so the site never goes down with it.

const config = require('../config');
const defaults = require('../data/defaults');
const Shape = require('../../public/assets/js/shape');
const supabase = require('./supabase');

const fallbackState = () => ({ blocks: Shape.mergeBlocks(defaults.blocks, {}), projects: defaults.projects, services: defaults.services, pages: [], source: 'defaults' });

let cached = null;      // { state, at }
let inflight = null;
let lastGood = null;
let pagesWarned = false;

function build(state) {
  const client = Shape.client(state);
  const bySlug = new Map(client.projects.map((p) => [p.slug, p]));
  return {
    ...client,
    state,
    source: state.source,
    bySlug,
    projectPage: (slug) => Shape.projectPage(state.projects, slug),
    pages: Shape.publishedPages(state.pages),
    customPage: (slug) => Shape.customPage(state.pages, slug)
  };
}

async function load() {
  if (!supabase.enabled()) return build(fallbackState());
  try {
    const [rows, projects, services, pages] = await Promise.all([
      supabase.select('site_content', 'select=key,data'),
      supabase.select('projects', 'select=*&published=eq.true&order=sort_order.asc,created_at.asc'),
      supabase.select('services', 'select=*&published=eq.true&order=sort_order.asc,created_at.asc'),
      // new pages (migration 0002); a missing table just means no new pages yet
      supabase.select('pages', 'select=*&published=eq.true&order=sort_order.asc,created_at.asc').catch((err) => {
        if (!pagesWarned) { pagesWarned = true; console.warn('[content] pages not loaded (' + err.message + '). Run supabase/migrations/0002_pages.sql to enable new pages.'); }
        return [];
      })
    ]);
    const saved = {};
    (rows || []).forEach((r) => { saved[r.key] = r.data; });
    const state = {
      blocks: Shape.mergeBlocks(defaults.blocks, saved),
      // an empty table means the seed has not been run yet: keep showing the defaults
      projects: projects && projects.length ? projects : defaults.projects,
      services: services && services.length ? services : defaults.services,
      pages: pages || [],
      source: 'supabase'
    };
    lastGood = build(state);
    return lastGood;
  } catch (err) {
    console.error('[content] ' + err.message + ' (showing ' + (lastGood ? 'the last loaded content' : 'the built-in content') + ')');
    return lastGood || build(fallbackState());
  }
}

async function getContent() {
  const ttl = config.supabase.cacheMs;
  if (cached && Date.now() - cached.at < ttl) return cached.content;
  if (!inflight) {
    inflight = load().then((content) => {
      cached = { content, at: Date.now() };
      inflight = null;
      return content;
    }, (err) => { inflight = null; throw err; });
  }
  // serve slightly stale content instantly while the refresh runs
  if (cached) return cached.content;
  return inflight;
}

function clearCache() { cached = null; }

module.exports = { getContent, clearCache, fallbackState };
