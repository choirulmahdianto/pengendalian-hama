/* Lengkapi hitungan negara GBIF untuk profil hama yang belum punya data di data/gbif.txt.
   Dijalankan di GitHub Actions sebelum build. Bila GBIF tidak bisa dihubungi, data lama dipakai
   dan halaman mengambil data GBIF langsung saat profil dibuka. (c) Choirul Mahdianto */
const fs = require('fs');
const F = 'data/data.json';
const D = JSON.parse(fs.readFileSync(F, 'utf8'));
const get = async u => { const r = await fetch(u, { headers: { 'User-Agent': 'informasiserangga-build' } }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.json(); };
(async () => {
  let isi = 0, gagal = 0;
  for (const h of D.hama) {
    if (h.gb) continue;
    try {
      const m = await get('https://api.gbif.org/v1/species/match?name=' + encodeURIComponent(h.gq || h.s));
      if (!m.usageKey) { gagal++; continue; }
      const f = await get('https://api.gbif.org/v1/occurrence/search?taxonKey=' + m.usageKey + '&facet=country&facetLimit=300&limit=0');
      const c = {}; for (const x of (f.facets[0] && f.facets[0].counts) || []) c[x.name] = x.count;
      h.gb = { t: f.count, c }; isi++;
    } catch (e) { gagal++; console.warn('GBIF', h.s, e.message); }
  }
  if (isi) fs.writeFileSync(F, JSON.stringify(D));
  console.log(`GBIF: ${isi} profil dilengkapi, ${gagal} gagal`);
})().catch(e => console.warn('GBIF dilewati:', e.message));
