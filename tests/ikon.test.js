// Setiap ikon yang dipakai index.html harus ada dan ikut disalin saat build; kalau tidak, ikonnya 404 di situs.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');

test('ikon di index.html ada dan masuk daftar build', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const build = fs.readFileSync(path.join(ROOT, 'scripts', 'build-cloudflare.mjs'), 'utf8');
  const ikon = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ikon.length, 2);
  for (const f of ikon) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), f);
    assert.ok(build.includes(`'${f}'`), `${f} belum ada di build-cloudflare.mjs`);
  }
});
