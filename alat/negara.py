# Cocokkan teks daerah sebar OPTK ke kode negara ISO2.
import os
NM=os.environ.get('NODE_MODULES',os.path.join(os.path.dirname(__file__),'node_modules'))
import json,re,unicodedata
en=json.load(open(os.path.join(NM,'i18n-iso-countries/langs/en.json')))['countries']
def norm(s): return unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
names={}
for k,v in en.items():
  for n in (v if isinstance(v,list) else [v]): names[norm(n)]=k
AL={'republic of korea':'KR','south korea':'KR','dpr korea':'KP','north korea':'KP','syria':'SY','moldova':'MD','dr congo':'CD','congo democratic republic':'CD','zaire':'CD','republic of congo':'CG','papua nugini':'PG','papua new guinea':'PG','luxemburg':'LU','reunion':'RE','british virgin islands':'VG','us virgin islands':'VI','united states virgin islands':'VI','lao pdr':'LA','laos':'LA','lao people\'s democratic republic':'LA','federated states of micronesia':'FM','micronesia':'FM','hawaii':'US','netherlands antilles':'CW','sao tome and principe':'ST','macedonia':'MK','north macedonia':'MK','canary island':'ES','canary islands':'ES','kyrgystan':'KG','kyrgyztan':'KG','hongkong':'HK','hong kong':'HK','scotland':'GB','england':'GB','wales':'GB','timor leste':'TL','east timor':'TL','falkland islands':'FK','guinea- bissau':'GW','guinea-bissau':'GW','el savador':'SV','netherland':'NL','swaziland':'SZ','eswatini':'SZ','curacao':'CW','guadaloupe':'GP','bostwana':'BW','northern mariana island':'MP','czech':'CZ','czechia':'CZ','turkiye':'TR','turkey':'TR','solomon island':'SB','guyana france':'GF','french guiana':'GF','wallis and futuna islands':'WF','corsica':'FR','afganistan':'AF','cocos islands':'CC','morroco':'MA','marocco':'MA','cook island':'CK','pitcairn island':'PN','cayman island':'KY','bahama':'BS','bahamas':'BS','saint vincent and grenadines':'VC','bonaire':'BQ','saint-barthelemy':'BL','sint maarten':'SX','rhodesia':'ZW','yaman':'YE','kazakstan':'KZ','madagaskar':'MG','russia federation':'RU','russia':'RU','russian federation':'RU','bosnia and herzegovia':'BA','antiqua and barbuda':'AG','ivory coast':'CI','cote d\'ivoire':'CI','usa':'US','united states of america':'US','uk':'GB','united kingdom':'GB','great britain':'GB','vietnam':'VN','viet nam':'VN','iran':'IR','taiwan':'TW','tanzania':'TZ','bolivia':'BO','venezuela':'VE','brunei':'BN','brunei darussalam':'BN','cape verde':'CV','madeira':'PT','azores':'PT','sardinia':'IT','sicily':'IT','crete':'GR','tasmania':'AU','zanzibar':'TZ','new caledonia':'NC','french polynesia':'PF','tahiti':'PF','guam':'GU','puerto rico':'PR','martinique':'MQ','mayotte':'YT','west bank':'PS','palestine':'PS','gaza':'PS','vatican':'VA','saint kitts and nevis':'KN','saint lucia':'LC','trinidad and tobago':'TT','american samoa':'AS','samoa':'WS','kosovo':'XK','serbia and montenegro':'RS','federal republic of yugoslavia':'RS','yugoslavia':'RS','sumatera':'ID','sumatra':'ID','jawa':'ID','java':'ID','kalimantan':'ID','sulawesi':'ID','papua':'ID','bali':'ID','lombok':'ID','maluku':'ID','nusa tenggara':'ID','flores':'ID','sumbawa':'ID','bangka':'ID','indonesia':'ID','irian jaya':'ID','sabah':'MY','sarawak':'MY','christmas island':'CX','norfolk island':'NF','niue':'NU','tokelau':'TK','tuvalu':'TV','nauru':'NR','kiribati':'KI','palau':'PW','marshall islands':'MH','vanuatu':'VU','fiji':'FJ','tonga':'TO','greenland':'GL','faroe islands':'FO','svalbard':'SJ','gibraltar':'GI','malta':'MT','cyprus':'CY','mauritius':'MU','seychelles':'SC','comoros':'KM','sri lanka':'LK','myanmar':'MM','burma':'MM','east timor':'TL'}
for k,v in AL.items(): names[norm(k)]=v
keys=sorted(names,key=len,reverse=True)
pat=re.compile(r'(?<![a-z])('+'|'.join(re.escape(k) for k in keys)+r')(?![a-z])')
def codes(s):
  t=norm(s)
  out=[];
  for m in pat.finditer(t):
    c=names[m.group(1)]
    if c not in out: out.append(c)
  return out
