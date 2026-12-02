// Tes kamus ID | EN: jalankan `node --test "tests/*.test.js"` dari folder repo.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const baca = (berkas) => fs.readFileSync(path.join(ROOT, berkas), 'utf8');
const { KAMUS, isi } = require('../RCSD-bahasa.js');

function dekode(s) {
  return s
    .replace(/&rsquo;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function uraiAtribut(nilai) {
  return nilai.split(';').map((b) => b.split(':').map((x) => x.trim())).filter((p) => p[0] && p[1]);
}

function lengkap(k, asal) {
  assert.ok(KAMUS[k], `${asal}: kunci "${k}" tidak ada di kamus`);
  assert.ok(KAMUS[k].id && KAMUS[k].en, `${asal}: kunci "${k}" harus punya id dan en`);
}

test('index.html: setiap data-i18n ada di kamus dan teksnya sama dengan kamus.id', () => {
  const isiHtml = baca('index.html');
  let n = 0;
  for (const [, , k, dalam] of isiHtml.matchAll(/<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi)) {
    n++;
    lengkap(k, 'index.html');
    assert.ok(!dalam.includes('<'), `elemen "${k}" berisi tag lain`);
    assert.equal(dekode(dalam), KAMUS[k].id, `teks "${k}"`);
  }
  for (const [, atribut, nilai] of isiHtml.matchAll(/<[a-z0-9]+\b([^>]*\sdata-i18n-attr="([^"]+)"[^>]*)>/gi)) {
    for (const [nama, k] of uraiAtribut(nilai)) {
      n++;
      lengkap(k, 'index.html');
      const m = new RegExp(`\\s${nama}="([^"]*)"`).exec(atribut);
      assert.ok(m, `atribut ${nama} untuk "${k}" tidak ada`);
      assert.equal(dekode(m[1]), KAMUS[k].id, `atribut ${nama} "${k}"`);
    }
  }
  assert.ok(n > 10);
  assert.match(isiHtml, /<html lang="id">/);
});

test('index.html memuat bahasa.js lalu RCSD-bahasa.js di head', () => {
  const head = baca('index.html').split('</head>')[0];
  const a = head.indexOf('<script src="/assets/js/bahasa.js"></script>');
  const b = head.indexOf('<script src="RCSD-bahasa.js"></script>');
  assert.ok(a > -1 && b > a);
});

test('setiap t("kunci") di RCSD-calculator.js ada di kamus', () => {
  const js = baca('RCSD-calculator.js');
  // Semua literal berbentuk kunci ("awalan.nama"), termasuk di dalam t(a ? "x.y" : "x.z").
  // Hanya awalan yang dipakai kamus (mis. "acad.lin" di skrip AutoLISP bukan kunci).
  const awalan = new Set(Object.keys(KAMUS).map((k) => k.split('.')[0]));
  const kunci = [...js.matchAll(/"([a-z]+)\.([a-zA-Z]+)"/g)]
    .filter((m) => awalan.has(m[1]))
    .map((m) => `${m[1]}.${m[2]}`);
  assert.ok(kunci.length > 5);
  for (const k of kunci) lengkap(k, 'RCSD-calculator.js');
});

test('placeholder {…} sama di id dan en', () => {
  for (const [k, v] of Object.entries(KAMUS)) {
    const p = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
    assert.equal(p(v.id), p(v.en), k);
  }
});

test('isi mengganti placeholder', () => {
  assert.equal(isi('{a} pada {b} mm', { a: 'εs1', b: 5 }), 'εs1 pada 5 mm');
  assert.equal(isi('tanpa', undefined), 'tanpa');
});

test('build Cloudflare ikut menyalin RCSD-bahasa.js', () => {
  assert.match(baca('scripts/build-cloudflare.mjs'), /'RCSD-bahasa\.js'/);
});
