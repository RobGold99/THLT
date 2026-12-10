'use strict';

// Minimal Supabase REST client for the server (plain fetch, no extra packages).
const config = require('../config');

const sb = config.supabase;
const enabled = () => !!(sb.url && sb.anonKey);
const isJwt = (k) => /^eyJ/.test(k || '');

async function request(pathAndQuery, { method = 'GET', key = sb.anonKey, token, body, prefer } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), sb.timeoutMs);
  try {
    const res = await fetch(sb.url + pathAndQuery, {
      method,
      signal: ctrl.signal,
      headers: {
        apikey: key,
        // A signed-in user's token goes in Authorization. The new sb_publishable_/sb_secret_ keys must
        // only be sent as apikey (Supabase rejects them as a Bearer token); legacy JWT keys may be sent as both.
        ...(token ? { Authorization: 'Bearer ' + token } : isJwt(key) ? { Authorization: 'Bearer ' + key } : {}),
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(prefer ? { Prefer: prefer } : {})
      },
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      const err = new Error(`Supabase ${method} ${pathAndQuery.split('?')[0]} failed: ${res.status} ${(data && (data.message || data.msg)) || ''}`.trim());
      err.status = res.status;
      throw err;
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

const select = (table, query = 'select=*') => request(`/rest/v1/${table}?${query}`);

// Saves a contact message. Needs the service role key (the table is closed to the public).
function insertMessage(row) {
  if (!sb.url || !sb.serviceKey) return Promise.resolve(false);
  return request('/rest/v1/messages', { method: 'POST', key: sb.serviceKey, body: row, prefer: 'return=minimal' }).then(() => true);
}

// Checks a dashboard user's access token: true if it is valid and the user is on the admin list.
async function isAdminToken(token) {
  if (!enabled() || !token) return false;
  try {
    const ok = await request('/rest/v1/rpc/is_admin', { method: 'POST', token, body: {} });
    return ok === true;
  } catch (e) {
    return false;
  }
}

module.exports = { enabled, request, select, insertMessage, isAdminToken };
