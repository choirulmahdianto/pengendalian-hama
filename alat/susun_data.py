# Susun data/data.json dari data/hama.js, data/hama-tambahan.js, data/peta-hama.txt, data/golongan.js, data/gbif.txt, repo optk-indonesia, dan repo kamus-serangga.
# Jalankan dari folder repo: node alat/peta.js && python3 alat/susun_data.py
import json,re,sys,subprocess,unicodedata
import os
A=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(A)
sys.path.insert(0,A)
from negara import codes,NM
OPTK=os.environ.get('OPTK_REPO','../optk-indonesia');KAMUS=os.environ.get('KAMUS_REPO','../kamus-serangga')
hama=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("'+R+'/data/hama.js").concat(require("'+R+'/data/hama-tambahan.js"))))']))
# spesies hama yang juga ada di Peta Serangga beranda (nama ilmiah profil|nama di peta)
peta={}
for line in open(R+'/data/peta-hama.txt'):
  line=line.strip()
  if line and not line.startswith('#'):
    a,b=(line.split('|')+[line])[:2]; peta[a]=b
gol=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("'+R+'/data/golongan.js")))']))
# GBIF
gb={}
for line in open(R+'/data/gbif.txt'):
  line=line.strip()
  if not line: continue
  n,t,cc=line.split('|')
  gb[n]={'t':int(t),'c':{a:int(b) for a,b in (x.split(':') for x in cc.split(',') if x)}}
alias={'Leptocorisa oratorius':'Leptocorisa oratoria','Helopeltis spp.':'Helopeltis','Nothopeus spp.':'Nothopeus'}
for h in hama:
  key=h['s'] if h['s'] in gb else alias.get(h['s'])
  if key not in gb: print('no gbif',h['s'])
  h['gb']=gb.get(key)
  h['gq']=key or h['s']
  if h['s'] in peta: h['pt']=peta[h['s']]
# OPTK
khusus={k['i']:k for k in json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("'+R+'/data/optk-khusus.js")))']))}
d=[]
for i in range(1,6): d+=json.load(open(f'{OPTK}/data/optk-{i}.json'))
def syn(raw,nm):
  m=re.findall(r'Syn\.\s*([^)]*)\)',raw)
  return '; '.join(m)[:600]
optk=[]
for x in d:
  sp=' '.join(x['nm'].split()[:2]).lower()
  link=[h['id'] for h in hama if h['s'].lower().startswith(sp) or sp==h['s'].lower()]
  o={'i':x['id'],'k':x['k'],'g':x['g'],'n':x['nm'],'t':x['tx'],'u':x['um'],'h':x['in'],'m':x['md'],'s':x['sb'],'c':''.join(codes(x['sb']+' '+(x['id_sb'] or ''))) ,'y':syn(x['raw'],x['nm'])}
  if x['id_sb']: o['d']=x['id_sb']
  if x['k']=='A2' and 'ID' not in o['c']: o['c']+='ID'
  if link: o['p']=link[0]
  if x['id'] in khusus:
    k=khusus[x['id']]; o['x']=k['c']; o['xp']=k['p']; o['xn']=k['n']
    if k.get('r'): o['xr']=k['r']
  optk.append(o)
# kamus
K=json.load(open(KAMUS+'/data/istilah.json'))
def norm(s): return unicodedata.normalize('NFD',(s or '').lower()).encode('ascii','ignore').decode() if False else ''.join(ch for ch in unicodedata.normalize('NFD',(s or '').lower()) if unicodedata.category(ch)!='Mn')
def slug(s): return re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',norm(s))) or 'istilah'
used=set();items=[]
for r in K['istilah']:
  u=slug(r[0]);n=2
  while u in used: u=slug(r[0])+'-'+str(n);n+=1
  used.add(u);items.append((r[0],r[2],r[3],u))
stop={'hama','serangga','tanaman','padi','jagung','kedelai','kopi','kakao','kelapa','tomat','cabai','buah','daun','batang','akar','telur','umbi','kubis','sawi','jeruk','pepaya','sengon','beras','gabah','larva','kumbang','ngengat','lalat','kutu','tungau','label','virus','bakteri','nyamuk','kecoak','rayap','semut','sayap','benih','biji','bunga','pucuk','tunas','madu','gula','minyak','air','lampu','pupuk','sawah','gudang','kebun','musim','populasi','koloni','inang','generasi','spesies','genus','famili','ordo','kelas','alam','koksi'}
cand=[(t,k,dd,u) for (t,k,dd,u) in items if k in 'HJEMPUFQA' and len(t)>=4 and norm(t) not in stop]
texts=[]
for h in hama:
  texts.append(h['r']); [texts.extend(v) for v in h['c'].values()]
for g,v in gol.items():
  if isinstance(v,dict): [texts.extend(x) for x in v.values()]
  elif isinstance(v,str): texts.append(v)
big=norm(' \n '.join(texts))
gl={}
for (t,k,dd,u) in sorted(cand,key=lambda x:-len(x[0])):
  if re.search(r'(?<![a-z0-9])'+re.escape(norm(t))+r'(?![a-z0-9])',big):
    if norm(t) in gl: continue
    gl[norm(t)]=[t,k,dd,u]
# also explicit terms for 'Istilah terkait' per hama: species name entries
names={norm(t):(t,k,dd,u) for (t,k,dd,u) in items}
for h in hama:
  for q in [h['s'],h['n']]:
    if norm(q) in names:
      t,k,dd,u=names[norm(q)]; gl[norm(t)]=[t,k,dd,u]; h['ks']=u
print('glosarium',len(gl))
mp=json.load(open(A+'/peta.json'))
en=json.load(open(os.path.join(NM,'i18n-iso-countries/langs/id.json')))['countries']
cn={k:(v[0] if isinstance(v,list) else v) for k,v in en.items()}
cn['XK']='Kosovo'
drop={'Kepala','Media','Vestalis','Ulat','Kontainer','Rentan','Bebek di sawah','Konservasi','Nektar','Gerekan','Bera'}
gl={k:v for k,v in gl.items() if v[0] not in drop}
kom=[];[kom.append(x) for h in hama for x in h['kom'] if x not in kom]
bundle={'kom':sorted(kom),'hama':hama,'gol':gol,'optk':optk,'gl':list(gl.values()),'map':mp,'cn':cn,'gbifDate':'11 Desember 2026'}
s=json.dumps(bundle,ensure_ascii=False,separators=(',',':'))
open(R+'/data/data.json','w').write(s)
print('bundle bytes',len(s.encode()))
