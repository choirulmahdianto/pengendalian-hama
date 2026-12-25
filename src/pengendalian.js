/* Mesin halaman Pengendalian Hama Dunia - Informasi Serangga. (c) Choirul Mahdianto. Hak cipta dilindungi. */
(function(){
'use strict';
const KAT=[['reg','Regulasi & karantina'],['pan','Pemantauan & ambang'],['kul','Kultur teknis'],['fis','Fisik & mekanis'],['hay','Hayati'],['var','Varietas tahan'],['sem','Semiokimia & perangkap'],['kim','Kimiawi']];
const KN=Object.fromEntries(KAT);
const KAMUS='https://kamus.informasiserangga.com/istilah/';
const BLOG='https://www.informasiserangga.com/';
const OPTKPAGE='https://www.informasiserangga.com/p/basis-data-optk.html';
const R=document.getElementById('pengendalian-hama');const BASE=(R.dataset.sumber||'https://pengendalian.informasiserangga.com/').replace(/\/?$/,'/');
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
let D,items=[],st={src:'all',g:'',k:'',c:'',cty:'',q:'',scope:'all',n:60},glRe,glMap={};

async function load(){
  const r=await fetch(BASE+'data/data.json');const rd=r.body.getReader();let got=0,ch=[];
  for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;$('#ph-prog').textContent=Math.round(got/1024)+' KB'}
  const buf=new Uint8Array(got);let o=0;for(const c of ch){buf.set(c,o);o+=c.length}
  return JSON.parse(new TextDecoder().decode(buf));
}
function prep(){
  $('#ph-gd').textContent=D.gbifDate;
  for(const h of D.hama){const ctl=Object.values(h.c).flat().join(' ');
    items.push({id:h.id,type:'p',g:h.g,name:h.n,sci:h.s,h,cc:new Set(h.gb?Object.keys(h.gb.c):[]),cats:Object.keys(h.c),
      t:{nm:norm([h.n,h.en,h.s,h.f,h.o].join(' ')),host:norm(h.kom.join(' ')),ctl:norm(ctl+' '+h.r),med:'',dist:norm([...(h.gb?Object.keys(h.gb.c):[])].map(c=>D.cn[c]).join(' '))}})}
  for(const o of D.optk){const gc=D.gol[o.g]||{};const cc=new Set(o.c.match(/../g)||[]);
    items.push({id:'optk-'+o.i,type:o.k,g:o.g,name:o.u?o.u.split(',')[0]:o.n,sci:o.n,o,cc,cats:['reg',...Object.keys(gc).filter(k=>k!=='reg')],
      t:{nm:norm([o.n,o.u,o.y,o.t].join(' ')),host:norm(o.h),ctl:norm(Object.values(gc).flat().concat(o.x?Object.values(o.x).flat():[]).join(' ')),med:norm(o.m),dist:norm(o.s+' '+(o.d||'')+' '+[...cc].map(c=>D.cn[c]).join(' '))}})}
  for(const it of items)it.t.all=Object.values(it.t).join(' ');
  const g=D.gl.slice().sort((a,b)=>b[0].length-a[0].length);
  for(const x of g)glMap[x[0].toLowerCase()]=x;
  glRe=new RegExp('(^|[^A-Za-zÀ-ÿ0-9])('+g.map(x=>x[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-zÀ-ÿ0-9])','gi');
}
// ---------- map ----------
function mapSvg(id){
  return `<svg viewBox="0 0 ${D.map.w} ${D.map.h}" role="img" aria-label="Peta dunia" id="${id}">`+Object.entries(D.map.p).map(([c,d])=>`<path data-c="${c}" d="${d}"/>`).join('')+'</svg><div class="tip"></div><div class="legend"></div>';
}
const SH=['#cfe3d1','#9cc6a3','#6aa676','#3f7e4c','#1f4f2a'];
function shade(box,vals,unit,onClick){
  const svg=box.querySelector('svg'),tip=box.querySelector('.tip');
  const max=Math.max(0,...Object.values(vals));const lg=v=>max<=1?4:Math.min(4,Math.floor(Math.log(v)/Math.log(max)*4.999));
  for(const p of svg.querySelectorAll('path')){const v=vals[p.dataset.c];p.style.fill=v?SH[lg(v)]:'';p.setAttribute('aria-label',(D.cn[p.dataset.c]||p.dataset.c)+(v?': '+v+' '+unit:''))}
  const steps=[];if(max>0){for(let i=0;i<5;i++){const lo=i===0?1:Math.ceil(Math.exp(Math.log(max)*i/4.999));if(lo>max)break;steps.push([SH[i],lo])}}
  box.querySelector('.legend').innerHTML=(max?steps.map(([c,lo],i)=>{const hi=i<steps.length-1?steps[i+1][1]-1:max;return `<span><i style="background:${c}"></i>${lo===hi?lo.toLocaleString('id-ID'):lo.toLocaleString('id-ID')+'–'+hi.toLocaleString('id-ID')}</span>`}).join(''):'')+`<span>${esc(unit)} per negara</span>`;
  const show=(e,p)=>{const v=vals[p.dataset.c];tip.textContent=(D.cn[p.dataset.c]||p.dataset.c)+(v?': '+v.toLocaleString('id-ID')+' '+unit:': tidak ada catatan');tip.style.display='block';const r=box.getBoundingClientRect();let x=e.clientX-r.left+12;if(x>r.width-180)x-=200;tip.style.left=x+'px';tip.style.top=(e.clientY-r.top+12)+'px'};
  svg.onmousemove=e=>{if(e.target.tagName==='path')show(e,e.target);else tip.style.display='none'};
  svg.onmouseleave=()=>tip.style.display='none';
  svg.onclick=e=>{if(e.target.tagName==='path'){show(e,e.target);onClick&&onClick(e.target.dataset.c)}};
  const off=Object.keys(vals).filter(c=>vals[c]&&!D.map.p[c]);
  return off;
}
// ---------- home ----------
function filt(){
  const q=norm(st.q).trim().split(/\s+/).filter(Boolean);
  return items.filter(it=>{
    if(st.src==='p'&&it.type!=='p')return false;
    if(st.src==='A1'&&it.type!=='A1')return false;if(st.src==='A2'&&it.type!=='A2')return false;
    if(st.g&&it.g!==st.g)return false;
    if(st.k&&!(it.type==='p'?it.h.kom.includes(st.k):new RegExp('(^|\\W)'+norm(st.k)+'(\\W|$)').test(it.t.host)))return false;
    if(st.c&&!it.cats.includes(st.c))return false;
    if(st.cty&&!it.cc.has(st.cty))return false;
    const t=it.t[st.scope];return q.every(w=>t.includes(w));
  }).sort((a,b)=>(a.type==='p'?0:1)-(b.type==='p'?0:1)||(q.length&&(a.t.nm.includes(q[0])?0:1)-(b.t.nm.includes(q[0])?0:1))||0);
}
function card(it){
  if(it.type==='p'){const h=it.h;return `<li><a href="#${it.id}"><span class="tag p">Profil hama</span><span class="tag">${esc(h.o)}</span><b>${esc(h.n)}</b><em>${esc(h.s)}</em><small>${esc(h.kom.join(', '))} · ${Object.keys(h.c).length} cara pengendalian</small></a></li>`}
  const o=it.o;return `<li><a class="${o.k==='A1'?'o1':'o2'}" href="#${it.id}"><span class="tag ${o.k.toLowerCase()}">OPTK ${o.k}</span><span class="tag">${esc(o.g.toLowerCase())}</span><b><i>${esc(o.n)}</i></b>${o.u?`<em>${esc(o.u.split(',')[0])}</em>`:''}<small>${esc((o.h||'').slice(0,110))}${(o.h||'').length>110?'…':''}</small></a></li>`;
}
function renderHome(){
  const r=filt();
  const counts={all:items.length,p:items.filter(i=>i.type==='p').length,A1:items.filter(i=>i.type==='A1').length,A2:items.filter(i=>i.type==='A2').length};
  $('#ph-src').innerHTML=[['all','Semua'],['p','Profil hama utama'],['A1','OPTK A1'],['A2','OPTK A2']].map(([k,l])=>`<button type="button" class="chip" data-s="${k}" aria-pressed="${st.src===k}">${l} (${counts[k]})</button>`).join('');
  $('#ph-ctyf').innerHTML=st.cty?`<button type="button" class="cty" id="ph-cx" aria-label="Hapus filter negara">${esc(D.cn[st.cty]||st.cty)} ✕</button>`:'';
  $('#ph-cnt').textContent=r.length.toLocaleString('id-ID')+' hasil'+(st.cty?'':' · ketuk negara di peta untuk menyaring');
  $('#ph-res').innerHTML=r.slice(0,st.n).map(card).join('');
  $('#ph-more').hidden=r.length<=st.n;
  $('#ph-nores').innerHTML=r.length?'':`<div class="empty">Belum ada hasil di basis data ini.${st.q?` <br><button type="button" id="ph-gbq">Cari “${esc(st.q)}” di GBIF</button><div id="ph-gbr"></div>`:''}</div>`;
  const vals={};for(const it of r)for(const c of it.cc)vals[c]=(vals[c]||0)+1;
  shade($('#ph-hm'),vals,'jenis',c=>{st.cty=st.cty===c?'':c;st.n=60;renderHome()});
}
async function gbifLookup(q){
  const out=$('#ph-gbr');out.textContent='Mencari di GBIF…';
  try{
    const m=await (await fetch('https://api.gbif.org/v1/species/match?name='+encodeURIComponent(q))).json();
    if(!m.usageKey){out.textContent='Nama tidak ditemukan di GBIF.';return}
    const f=await (await fetch('https://api.gbif.org/v1/occurrence/search?taxonKey='+m.usageKey+'&facet=country&facetLimit=300&limit=0')).json();
    const vals={};for(const x of (f.facets[0]?.counts||[]))vals[x.name]=x.count;
    out.innerHTML=`<p><i>${esc(m.scientificName)}</i> · ${esc(m.order||'')} ${esc(m.family||'')} · ${f.count.toLocaleString('id-ID')} catatan</p><div class="mapbox">${mapSvg('gm')}</div><p class="small">Profil pengendalian untuk spesies ini belum tersedia. <a href="https://www.gbif.org/species/${m.usageKey}">Buka di GBIF</a></p>`;
    shade(out.querySelector('.mapbox'),vals,'catatan');
  }catch(e){out.textContent='Pencarian langsung ke GBIF berjalan setelah halaman terbit di blog; di pratinjau ini akses ke GBIF dibatasi.'}
}
// ---------- detail ----------
function link(txt,used){
  return esc(txt).replace(glRe,(m,pre,w)=>{const g=glMap[w.toLowerCase()];if(!g||used.has(g[3]))return m;used.add(g[3]);return pre+`<a class="k" href="${KAMUS}${g[3]}/" data-g="${esc(g[0].toLowerCase())}">${w}</a>`});
}
function tabs(cats){return `<div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-t="">Semua</button>`+cats.map(k=>`<button role="tab" aria-selected="false" data-t="${k}">${KN[k]}</button>`).join('')+'</div>'}
function secs(c,used,extra){return KAT.filter(([k])=>c[k]).map(([k,l])=>`<div class="sec" data-k="${k}"><h3>${l}</h3><ul>${c[k].map(x=>`<li>${link(x,used)}</li>`).join('')}</ul>${k==='kim'?'<p class="warn">Gunakan hanya pestisida yang terdaftar untuk komoditas dan hama tersebut di negara Anda, dengan dosis dan cara sesuai label. Nomor golongan IRAC, FRAC, dan HRAC membantu pergiliran bahan aktif agar tidak cepat resisten.</p>':''}${extra&&extra[k]||''}</div>`).join('')}
function gbTxt(gb){return `${gb.t.toLocaleString('id-ID')} catatan kejadian di GBIF dari ${Object.keys(gb.c).length} negara. Warna menunjukkan banyaknya catatan, bukan luas serangan.`}
// Profil tanpa hitungan GBIF tersimpan: ambil langsung dari GBIF lalu simpan di memori halaman.
async function gbifLive(h){
  const t=$('#ph-gbt');
  try{
    const m=await (await fetch('https://api.gbif.org/v1/species/match?name='+encodeURIComponent(h.gq||h.s))).json();
    if(!m.usageKey)throw 0;
    const f=await (await fetch('https://api.gbif.org/v1/occurrence/search?taxonKey='+m.usageKey+'&facet=country&facetLimit=300&limit=0')).json();
    const c={};for(const x of (f.facets[0]?.counts||[]))c[x.name]=x.count;
    h.gb={t:f.count,c};
    const it=items.find(i=>i.id===h.id);if(it)it.cc=new Set(Object.keys(c));
    if(location.hash.slice(1)!==h.id)return;
    t.innerHTML=gbTxt(h.gb)+' <span id="ph-off"></span>';
    const off=shade($('#ph-dm'),c,'catatan',null);
    if(off.length)$('#ph-off').textContent='Juga tercatat di wilayah kecil yang tidak tampak di peta: '+off.map(x=>D.cn[x]||x).join(', ')+'.';
  }catch(e){if(t&&location.hash.slice(1)===h.id)t.firstChild.textContent='Data GBIF belum bisa diambil. '}
}
/* topik artikel di blog: label Blogger yang cocok dengan komoditas, tipe, dan ordo profil */
const LBL=[
 [/^padi$|gabah/i,['Hama Padi','Padi']],
 [/^jagung$|sorgum/i,['Hama Jagung','Jagung']],
 [/kedelai|kacang tanah|kacang hijau|kacang-kacangan|ubi kayu|singkong|ubi jalar|talas/i,['Hama Palawija']],
 [/ubi jalar/i,['Ubi Jalar']],
 [/cabai|tomat|kubis|\bsawi\b|kentang|bawang|terung|mentimun|sayuran|brokoli|buncis|kembang kol|seledri|lobak|labu|pare|kangkung|paprika|kacang panjang/i,['Hama Sayuran']],
 [/cabai/i,['Cabai']],[/tomat/i,['Tomat']],[/^bawang$/i,['Bawang Merah']],
 [/jeruk|mangga|pepaya|pisang|melon|semangka|jambu biji|jambu air|^jambu$|belimbing|durian|nanas|salak|alpukat|stroberi|nangka|cempedak|sukun/i,['Hama Buah']],
 [/pisang/i,['Pisang']],
 [/kopi/i,['Hama Kopi','Kopi']],[/kakao/i,['Hama Kakao','Kakao']],
 [/kelapa|tebu|^teh$|tembakau|lada|karet|kapas|cengkeh|jambu mete|kina|abaka|jarak pagar|jahe|kapulaga|vanili/i,['Hama Perkebunan','Perkebunan & Kehutanan']],
 [/^kelapa$/i,['Kelapa']],[/tebu/i,['Tebu']],[/^teh$/i,['teh']],[/tembakau/i,['Tembakau']],[/cengkeh/i,['Cengkeh']],[/vanili/i,['Vanili']],
 [/jati|sengon|mahoni|tanaman berkayu|eucalyptus/i,['Hama Kehutanan','Perkebunan & Kehutanan']],
 [/beras|gabah|tepung|gudang/i,['Hama Gudang']],
 [/kesehatan|permukiman|rumah sakit/i,['Serangga Kesehatan']]
];
const ORDO=['Hemiptera','Lepidoptera','Coleoptera','Diptera','Blattodea','Thysanoptera'];
function topik(h){
  const out=[];const add=l=>{if(!out.includes(l))out.push(l)};
  add('Profil Hama');
  for(const k of h.kom)for(const [re,ls] of LBL)if(re.test(k))ls.forEach(add);
  if(h.t==='hama gudang')add('Hama Gudang');
  if(h.t==='vektor'){add('Serangga Kesehatan');add('Serangga Vektor')}
  if(/Tephritidae/.test(h.f))add('Lalat Buah');
  if(ORDO.includes(h.o))add(h.o);
  return `<p class="topik"><span>Artikel blog per topik:</span>${out.slice(0,7).map(l=>`<a href="${BLOG}search/label/${encodeURIComponent(l)}">${esc(l.charAt(0).toUpperCase()+l.slice(1))}</a>`).join('')}</p>`;
}
function renderP(h){
  const used=new Set();const c=h.c;
  const gb=h.gb;
  return `<button class="back" type="button" data-back>← Kembali ke pencarian</button>
  <div class="dh"><div>
  <span class="tag p">Profil hama utama</span><span class="tag">${esc(h.peran)}</span>
  <h2>${esc(h.n)}</h2><p class="sci"><i>${esc(h.s)}</i> ${esc(h.a)}</p>
  <p class="meta">${esc(h.o)}: ${esc(h.f)} · ${esc(h.en)}</p>
  <p class="lead">${link(h.r,used)}</p>
  <dl class="kv"><dt>Komoditas</dt><dd>${esc(h.kom.join(', '))}</dd><dt>Tipe kerusakan</dt><dd>${esc(h.t)}</dd></dl>
  <div class="links">${h.u?`<a href="${esc(h.u)}">Baca artikel lengkap</a>`:`<a href="${BLOG}search?q=${encodeURIComponent(h.s.replace(' spp.',''))}">Cari artikel di blog</a>`}${h.pt?`<a href="${BLOG}#peta=${encodeURIComponent(h.pt)}">Lihat di Peta Serangga</a>`:''}${h.ks?`<a href="${KAMUS}${esc(h.ks)}/">Lihat di kamus</a>`:''}${gb?`<a href="https://www.gbif.org/species/search?q=${encodeURIComponent(h.gq)}">Data GBIF</a>`:''}</div>
  ${topik(h)}
  </div><div>
  <div class="mapbox" id="ph-dm">${mapSvg('dms')}</div>
  <p class="small" id="ph-gbt">${gb?gbTxt(gb):'Mengambil data GBIF…'} <span id="ph-off"></span></p>
  </div></div>
  ${tabs(KAT.map(x=>x[0]).filter(k=>c[k]))}
  <div id="ph-secs">${secs(c,used)}</div>
  <div class="sec"><h3>Rujukan</h3><ol class="refs">${h.p.map(r=>`<li>${esc(r).replace(/(https:\/\/[^\s<]+)/g,'<a href="$1">$1</a>')}</li>`).join('')}</ol></div>`;
}
function renderO(o){
  const used=new Set();const gc=D.gol[o.g]||{};
  const c={reg:[D.gol._kat[o.k]],...gc};
  if(gc.reg)c.reg=[D.gol._kat[o.k],...gc.reg];
  const extra={reg:`<p class="small">${link(D.gol._reg,used)}</p>`};
  return `<button class="back" type="button" data-back>← Kembali ke pencarian</button>
  <div class="dh"><div>
  <span class="tag ${o.k.toLowerCase()}">OPTK ${o.k}</span><span class="tag">${esc(o.g.toLowerCase())}</span>
  <h2><i>${esc(o.n)}</i></h2>${o.u?`<p class="sci">${esc(o.u)}</p>`:''}
  <p class="meta">${esc(o.t)}</p>
  <dl class="kv"><dt>Inang</dt><dd>${esc(o.h||'–')}</dd><dt>Media pembawa</dt><dd>${esc(o.m||'–')}</dd>${o.d?`<dt>Sebaran di Indonesia</dt><dd>${esc(o.d)}</dd>`:''}<dt>Daerah sebar</dt><dd>${esc(o.s||'–')}</dd>${o.y?`<dt>Sinonim</dt><dd><i>${esc(o.y)}</i></dd>`:''}</dl>
  <div class="links"><a href="${OPTKPAGE}">Buka Basis Data OPTK</a><a href="https://www.gbif.org/species/search?q=${encodeURIComponent(o.n.split(' ').slice(0,2).join(' '))}">Cari di GBIF</a></div>
  </div><div>
  <div class="mapbox" id="ph-dm">${mapSvg('dms')}</div>
  <p class="small">Negara yang disebut dalam daftar OPTK sebagai daerah sebar. <span id="ph-off"></span></p>
  </div></div>
  ${o.x?`<div class="sec"><h3>Anjuran khusus ${o.xn?esc(o.xn.toLowerCase()):'spesies ini'}</h3>${o.xr?`<p class="lead">${link(o.xr,used)}</p>`:''}</div><div>${secs(o.x,used)}</div><div class="sec"><h3>Rujukan anjuran khusus</h3><ol class="refs">${o.xp.map(r=>`<li>${esc(r).replace(/(https:\/\/[^\s<]+)/g,'<a href="$1">$1</a>')}</li>`).join('')}</ol></div>`:''}
  <p class="warn">Prinsip pengendalian di bawah ini berlaku umum untuk golongan ${esc(o.g.toLowerCase())}${o.x?', melengkapi anjuran khusus di atas':', bukan rekomendasi khusus spesies ini'}. Untuk tindakan karantina resmi, rujuk Badan Karantina Indonesia.</p>
  ${tabs(KAT.map(x=>x[0]).filter(k=>c[k]))}
  <div id="ph-secs">${secs(c,used,extra)}</div>`;
}
function route(){
  const id=location.hash.slice(1);$('#ph-pop').style.display='none';
  const it=id&&items.find(i=>i.id===id);
  if(!it){$('#ph-detail').hidden=true;$('#ph-home').hidden=false;renderHome();return}
  $('#ph-home').hidden=true;const d=$('#ph-detail');d.hidden=false;
  d.innerHTML=it.type==='p'?renderP(it.h):renderO(it.o);
  const vals={};if(it.type==='p'){if(it.h.gb)Object.assign(vals,it.h.gb.c)}else for(const c of it.cc)vals[c]=1;
  const off=shade($('#ph-dm'),vals,it.type==='p'?'catatan':'disebut',null);
  if(it.type!=='p'){$('#ph-dm .legend').innerHTML='<span><i style="background:'+SH[4]+'"></i>Disebut sebagai daerah sebar</span>'}
  if(off.length)$('#ph-off').textContent='Juga tercatat di wilayah kecil yang tidak tampak di peta: '+off.map(c=>D.cn[c]||c).join(', ')+'.';
  if(it.type==='p'&&!it.h.gb)gbifLive(it.h);
  R.scrollIntoView();
}
// ---------- events ----------
function opts(sel,arr,first){sel.innerHTML=`<option value="">${first}</option>`+arr.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}
function bind(){
  const gs=[...new Set(items.map(i=>i.g))];
  opts($('#ph-fg'),gs.map(g=>[g,g.charAt(0)+g.slice(1).toLowerCase()]),'Semua golongan');
  opts($('#ph-fk'),D.kom.map(k=>[k,k]),'Semua komoditas');
  opts($('#ph-fc'),KAT,'Semua cara');
  const go=()=>{st.n=60;if(location.hash){history.pushState(null,'',location.pathname+location.search);route()}else renderHome()};
  $('#ph-q').addEventListener('input',e=>{st.q=e.target.value;go()});
  $('#ph-f').addEventListener('submit',e=>{e.preventDefault();go()});
  $('#ph-scope').addEventListener('change',e=>{st.scope=e.target.value;go()});
  $('#ph-fg').addEventListener('change',e=>{st.g=e.target.value;go()});
  $('#ph-fk').addEventListener('change',e=>{st.k=e.target.value;go()});
  $('#ph-fc').addEventListener('change',e=>{st.c=e.target.value;go()});
  $('#ph-more').addEventListener('click',()=>{st.n+=60;renderHome()});
  document.addEventListener('click',e=>{
    if(!e.target.closest('#pengendalian-hama')&&!e.target.closest('#ph-pop')){$('#ph-pop').style.display='none';return}
    const s=e.target.closest('[data-s]');if(s){st.src=s.dataset.s;st.n=60;renderHome();return}
    if(e.target.closest('#ph-cx')){st.cty='';renderHome();return}
    if(e.target.closest('#ph-gbq')){gbifLookup(st.q);return}
    if(e.target.closest('[data-back]')){history.pushState(null,'',location.pathname+location.search);route();return}
    const t=e.target.closest('[data-t]');if(t){for(const b of R.querySelectorAll('[data-t]'))b.setAttribute('aria-selected',b===t);for(const sc of document.querySelectorAll('#ph-secs .sec'))sc.hidden=!!t.dataset.t&&sc.dataset.k!==t.dataset.t;return}
    const k=e.target.closest('a.k'),pop=$('#ph-pop');
    if(k){e.preventDefault();const g=glMap[k.dataset.g];pop.innerHTML=`<b>${esc(g[0])}</b><div>${esc(g[2])}</div><a href="${KAMUS}${esc(g[3])}/">Buka di Kamus Istilah Serangga</a>`;const r=k.getBoundingClientRect();pop.style.display='block';pop.style.top=(r.bottom+window.scrollY+6)+'px';pop.style.left=Math.max(8,Math.min(r.left+window.scrollX,document.documentElement.clientWidth-pop.offsetWidth-8))+'px';return}
    if(!e.target.closest('#ph-pop'))pop.style.display='none';
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#ph-pop').style.display='none'});
  window.addEventListener('hashchange',route);
  window.addEventListener('popstate',route);
  /* tema blog menangkap klik tautan #... untuk gulir halus, jadi profil tidak terbuka; tangani lebih dulu di sini */
  window.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
    if(a.hostname!==location.hostname||a.pathname!==location.pathname||a.hash.length<2)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(a.search&&a.search!==location.search){location.assign(a.href);return}
    if(location.hash!==a.hash)history.pushState(null,'',location.pathname+location.search+a.hash);
    route();
  },true);
}
{const p=document.createElement('div');p.id='ph-pop';p.setAttribute('role','dialog');document.body.appendChild(p)}
load().then(d=>{D=d;prep();$('#ph-hm').innerHTML=mapSvg('hms');$('#ph-load').remove();bind();
  {const q=new URLSearchParams(location.search).get('cari');if(q){st.q=q.trim().slice(0,100);$('#ph-q').value=st.q}}
  route()}).catch(e=>{$('#ph-load').textContent='Data gagal dimuat. Muat ulang halaman.'});
})();
