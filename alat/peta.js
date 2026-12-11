// Proyeksikan peta dunia (Equal Earth) menjadi path SVG per kode ISO2.
// Butuh: npm i world-atlas@2.0.2 i18n-iso-countries@7.11.3 topojson-client@3.1.0
const topo=require('topojson-client');
const t=require('world-atlas/countries-110m.json');
const codes=require('i18n-iso-countries/codes.json');
const num2a={};codes.forEach(c=>num2a[c[2]]=c[0]);
const fc=topo.feature(t,t.objects.countries);
// Equal Earth
const A1=1.340264,A2=-0.081106,A3=0.000893,A4=0.003796,M=Math.sqrt(3)/2;
function ee(lon,lat){const l=lon*Math.PI/180,p=lat*Math.PI/180;const th=Math.asin(M*Math.sin(p)),t2=th*th,t6=t2*t2*t2;
 const x=l*Math.cos(th)/(M*(A1+3*A2*t2+t6*(7*A3+9*A4*t2)));const y=th*(A1+A2*t2+t6*(A3+A4*t2));return [x,y];}
const xmax=ee(180,0)[0],ymax=ee(0,90)[1];const W=960,S=W/(2*xmax*1.0),H=Math.round(2*ymax*S);
function pr(c){const [x,y]=ee(c[0],c[1]);return [Math.round((x+xmax)*S*10)/10,Math.round((ymax-y)*S*10)/10];}
// Cincin yang melintasi garis 180° (Rusia, Fiji) dilipat ke tepi peta agar tidak tergambar garis melintang.
function fold(ring){let jump=false;for(let i=1;i<ring.length;i++)if(Math.abs(ring[i][0]-ring[i-1][0])>180){jump=true;break;}
 if(!jump)return ring;let w=0;ring.forEach(c=>w+=c[0]>0?1:-1);const sg=w>=0?1:-1;
 return ring.map(c=>(c[0]>0?1:-1)===sg?c:[sg*180,c[1]]);}
const out=[];
for(const f of fc.features){
 if(f.id==='010')continue; // Antarctica
 let a=num2a[f.id];
 if(!a){ if(f.properties.name==='Kosovo')a='XK'; else if(f.properties.name==='N. Cyprus')a='CY'; else if(f.properties.name==='Somaliland')a='SO'; else {console.error('skip',f.id,f.properties.name);continue;} }
 const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
 let d='';
 for(const poly of polys)for(const ring0 of poly){let pts=fold(ring0).map(pr);let s='';let prev=null;
  for(const p of pts){ if(prev&&p[0]===prev[0]&&p[1]===prev[1])continue; s+=(s?'L':'M')+p[0]+','+p[1];prev=p;} d+=s+'Z';}
 out.push([a,d]);
}
// merge same code
const m={};out.forEach(([a,d])=>m[a]=(m[a]||'')+d);
require('fs').writeFileSync(__dirname+'/peta.json',JSON.stringify({w:W,h:H,p:m}));
console.log(Object.keys(m).length,W,H,JSON.stringify(m).length);
