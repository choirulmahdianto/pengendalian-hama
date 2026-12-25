/* Bangun situs statis pengendalian.informasiserangga.com.
   Jalankan: node build.js  -> hasil di folder _site
   Build GAGAL bila data tidak lengkap, supaya situs lama tetap tayang. (c) Choirul Mahdianto */
const fs = require('fs');
const OUT = '_site';
const SITE = 'https://pengendalian.informasiserangga.com/';
const KAT = ['reg', 'pan', 'kul', 'fis', 'hay', 'var', 'sem', 'kim'];
const galat = [];

const D = JSON.parse(fs.readFileSync('data/data.json', 'utf8'));
const ids = new Set();
for (const h of D.hama) {
  if (ids.has(h.id)) galat.push(`hama ${h.id}: id ganda`); ids.add(h.id);
  for (const k of ['id', 'n', 's', 'o', 'f', 'r', 'g', 't', 'peran']) if (!h[k]) galat.push(`hama ${h.id}: kolom ${k} kosong`);
  for (const k of Object.keys(h.c)) if (!KAT.includes(k)) galat.push(`hama ${h.id}: kategori ${k} tidak dikenal`);
  if (!h.p || !h.p.length) galat.push(`hama ${h.id}: tanpa rujukan`);
  if (!h.kom || !h.kom.length) galat.push(`hama ${h.id}: tanpa komoditas`);
  if (h.u && !/^https:\/\/www\.informasiserangga\.com\//.test(h.u)) galat.push(`hama ${h.id}: tautan artikel bukan ke blog`);
  if (h.c.kim && !h.c.kim.length) galat.push(`hama ${h.id}: kategori kimia kosong`);
}
if (D.optk.length !== 854) galat.push(`jumlah OPTK ${D.optk.length}, seharusnya 854`);
for (const o of D.optk) if (!D.gol[o.g]) galat.push(`OPTK ${o.i}: golongan ${o.g} tanpa prinsip pengendalian`);
if (!D.map || !Object.keys(D.map.p).length) galat.push('peta kosong');
if (galat.length) { console.error('VALIDASI GAGAL:\n- ' + galat.join('\n- ')); process.exit(1); }

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + '/assets', { recursive: true });
fs.mkdirSync(OUT + '/data', { recursive: true });
fs.copyFileSync('src/pengendalian.css', OUT + '/assets/pengendalian.css');
fs.copyFileSync('src/pengendalian.js', OUT + '/assets/pengendalian.js');
fs.copyFileSync('data/data.json', OUT + '/data/data.json');
fs.copyFileSync('CNAME', OUT + '/CNAME');

const markup = fs.readFileSync('src/markup.html', 'utf8');
const blogger = `<link rel="stylesheet" href="${SITE}assets/pengendalian.css">\n${markup}<script src="${SITE}assets/pengendalian.js"></script>\n`;
fs.writeFileSync('halaman-blogger.html', blogger);
fs.writeFileSync(OUT + '/index.html', `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pengendalian Hama Dunia | Informasi Serangga</title>
<meta name="description" content="Cari cara pengendalian hama utama dan OPTK dari seluruh dunia, dengan istilah kamus, rujukan ilmiah, dan peta negara tempat hama dilaporkan.">
<link rel="canonical" href="https://www.informasiserangga.com/p/pengendalian-hama-dunia.html">
<link rel="stylesheet" href="assets/pengendalian.css">
<style>body{margin:0;background:#fff}main{max-width:1100px;margin:0 auto;padding:16px}.top{font:14px Arial,sans-serif;margin:0 0 12px}.top a{color:#2f5d3a}</style>
</head><body><main><p class="top"><a href="https://www.informasiserangga.com/">Informasi Serangga</a> · <a href="https://www.informasiserangga.com/p/pengendalian-hama-dunia.html">Buka di blog</a></p>
${markup.replace('data-sumber="' + SITE + '"', 'data-sumber="/"')}</main><script src="assets/pengendalian.js"></script></body></html>
`);
const nStatis = require('./src/statis.js')(D, OUT);
console.log(`Halaman statis: ${nStatis}`);
console.log(`OK: ${D.hama.length} profil hama, ${D.optk.length} OPTK, ${D.gl.length} istilah kamus`);
