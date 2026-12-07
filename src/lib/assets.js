'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { publicDir, isProd } = require('../config');

// Adds a content hash to CSS/JS URLs (e.g. /assets/css/site.css?v=1a2b3c4d) so browsers can
// cache them for a long time and still pick up every change straight after a deploy.
const cache = new Map();

function asset(urlPath) {
  if (isProd && cache.has(urlPath)) return cache.get(urlPath);
  let out = urlPath;
  try {
    const buf = fs.readFileSync(path.join(publicDir, urlPath));
    out = urlPath + '?v=' + crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
  } catch (e) { /* missing file: return the plain path */ }
  cache.set(urlPath, out);
  return out;
}

module.exports = { asset };
