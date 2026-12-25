/* Halaman statis per profil hama (dapat dirayapi mesin pencari) + indeks + sitemap.
   Dipanggil dari build.js. (c) Choirul Mahdianto */
const fs = require('fs');
const SITE = 'https://pengendalian.informasiserangga.com/';
const BLOG = 'https://www.informasiserangga.com/';
const HUB = BLOG + 'p/pengendalian-hama-dunia.html';
const KAMUS = 'https://kamus.informasiserangga.com/istilah/';
const KAT = [['reg', 'Regulasi & karantina'], ['pan', 'Pemantauan & ambang'], ['kul', 'Kultur teknis'], ['fis', 'Fisik & mekanis'], ['hay', 'Hayati'], ['var', 'Varietas tahan'], ['sem', 'Semiokimia & perangkap'], ['kim', 'Kimiawi']];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const potong = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…'; };
const MIN_KOM = 3; // halaman komoditas hanya bila berisi minimal 3 hama, supaya tidak tipis
const slugKom = k => k.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function kerangka({ judul, desk, kanon, isi, jsonld }) {
  return `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(judul)}</title>
<meta name="description" content="${esc(desk)}">
<link rel="canonical" href="${kanon}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(judul)}"><meta property="og:description" content="${esc(desk)}"><meta property="og:url" content="${kanon}"><meta property="og:locale" content="id_ID"><meta property="og:site_name" content="Informasi Serangga">
<link rel="stylesheet" href="/assets/pengendalian.css">
<style>body{margin:0;background:#fff}main{max-width:1100px;margin:0 auto;padding:16px}.top{font:14px Arial,sans-serif;margin:0 0 12px}.top a{color:#2f5d3a}#pengendalian-hama h1{font-size:30px;font-weight:normal;margin:6px 0 0}#pengendalian-hama .idx{columns:2 18em;padding-left:20px}#pengendalian-hama .idx li{break-inside:avoid;margin:4px 0}</style>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head><body><main><nav class="top" aria-label="Jejak"><a href="${BLOG}">Informasi Serangga</a> › <a href="${HUB}">Pengendalian Hama</a> › <a href="/hama/">Daftar hama</a></nav>
<div id="pengendalian-hama">
${isi}
</div></main></body></html>
`;
}

function halamanHama(h, D) {
  const kanon = `${SITE}hama/${h.id}/`;
  const judul = `${h.n} (${h.s}): gejala dan cara pengendalian | Informasi Serangga`;
  const desk = potong(`${h.n} (${h.s}) pada ${h.kom.slice(0, 4).join(', ').toLowerCase()}. ${h.r}`, 158);
  const cara = KAT.filter(([k]) => h.c[k] && h.c[k].length);
  const secs = cara.map(([k, l]) => `<section class="sec"><h2>${l}</h2><ul>${h.c[k].map(x => `<li>${esc(x)}</li>`).join('')}</ul>${k === 'kim' ? '<p class="warn">Gunakan hanya pestisida yang terdaftar di Kementerian Pertanian untuk komoditas dan hama tersebut, dengan dosis dan cara sesuai label. Nomor golongan IRAC membantu pergiliran bahan aktif agar tidak cepat resisten.</p>' : ''}</section>`).join('\n');
  const refs = h.p.map(r => `<li>${esc(r).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')}</li>`).join('');
  const lain = D.hama.filter(x => x.id !== h.id && x.kom.some(k => h.kom.includes(k))).slice(0, 8);
  const links = [
    h.u ? `<a href="${esc(h.u)}">Baca artikel lengkap</a>` : '',
    `<a href="${HUB}#${h.id}">Buka di pencarian interaktif dan peta</a>`,
    h.ks ? `<a href="${KAMUS}${esc(h.ks)}/">Lihat di kamus</a>` : '',
  ].join('');
  const isi = `<article>
<span class="tag p">Profil hama utama</span><span class="tag">${esc(h.peran)}</span>
<h1>${esc(h.n)}</h1><p class="sci"><i>${esc(h.s)}</i> ${esc(h.a || '')}</p>
<p class="meta">${esc(h.o)}: ${esc(h.f)}${h.en ? ' · ' + esc(h.en) : ''}</p>
<p class="lead">${esc(h.r)}</p>
<dl class="kv"><dt>Komoditas</dt><dd>${h.kom.map(k => D._kh[k] >= MIN_KOM ? `<a href="/komoditas/${slugKom(k)}/">${esc(k)}</a>` : esc(k)).join(', ')}</dd><dt>Tipe kerusakan</dt><dd>${esc(h.t)}</dd><dt>Cara pengendalian</dt><dd>${cara.map(x => x[1]).join(', ')}</dd></dl>
<div class="links">${links}</div>
${secs}
<section class="sec"><h2>Rujukan</h2><ol class="refs">${refs}</ol></section>
${lain.length ? `<section class="sec"><h2>Hama lain pada komoditas yang sama</h2><ul>${lain.map(x => `<li><a href="/hama/${x.id}/">${esc(x.n)}</a> (<i>${esc(x.s)}</i>)</li>`).join('')}</ul></section>` : ''}
<p class="small">Disusun oleh Choirul Mahdianto untuk Informasi Serangga. Data diperbarui ${esc(D.gbifDate || '')}.</p>
</article>`;
  const jsonld = [{
    '@context': 'https://schema.org', '@type': 'Article', headline: `${h.n} (${h.s}): gejala dan cara pengendalian`, inLanguage: 'id',
    description: desk, url: kanon, author: { '@type': 'Person', name: 'Choirul Mahdianto' },
    publisher: { '@type': 'Organization', name: 'Informasi Serangga', url: BLOG },
    about: { '@type': 'Taxon', name: h.s, taxonRank: 'species', alternateName: [h.n, h.en].filter(Boolean) },
    citation: h.p,
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Informasi Serangga', item: BLOG },
      { '@type': 'ListItem', position: 2, name: 'Pengendalian Hama', item: HUB },
      { '@type': 'ListItem', position: 3, name: 'Daftar hama', item: SITE + 'hama/' },
      { '@type': 'ListItem', position: 4, name: h.n, item: kanon }]
  }];
  return kerangka({ judul, desk, kanon, isi, jsonld });
}


function halamanOptk(o, D) {
  const kanon = `${SITE}optk/${o.i}/`;
  const nama = o.xn || (o.u ? o.u.split(',')[0] : o.n);
  const sci = o.n.split(' ').slice(0, 2).join(' ');
  const judul = `${nama} (${sci}), OPTK ${o.k}: cara pengendalian | Informasi Serangga`;
  const desk = potong(`${nama} (${sci}) adalah OPTK ${o.k} menurut Kep. Kepala Barantin 571/2025${o.d ? ', tercatat di ' + o.d : ''}. Anjuran pengendalian khusus spesies dan prinsip karantina.`, 158);
  const sec = (c) => KAT.filter(([k]) => c[k] && c[k].length).map(([k, l]) => `<section class="sec"><h3>${l}</h3><ul>${c[k].map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('\n');
  const gc = Object.assign({}, D.gol[o.g] || {}); gc.reg = [D.gol._kat[o.k]].concat(gc.reg || []);
  const isi = `<article>
<span class="tag ${o.k.toLowerCase()}">OPTK ${o.k}</span><span class="tag">${esc(o.g.toLowerCase())}</span>
<h1>${esc(nama)}</h1><p class="sci"><i>${esc(o.n)}</i></p><p class="meta">${esc(o.t)}${o.u ? ' · ' + esc(o.u) : ''}</p>
${o.xr ? `<p class="lead">${esc(o.xr)}</p>` : ''}
<dl class="kv"><dt>Inang</dt><dd>${esc(o.h || '–')}</dd><dt>Media pembawa</dt><dd>${esc(o.m || '–')}</dd>${o.d ? `<dt>Sebaran di Indonesia</dt><dd>${esc(o.d)}</dd>` : ''}</dl>
<div class="links"><a href="${HUB}#optk-${o.i}">Buka di pencarian interaktif dan peta</a><a href="${BLOG}p/basis-data-optk.html">Basis Data OPTK</a></div>
<h2>Anjuran khusus spesies ini</h2>
${sec(o.x)}
<section class="sec"><h3>Rujukan</h3><ol class="refs">${o.xp.map(r => `<li>${esc(r).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')}</li>`).join('')}</ol></section>
<h2>Prinsip umum golongan ${esc(o.g.toLowerCase())}</h2>
<p class="warn">Butir di bawah berlaku umum untuk golongan ini. Untuk tindakan karantina resmi, rujuk Badan Karantina Indonesia.</p>
${sec(gc)}
<p class="small">Daftar OPTK: Keputusan Kepala Badan Karantina Indonesia No. 571 Tahun 2025. Disusun oleh Choirul Mahdianto untuk Informasi Serangga.</p>
</article>`;
  return kerangka({ judul, desk, kanon, isi, jsonld: {
    '@context': 'https://schema.org', '@type': 'Article', headline: `${nama} (${sci}): cara pengendalian`, inLanguage: 'id', description: desk, url: kanon,
    author: { '@type': 'Person', name: 'Choirul Mahdianto' }, about: { '@type': 'Taxon', name: sci }, citation: o.xp } });
}

module.exports = function bangunStatis(D, OUT) {
  const url = [];
  D._kh = {}; for (const h of D.hama) for (const k of h.kom) D._kh[k] = (D._kh[k] || 0) + 1;
  for (const h of D.hama) {
    fs.mkdirSync(`${OUT}/hama/${h.id}`, { recursive: true });
    fs.writeFileSync(`${OUT}/hama/${h.id}/index.html`, halamanHama(h, D));
    url.push(`${SITE}hama/${h.id}/`);
  }
  const optkX = D.optk.filter(o => o.x);
  for (const o of optkX) {
    fs.mkdirSync(`${OUT}/optk/${o.i}`, { recursive: true });
    fs.writeFileSync(`${OUT}/optk/${o.i}/index.html`, halamanOptk(o, D));
    url.push(`${SITE}optk/${o.i}/`);
  }
  // Indeks per komoditas
  const perKom = {};
  for (const h of D.hama) for (const k of h.kom) (perKom[k] = perKom[k] || []).push(h);
  const kom = Object.keys(perKom).filter(k => perKom[k].length >= MIN_KOM).sort((a, b) => a.localeCompare(b, 'id'));
  for (const k of kom) {
    const s = slugKom(k); fs.mkdirSync(`${OUT}/komoditas/${s}`, { recursive: true });
    const L = perKom[k].sort((a, b) => a.n.localeCompare(b.n, 'id'));
    const judul = `Hama ${k} dan cara pengendaliannya | Informasi Serangga`;
    const desk = potong(`${L.length} hama ${k.toLowerCase()} beserta gejala dan cara pengendaliannya: ${L.map(x => x.n).join(', ')}.`, 158);
    fs.writeFileSync(`${OUT}/komoditas/${s}/index.html`, kerangka({
      judul, desk, kanon: `${SITE}komoditas/${s}/`,
      isi: `<h1>Hama ${esc(k)}</h1><p class="lead">${L.length} profil hama pada ${esc(k.toLowerCase())}.</p><ul class="idx">${L.map(x => `<li><a href="/hama/${x.id}/">${esc(x.n)}</a> (<i>${esc(x.s)}</i>): ${esc(potong(x.r, 120))}</li>`).join('')}</ul>`
    }));
    url.push(`${SITE}komoditas/${s}/`);
  }
  // Indeks semua hama
  const semua = D.hama.slice().sort((a, b) => a.n.localeCompare(b.n, 'id'));
  fs.mkdirSync(`${OUT}/hama`, { recursive: true });
  fs.writeFileSync(`${OUT}/hama/index.html`, kerangka({
    judul: `Daftar ${semua.length} hama utama Indonesia dan cara pengendaliannya | Informasi Serangga`,
    desk: `Profil ${semua.length} hama utama padi, palawija, sayuran, buah, perkebunan, kehutanan, dan gudang di Indonesia, dengan cara pengendalian dan rujukan ilmiah.`,
    kanon: `${SITE}hama/`,
    isi: `<h1>Daftar hama utama</h1><p class="lead">${semua.length} profil hama dengan cara pengendalian per kategori dan rujukan ilmiah. Untuk pencarian, saringan, dan peta, buka <a href="${HUB}">Pengendalian Hama</a>.</p>
<h2>Menurut komoditas</h2><ul class="idx">${kom.map(k => `<li><a href="/komoditas/${slugKom(k)}/">${esc(k)}</a> (${perKom[k].length})</li>`).join('')}</ul>
${optkX.length ? `<h2>OPTK dengan anjuran khusus</h2><ul class=\"idx\">${optkX.map(o => `<li><a href=\"/optk/${o.i}/\">${esc(o.xn)}</a> (<i>${esc(o.n.split(' ').slice(0, 2).join(' '))}</i>), OPTK ${o.k}</li>`).join('')}</ul>` : ''}
<h2>Semua hama</h2><ul class="idx">${semua.map(x => `<li><a href="/hama/${x.id}/">${esc(x.n)}</a> (<i>${esc(x.s)}</i>)</li>`).join('')}</ul>`
  }));
  url.unshift(`${SITE}hama/`);
  fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
  return url.length;
};
