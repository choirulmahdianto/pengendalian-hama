// Profil hama utama tambahan (110 spesies) untuk melengkapi 30 profil di hama.js.
// Formatnya sama dengan hama.js. Kolom u (artikel blog) belum ada; halaman menautkan ke pencarian blog.
// Kategori c: reg, pan, kul, fis, hay, var, sem, kim. Setiap butir kimia mengikuti label dan registrasi pestisida.
// Peran ditulis menurut peran organisme di ekosistem, bukan komoditas. Rujukan per profil ada di kolom p.
module.exports = [
 {id:'rattus-argentiventer',n:'Tikus sawah',en:'Rice-field rat',s:'Rattus argentiventer',a:'(Robinson & Kloss, 1916)',o:'Rodentia',f:'Muridae',g:'VERTEBRATA',t:'pengerat',
  kom:['Padi','Jagung','Kedelai'],peran:'Hama',
  r:'Hama padi terpenting di Indonesia bersama wereng batang cokelat. Tikus memotong batang sejak persemaian sampai bunting dan memakan malai menjelang panen; serangan berat dapat menghabiskan satu hamparan dan populasinya melonjak bila tanam tidak serempak.',
  c:{
  pan:['Amati jejak, lubang aktif, dan potongan batang sejak sebelum tanam, terutama di tanggul, saluran, dan tepi kampung; populasi paling mudah ditekan sebelum musim kawin di fase bunting.'],
  kul:['Tanam serempak dalam hamparan luas dan atur pola tanam agar tidak ada sumber pakan sepanjang tahun.','Sanitasi habitat: perkecil ukuran pematang dan tanggul, bersihkan semak dan tumpukan jerami tempat bersarang.'],
  fis:['Gropyok massal dan pengemposan lubang aktif dengan asap belerang sejak awal tanam.','Sistem bubu perangkap (trap barrier system, TBS) dengan tanaman perangkap yang ditanam lebih awal, atau pagar plastik dengan bubu (LTBS) di sepanjang tepi hamparan.'],
  hay:['Lestarikan predator, terutama burung hantu Tyto alba dengan rumah burung hantu (rubuha), ular sawah, dan kucing liar.'],
  kim:['Rodentisida antikoagulan dalam bentuk umpan hanya pada fase bera sampai awal tanam, ditempatkan di lubang aktif atau stasiun umpan agar tidak termakan hewan lain.']},
  p:['Singleton, G.R., Hinds, L.A., Leirs, H. & Zhang, Z. (eds.) (1999). Ecologically-based Management of Rodent Pests. ACIAR Monograph No. 59. ACIAR, Canberra.','Singleton, G.R., Belmain, S.R., Brown, P.R. & Hardy, B. (eds.) (2010). Rodent Outbreaks: Ecology and Impacts. International Rice Research Institute, Los Baños.','CABI Compendium: lembar data Rattus argentiventer. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'pomacea-canaliculata',n:'Keong mas',en:'Golden apple snail',s:'Pomacea canaliculata',a:'(Lamarck, 1822)',o:'Architaenioglossa',f:'Ampullariidae',g:'KEONG',t:'pemakan tanaman muda',
  kom:['Padi','Kangkung','Talas'],peran:'Hama invasif',
  r:'Asli Amerika Selatan dan masuk ke Asia sebagai hewan budi daya pada 1980-an. Keong memakan bibit padi muda di bawah permukaan air sehingga rumpun hilang; kelompok telur merah muda menempel di batang, pematang, dan saluran.',
  c:{
  reg:['Termasuk spesies asing invasif; jangan dipelihara atau dipindahkan ke perairan dan sawah lain.'],
  pan:['Periksa petak setelah tanam, saat bibit paling rentan; perhatikan kelompok telur merah muda di pematang dan ajir.'],
  kul:['Tanam bibit lebih tua (sekitar 21 hari) dan atur air macak-macak pada 2 minggu pertama, karena keong aktif di air yang menggenang.','Buat parit kecil di sekeliling petak supaya keong berkumpul dan mudah diambil.'],
  fis:['Pungut keong dan kumpulkan kelompok telur secara rutin; pasang saringan kawat di saluran masuk air.','Pasang ajir bambu sebagai tempat bertelur lalu musnahkan telurnya.'],
  hay:['Gembalakan itik di sawah setelah panen atau sebelum tanam; itik memakan keong kecil.'],
  kim:['Moluskisida berbahan aktif niklosamida yang terdaftar, hanya bila populasi tinggi; beracun bagi ikan, jadi jangan dipakai di mina padi.']},
  p:['Joshi, R.C. & Sebastian, L.S. (eds.) (2006). Global Advances in Ecology and Management of Golden Apple Snails. Philippine Rice Research Institute, Nueva Ecija.','CABI Compendium: lembar data Pomacea canaliculata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hayes, K.A. dkk. (2015). Insights from an integrated view of the biology of apple snails (Caenogastropoda: Ampullariidae). Malacologia 58(1–2): 245–302.']},

 {id:'scirpophaga-innotata',n:'Penggerek batang padi putih',en:'White stem borer',s:'Scirpophaga innotata',a:'(Walker, 1863)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Padi'],peran:'Hama',
  r:'Penggerek batang padi utama di pantai utara Jawa dan daerah beriklim lebih kering. Larva menggerek batang sehingga muncul gejala sundep pada fase vegetatif dan beluk pada fase generatif; larva dapat berdiapause di tunggul jerami selama musim kemarau.',
  c:{
  pan:['Pantau penerbangan ngengat dengan lampu perangkap dan hitung kelompok telur di persemaian; puncak penerbangan biasanya pada awal musim hujan.'],
  kul:['Tanam serempak dan atur waktu tanam agar persemaian tidak bertepatan dengan puncak penerbangan ngengat.','Potong jerami serendah mungkin dan genangi sawah setelah panen untuk mematikan larva diapause di tunggul.'],
  fis:['Kumpulkan kelompok telur di persemaian dan pertanaman muda.'],
  hay:['Parasitoid telur Tetrastichus schoenobii, Telenomus rowani, dan Trichogramma japonicum.'],
  kim:['Insektisida golongan IRAC 28 (diamida) atau 14 (kartap) hanya bila intensitas sundep atau kelompok telur melewati ambang; gilir golongan.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Scirpophaga innotata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'chilo-suppressalis',n:'Penggerek batang padi bergaris',en:'Striped stem borer',s:'Chilo suppressalis',a:'(Walker, 1863)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Padi','Jagung'],peran:'Hama',
  r:'Banyak dijumpai di dataran sedang sampai tinggi. Telur diletakkan berkelompok di daun, larva hidup berkelompok di dalam batang, dan menimbulkan sundep serta beluk seperti penggerek lain.',
  c:{
  pan:['Hitung kelompok telur dan anakan bergejala sundep; gunakan lampu atau feromon untuk memantau ngengat.'],
  kul:['Tanam serempak, pupuk nitrogen berimbang, dan potong jerami rendah lalu benamkan saat pengolahan tanah.'],
  fis:['Ambil kelompok telur dan cabut anakan yang bergejala sundep di persemaian.'],
  hay:['Parasitoid telur Trichogramma dan parasitoid larva Cotesia chilonis; predator laba-laba dan kumbang carabid.'],
  sem:['Feromon seks untuk pemantauan dan gangguan kawin.'],
  kim:['Insektisida IRAC 28 atau 14 bila melewati ambang; di beberapa negara sudah dilaporkan resistensi, jadi gilir golongan.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Chilo suppressalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'sesamia-inferens',n:'Penggerek batang padi merah jambu',en:'Pink stem borer',s:'Sesamia inferens',a:'(Walker, 1856)',o:'Lepidoptera',f:'Noctuidae',g:'SERANGGA',t:'penggerek',
  kom:['Padi','Jagung','Tebu','Gandum'],peran:'Hama',
  r:'Larva berwarna merah jambu menggerek batang padi, jagung, dan tebu. Telur diletakkan di antara pelepah dan batang sehingga sulit ditemukan; banyak inang rumput liar menjadi tempat bertahan.',
  c:{
  pan:['Amati gejala sundep dan beluk; ngengat tertarik lampu perangkap.'],
  kul:['Bersihkan rumput inang di sekitar sawah, tanam serempak, dan potong jerami rendah setelah panen.'],
  hay:['Parasitoid larva dan pupa serta predator umum; hindari penyemprotan berspektrum luas.'],
  kim:['Insektisida terdaftar dengan pergiliran golongan IRAC bila serangan melewati ambang.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Sesamia inferens. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'sogatella-furcifera',n:'Wereng punggung putih',en:'White-backed planthopper',s:'Sogatella furcifera',a:'(Horváth, 1899)',o:'Hemiptera',f:'Delphacidae',g:'SERANGGA',t:'pengisap',
  kom:['Padi'],peran:'Hama dan vektor virus',
  r:'Mengisap cairan batang padi seperti wereng batang cokelat dan bisa menyebabkan hopperburn. Wereng ini bermigrasi jarak jauh dan menularkan virus kerdil bergaris hitam selatan (SRBSDV) di Asia Timur.',
  c:{
  pan:['Hitung wereng dan musuh alaminya di pangkal rumpun; populasi biasanya memuncak di awal fase vegetatif.'],
  kul:['Jajar legowo, pupuk nitrogen berimbang, pengairan berselang, dan tanam serempak.'],
  hay:['Kepik Cyrtorhinus lividipennis, laba-laba Pardosa pseudoannulata, dan cendawan Metarhizium; lestarikan dengan membatasi insektisida.'],
  var:['Gunakan varietas yang tahan wereng dan gilir varietas antar musim.'],
  kim:['Hindari piretroid yang memicu resurjensi; bila perlu, pilih IRAC 9B (pimetrozin), 16 (buprofezin), atau 4C dan gilir golongan.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Heong, K.L., Cheng, J. & Escalada, M.M. (eds.) (2015). Rice Planthoppers: Ecology, Management, Socio Economics and Policy. Springer. https://doi.org/10.1007/978-94-017-9535-7','CABI Compendium: lembar data Sogatella furcifera. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'orseolia-oryzae',n:'Ganjur',en:'Asian rice gall midge',s:'Orseolia oryzae',a:'(Wood-Mason, 1889)',o:'Diptera',f:'Cecidomyiidae',g:'SERANGGA',t:'pembentuk puru',
  kom:['Padi'],peran:'Hama',
  r:'Larva masuk ke titik tumbuh anakan sehingga daun berubah menjadi tabung putih seperti daun bawang (puru). Anakan yang terserang tidak menghasilkan malai; serangan banyak terjadi di musim hujan.',
  c:{
  pan:['Hitung anakan bergejala daun bawang sejak 2–3 minggu setelah tanam.'],
  kul:['Tanam serempak, hindari tanam terlambat, dan bersihkan padi liar serta rumput inang.'],
  hay:['Parasitoid Platygaster oryzae dan predator laba-laba.'],
  var:['Gunakan varietas yang membawa gen ketahanan ganjur yang sesuai biotipe setempat.'],
  kim:['Insektisida sistemik terdaftar di persemaian atau awal tanam hanya di daerah endemik.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Orseolia oryzae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'nymphula-depunctalis',n:'Hama putih padi (ulat kantong padi)',en:'Rice caseworm',s:'Nymphula depunctalis',a:'(Guenée, 1854)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Padi'],peran:'Hama',
  r:'Larva memotong ujung daun dan membuat kantong dari potongan daun yang mengapung di air. Daun tampak berlubang memanjang berwarna putih; serangan terjadi di sawah yang selalu tergenang pada fase awal.',
  c:{
  pan:['Periksa daun dan kantong yang mengapung di petak tergenang pada 1–6 minggu setelah tanam.'],
  kul:['Keringkan petak beberapa hari karena larva membutuhkan air; jarak tanam tidak terlalu rapat.'],
  fis:['Tarik tali atau ranting di atas tajuk agar kantong jatuh ke air lalu alirkan air keluar petak.'],
  hay:['Predator dan parasitoid alami umumnya cukup menekan; hindari insektisida awal yang membunuhnya.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Nymphula depunctalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hydrellia-philippina',n:'Lalat daun padi',en:'Rice whorl maggot',s:'Hydrellia philippina',a:'Ferino, 1968',o:'Diptera',f:'Ephydridae',g:'SERANGGA',t:'pengorok daun',
  kom:['Padi'],peran:'Hama',
  r:'Larva memakan tepi daun muda yang belum membuka sehingga daun tampak bergaris kuning atau berlubang saat membuka. Serangan terbatas pada fase vegetatif awal di sawah tergenang dan tanaman biasanya pulih.',
  c:{
  pan:['Amati gejala pada daun termuda selama 30 hari pertama; kerusakan jarang menurunkan hasil.'],
  kul:['Keringkan petak sebentar dan tanam bibit yang lebih tua.'],
  hay:['Parasitoid larva dan predator laba-laba; insektisida jarang diperlukan.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','CABI Compendium: lembar data Hydrellia philippina. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'dicladispa-armigera',n:'Kumbang duri padi (hispa)',en:'Rice hispa',s:'Dicladispa armigera',a:'(Olivier, 1808)',o:'Coleoptera',f:'Chrysomelidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Padi','Tebu'],peran:'Hama',
  r:'Kumbang hitam berduri mengikis permukaan daun sehingga tampak garis putih sejajar, sedangkan larvanya mengorok di dalam daun. Serangan berat membuat daun memutih dan mengering.',
  c:{
  pan:['Hitung kumbang dan daun bergejala pada fase anakan.'],
  kul:['Hindari pemupukan nitrogen berlebih dan jarak tanam terlalu rapat.'],
  fis:['Potong ujung daun bibit sebelum tanam untuk membuang telur dan larva; tangkap kumbang dengan jaring serangga.'],
  hay:['Parasitoid larva dan cendawan entomopatogen.'],
  kim:['Insektisida terdaftar hanya bila populasi kumbang dewasa tinggi pada fase anakan.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Dicladispa armigera. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'scotinophara-coarctata',n:'Kepinding tanah',en:'Malayan rice black bug',s:'Scotinophara coarctata',a:'(Fabricius, 1798)',o:'Hemiptera',f:'Pentatomidae',g:'SERANGGA',t:'pengisap',
  kom:['Padi'],peran:'Hama',
  r:'Kepik hitam yang bersembunyi di pangkal rumpun dan mengisap cairan batang sehingga daun menguning dan malai hampa (gejala bugburn). Lebih banyak di sawah tadah hujan dan dataran rendah yang lembap.',
  c:{
  pan:['Periksa pangkal rumpun; kepik tertarik lampu pada bulan purnama.'],
  kul:['Keringkan petak berkala, bersihkan gulma, dan hindari tanam terlalu rapat.'],
  fis:['Lampu perangkap untuk menangkap kepik dewasa yang terbang malam hari.'],
  hay:['Cendawan Metarhizium anisopliae dan Beauveria bassiana; itik memakan kepik di pangkal rumpun.'],
  kim:['Insektisida diarahkan ke pangkal rumpun hanya bila populasi tinggi.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Scotinophara coarctata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'mythimna-separata',n:'Ulat grayak padi (ulat tentara)',en:'Oriental armyworm',s:'Mythimna separata',a:'(Walker, 1865)',o:'Lepidoptera',f:'Noctuidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Padi','Jagung','Tebu'],peran:'Hama',
  r:'Larva makan pada malam hari dan dapat bergerak berbondong-bondong dari satu petak ke petak lain, menghabiskan daun dan memotong malai menjelang panen.',
  c:{
  pan:['Periksa tanaman malam hari atau pagi-pagi; perhatikan kotoran larva di pangkal rumpun.'],
  kul:['Bersihkan rumput inang dan genangi petak untuk memaksa larva naik sehingga mudah dikumpulkan.'],
  fis:['Gali parit di tepi petak untuk menghadang larva yang berpindah.'],
  hay:['Parasitoid tabuhan dan lalat tachinid; virus NPV dan Bacillus thuringiensis.'],
  kim:['Insektisida IRAC 28, 22A, atau 5 pada sore hari bila serangan meluas.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Mythimna separata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'recilia-dorsalis',n:'Wereng zigzag',en:'Zigzag leafhopper',s:'Recilia dorsalis',a:'(Motschulsky, 1859)',o:'Hemiptera',f:'Cicadellidae',g:'SERANGGA',t:'pengisap',
  kom:['Padi'],peran:'Vektor virus',
  r:'Wereng daun bercorak zigzag cokelat di sayapnya. Kerusakan langsungnya kecil, tetapi wereng ini dapat menularkan virus tungro dan virus kerdil puru (rice gall dwarf) meskipun kurang efisien dibanding wereng hijau.',
  c:{
  pan:['Pantau bersama wereng hijau dengan jaring ayun dan amati gejala virus.'],
  kul:['Tanam serempak, cabut dan benamkan tanaman bergejala virus, serta beri jeda bera.'],
  hay:['Predator laba-laba dan kepik; cendawan entomopatogen.'],
  var:['Gunakan varietas tahan tungro dan gilir varietas.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','CABI Compendium: lembar data Recilia dorsalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'gryllotalpa-orientalis',n:'Orong-orong (anjing tanah)',en:'Oriental mole cricket',s:'Gryllotalpa orientalis',a:'Burmeister, 1838',o:'Orthoptera',f:'Gryllotalpidae',g:'SERANGGA',t:'pemakan akar',
  kom:['Padi','Jagung','Sayuran','Kentang'],peran:'Hama',
  r:'Hidup di dalam tanah lembap dan memotong akar serta pangkal batang bibit sehingga tanaman layu dan mati. Banyak menyerang padi gogo, persemaian, dan sawah yang airnya kurang.',
  c:{
  pan:['Amati liang dan bibit layu di petak yang kering atau berpasir.'],
  kul:['Genangi petak beberapa hari; olah tanah sempurna untuk membongkar liang dan telur.'],
  fis:['Umpan dedak atau perangkap genangan air sabun pada liang.'],
  hay:['Cendawan Metarhizium anisopliae dan nematoda entomopatogen.'],
  kim:['Umpan beracun terdaftar di sekitar liang bila serangan berat.']},
  p:['Pathak, M.D. & Khan, Z.R. (1994). Insect Pests of Rice. International Rice Research Institute, Manila.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Gryllotalpa orientalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'ostrinia-furnacalis',n:'Penggerek batang jagung',en:'Asian corn borer',s:'Ostrinia furnacalis',a:'(Guenée, 1854)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Jagung','Sorgum'],peran:'Hama',
  r:'Hama penggerek jagung terpenting di Asia. Larva mula-mula memakan daun dan bunga jantan, lalu menggerek batang dan tongkol sehingga batang patah dan tongkol rusak.',
  c:{
  pan:['Hitung kelompok telur di bawah daun dan lubang gerekan sejak fase vegetatif; bunga jantan yang rusak menjadi tanda awal.'],
  kul:['Tanam serempak, tumpang sari dengan kacang-kacangan, dan musnahkan batang sisa panen.','Cabut sebagian bunga jantan (detaseling) pada baris tertentu untuk mengurangi larva di bunga jantan.'],
  hay:['Parasitoid telur Trichogramma evanescens; cocopet Euborellia annulata sebagai predator; Bacillus thuringiensis.'],
  var:['Jagung transgenik Bt dan varietas yang lebih toleran sesuai izin peredaran di masing-masing negara.'],
  kim:['Insektisida IRAC 28, 22A, 5, atau 6 pada fase rentan bila melewati ambang; gilir golongan.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Ostrinia furnacalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Nafus, D.M. & Schreiner, I.H. (1991). Review of the biology and control of the Asian corn borer, Ostrinia furnacalis (Lep: Pyralidae). Tropical Pest Management 37(1): 41–56.','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'rhopalosiphum-maidis',n:'Kutu daun jagung',en:'Corn leaf aphid',s:'Rhopalosiphum maidis',a:'(Fitch, 1856)',o:'Hemiptera',f:'Aphididae',g:'SERANGGA',t:'pengisap',
  kom:['Jagung','Sorgum','Tebu','Padi'],peran:'Hama dan vektor virus',
  r:'Koloni kutu hijau kebiruan pada pucuk dan bunga jantan jagung mengisap cairan dan menghasilkan embun madu tempat tumbuhnya cendawan jelaga. Kutu ini juga menularkan virus mosaik pada jagung dan tebu.',
  c:{
  pan:['Amati koloni pada pucuk dan malai; musuh alami sering cukup menekan.'],
  kul:['Pupuk nitrogen berimbang dan bersihkan rumput inang.'],
  hay:['Kumbang koksi, larva lalat Syrphidae, parasitoid Aphidiinae, dan cendawan entomopatogen.'],
  kim:['Insektisida selektif hanya bila koloni padat pada fase berbunga; hindari piretroid yang membunuh musuh alami.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Rhopalosiphum maidis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'peregrinus-maidis',n:'Wereng jagung',en:'Corn planthopper',s:'Peregrinus maidis',a:'(Ashmead, 1890)',o:'Hemiptera',f:'Delphacidae',g:'SERANGGA',t:'pengisap',
  kom:['Jagung','Sorgum'],peran:'Hama dan vektor virus',
  r:'Mengisap cairan daun dan batang jagung serta meletakkan telur di dalam jaringan daun. Wereng ini menularkan virus mosaik jagung (MMV) dan virus garis jagung (MSpV).',
  c:{
  pan:['Periksa pucuk dan lekuk daun; perhatikan gejala garis klorosis.'],
  kul:['Tanam serempak, beri jeda bebas jagung, dan bersihkan sisa tanaman.'],
  hay:['Predator kepik Cyrtorhinus, laba-laba, dan parasitoid telur.'],
  kim:['Insektisida sistemik terdaftar pada tanaman muda bila populasi dan gejala virus meningkat.']},
  p:['Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Peregrinus maidis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'agrotis-ipsilon',n:'Ulat tanah',en:'Black cutworm',s:'Agrotis ipsilon',a:'(Hufnagel, 1766)',o:'Lepidoptera',f:'Noctuidae',g:'SERANGGA',t:'pemotong tanaman muda',
  kom:['Jagung','Kentang','Kubis','Tomat','Cabai','Tembakau'],peran:'Hama',
  r:'Larva bersembunyi di tanah pada siang hari dan memotong pangkal batang tanaman muda pada malam hari sehingga bibit rebah.',
  c:{
  pan:['Periksa bibit yang terpotong di pagi hari dan gali tanah di sekitarnya.'],
  kul:['Bersihkan gulma sebelum tanam dan olah tanah untuk membongkar larva dan pupa.'],
  fis:['Kumpulkan larva di sekitar tanaman terpotong; pasang pelindung batang dari kertas atau plastik pada bibit.'],
  hay:['Nematoda entomopatogen Steinernema, Bacillus thuringiensis, dan burung pemakan serangga.'],
  kim:['Umpan beracun di sore hari di sekitar tanaman bila serangan luas.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Agrotis ipsilon. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'locusta-migratoria-manilensis',n:'Belalang kembara',en:'Oriental migratory locust',s:'Locusta migratoria manilensis',a:'(Meyen, 1835)',o:'Orthoptera',f:'Acrididae',g:'SERANGGA',t:'pemakan daun',
  kom:['Padi','Jagung','Tebu','Sorgum'],peran:'Hama',
  r:'Belalang ini dapat berubah dari fase soliter menjadi fase gregarius yang membentuk kelompok nimfa dan kawanan besar. Ledakan berulang tercatat di Sumba, Flores, Lampung, dan Kalimantan; kawanan menghabiskan padi, jagung, dan rumput dalam beberapa hari.',
  c:{
  reg:['Ledakan belalang ditangani bersama dinas pertanian; laporkan kelompok nimfa sedini mungkin.'],
  pan:['Survei tempat bertelur di padang rumput dan tanah gembur setelah hujan pertama; kelompok nimfa lebih mudah dikendalikan daripada kawanan dewasa.'],
  kul:['Olah tanah di lokasi peletakan telur untuk membongkar kantong telur.'],
  fis:['Gropyok dan penangkapan nimfa dengan jaring atau parit.'],
  hay:['Cendawan Metarhizium acridum, yang spesifik pada belalang, untuk kelompok nimfa.'],
  kim:['Penyemprotan insektisida terdaftar pada kelompok nimfa oleh petugas, dengan memperhatikan ternak dan perairan.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Locusta migratoria. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Lomer, C.J., Bateman, R.P., Johnson, D.L., Langewald, J. & Thomas, M. (2001). Biological control of locusts and grasshoppers. Annual Review of Entomology 46: 667–702. https://doi.org/10.1146/annurev.ento.46.1.667']},

 {id:'etiella-zinckenella',n:'Penggerek polong kedelai',en:'Lima bean pod borer',s:'Etiella zinckenella',a:'(Treitschke, 1832)',o:'Lepidoptera',f:'Pyralidae',g:'SERANGGA',t:'penggerek',
  kom:['Kedelai','Kacang-kacangan'],peran:'Hama',
  r:'Larva masuk ke dalam polong dan memakan biji sehingga polong berlubang dan biji rusak. Termasuk hama polong utama kedelai di Indonesia, terutama pada musim kemarau.',
  c:{
  pan:['Amati telur di polong dan kelopak serta polong berlubang sejak fase pembentukan polong.'],
  kul:['Tanam serempak, gilir tanaman dengan bukan kacang-kacangan, dan musnahkan sisa polong.'],
  hay:['Parasitoid telur Trichogramma dan parasitoid larva; predator semut dan laba-laba.'],
  kim:['Insektisida terdaftar pada fase pembentukan polong bila serangan melewati ambang, dengan pergiliran golongan IRAC.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Etiella zinckenella. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'riptortus-linearis',n:'Kepik polong',en:'Pod-sucking bug',s:'Riptortus linearis',a:'(Fabricius, 1775)',o:'Hemiptera',f:'Alydidae',g:'SERANGGA',t:'pengisap',
  kom:['Kedelai','Kacang panjang','Kacang hijau'],peran:'Hama',
  r:'Nimfa dan imago mengisap polong dan biji muda sehingga biji keriput, berbintik hitam, atau polong gugur. Bersama kepik hijau, termasuk kelompok pengisap polong yang paling merugikan kedelai.',
  c:{
  pan:['Hitung kepik dengan cara mengamati tajuk di pagi hari sejak pembentukan polong.'],
  kul:['Tanam serempak dan gilir tanaman; tanaman perangkap Sesbania rostrata di pinggir petak untuk mengumpulkan kepik.'],
  fis:['Kumpulkan kelompok telur dan kepik pada tanaman perangkap.'],
  hay:['Parasitoid telur Ooencyrtus malayensis dan cendawan entomopatogen.'],
  kim:['Insektisida terdaftar pada fase polong bila populasi melewati ambang.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Riptortus linearis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'piezodorus-hybneri',n:'Kepik hijau pucat',en:'Redbanded shield bug',s:'Piezodorus hybneri',a:'(Gmelin, 1790)',o:'Hemiptera',f:'Pentatomidae',g:'SERANGGA',t:'pengisap',
  kom:['Kedelai','Kacang-kacangan'],peran:'Hama',
  r:'Kepik hijau dengan pita melintang di punggung yang mengisap polong dan biji kedelai. Biji menjadi keriput dan mutu benih turun.',
  c:{
  pan:['Amati kepik di tajuk pada fase pengisian polong.'],
  kul:['Tanam serempak dan gunakan tanaman perangkap di pinggir petak.'],
  hay:['Parasitoid telur dari famili Scelionidae dan cendawan entomopatogen.'],
  kim:['Insektisida terdaftar hanya bila populasi tinggi pada fase pengisian polong.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Piezodorus hybneri. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'ophiomyia-phaseoli',n:'Lalat kacang',en:'Bean fly',s:'Ophiomyia phaseoli',a:'(Tryon, 1895)',o:'Diptera',f:'Agromyzidae',g:'SERANGGA',t:'penggerek',
  kom:['Kedelai','Kacang hijau','Kacang panjang','Buncis'],peran:'Hama',
  r:'Larva mengorok daun lalu menggerek batang bibit sampai ke pangkal sehingga bibit layu dan mati dalam 2–3 minggu pertama.',
  c:{
  pan:['Amati bintik tusukan pada daun pertama dan bibit layu.'],
  kul:['Tanam serempak dan gunakan mulsa jerami; tambah dosis benih di daerah endemik.'],
  hay:['Parasitoid larva dari famili Braconidae dan Eulophidae.'],
  kim:['Perlakuan benih dengan insektisida terdaftar di daerah endemik.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Ophiomyia phaseoli. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'chrysodeixis-chalcites',n:'Ulat jengkal kedelai',en:'Golden twin-spot moth',s:'Chrysodeixis chalcites',a:'(Esper, 1789)',o:'Lepidoptera',f:'Noctuidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kedelai','Kacang-kacangan','Tomat','Sayuran'],peran:'Hama',
  r:'Larva hijau yang berjalan melengkung seperti jengkal, memakan daun dari bawah sehingga tinggal tulang daun. Serangan berat menurunkan luas daun pada fase pengisian polong.',
  c:{
  pan:['Hitung larva per rumpun dan persentase daun rusak.'],
  fis:['Kumpulkan larva pada pagi hari.'],
  hay:['Virus NPV, Bacillus thuringiensis, dan parasitoid larva.'],
  kim:['Insektisida terdaftar golongan IRAC 28, 18, atau 15 bila defoliasi melewati ambang.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Chrysodeixis chalcites. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'omiodes-indicata',n:'Ulat penggulung daun kedelai',en:'Bean leaf webber',s:'Omiodes indicata',a:'(Fabricius, 1775)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kedelai','Kacang-kacangan'],peran:'Hama',
  r:'Larva merekatkan beberapa daun dengan benang sutera dan memakan daun dari dalam gulungan. Nama lamanya Lamprosema indicata.',
  c:{
  pan:['Hitung daun tergulung per rumpun.'],
  fis:['Petik dan musnahkan gulungan daun berisi larva.'],
  hay:['Parasitoid larva dan predator laba-laba; Bacillus thuringiensis.'],
  kim:['Insektisida terdaftar bila defoliasi tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Omiodes indicata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'maruca-vitrata',n:'Penggerek polong maruca',en:'Legume pod borer',s:'Maruca vitrata',a:'(Fabricius, 1787)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Kacang panjang','Kacang hijau','Kedelai','Buncis'],peran:'Hama',
  r:'Larva merekatkan bunga dan polong lalu menggerek ke dalamnya. Termasuk hama utama kacang panjang dan kacang hijau di daerah tropis.',
  c:{
  pan:['Amati bunga dan polong yang berjaring sejak berbunga.'],
  kul:['Tumpang sari dan tanam serempak; musnahkan bunga dan polong yang terserang.'],
  hay:['Bacillus thuringiensis, virus MaviNPV, dan parasitoid larva.'],
  kim:['Insektisida IRAC 5 atau 28 pada fase berbunga bila serangan tinggi; ekstrak biji mimba sebagai alternatif.']},
  p:['Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Maruca vitrata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Sharma, H.C. (1998). Bionomics, host plant resistance, and management of the legume pod borer, Maruca vitrata – a review. Crop Protection 17(5): 373–386.','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'aphis-craccivora',n:'Kutu daun kacang',en:'Cowpea aphid',s:'Aphis craccivora',a:'Koch, 1854',o:'Hemiptera',f:'Aphididae',g:'SERANGGA',t:'pengisap',
  kom:['Kacang panjang','Kacang tanah','Kedelai','Kacang hijau'],peran:'Hama dan vektor virus',
  r:'Koloni kutu hitam mengilap pada pucuk, bunga, dan polong muda. Kutu ini menularkan banyak virus mosaik pada kacang-kacangan.',
  c:{
  pan:['Amati koloni pada pucuk dan bunga.'],
  kul:['Bersihkan gulma inang dan tanaman bergejala virus.'],
  hay:['Kumbang koksi, larva Syrphidae, parasitoid Aphidiinae, dan cendawan entomopatogen.'],
  kim:['Insektisida selektif bila koloni padat; hindari piretroid yang membunuh musuh alami.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Aphis craccivora. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'phaedonia-inclusa',n:'Kumbang daun kedelai',en:'Soybean leaf beetle',s:'Phaedonia inclusa',a:'Stål, 1860',o:'Coleoptera',f:'Chrysomelidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kedelai'],peran:'Hama',
  r:'Kumbang dan larvanya memakan daun dan pucuk kedelai sampai berlubang besar; serangan berat pada tanaman muda menghambat pertumbuhan.',
  c:{
  pan:['Hitung kumbang dan larva pada pagi hari.'],
  fis:['Kumpulkan kumbang dengan tangan atau jaring serangga.'],
  hay:['Predator dan cendawan entomopatogen.'],
  kim:['Insektisida terdaftar bila defoliasi melewati ambang.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Phaedonia inclusa. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'cylas-formicarius',n:'Hama boleng ubi jalar',en:'Sweetpotato weevil',s:'Cylas formicarius',a:'(Fabricius, 1798)',o:'Coleoptera',f:'Brentidae',g:'SERANGGA',t:'perusak umbi',
  kom:['Ubi jalar'],peran:'Hama',
  r:'Hama terpenting ubi jalar di dunia. Larva menggerek batang dan umbi; umbi yang terserang mengeluarkan senyawa pahit sehingga tidak layak makan bahkan bila kerusakannya sedikit.',
  c:{
  pan:['Pasang perangkap feromon seks untuk memantau kumbang jantan.'],
  kul:['Gunakan stek pucuk yang bersih, gilir tanaman, dan bumbun tanah agar retakan tanah tertutup sehingga kumbang tidak mencapai umbi.','Panen tepat waktu dan musnahkan sisa umbi dan batang.'],
  hay:['Cendawan Beauveria bassiana dan nematoda entomopatogen.'],
  sem:['Perangkap feromon seks untuk penangkapan massal kumbang jantan.'],
  kim:['Celup stek dalam insektisida terdaftar sebelum tanam di daerah endemik.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Cylas formicarius. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'phenacoccus-manihoti',n:'Kutu putih singkong',en:'Cassava mealybug',s:'Phenacoccus manihoti',a:'Matile-Ferrero, 1977',o:'Hemiptera',f:'Pseudococcidae',g:'SERANGGA',t:'pengisap',
  kom:['Ubi kayu'],peran:'Hama invasif',
  r:'Asli Amerika Selatan, masuk ke Asia Tenggara sekitar 2008 dan ke Indonesia sekitar 2010. Koloni di pucuk menyebabkan pucuk mengerut seperti kubis (bunchy top) dan hasil umbi turun tajam pada musim kemarau.',
  c:{
  reg:['Jangan memindahkan stek dari daerah terserang; celup stek dalam air atau insektisida sebelum ditanam.'],
  pan:['Amati pucuk berkerut dan koloni putih pada musim kemarau.'],
  kul:['Gunakan stek sehat, tanam awal musim hujan, dan pangkas lalu musnahkan pucuk yang terserang.'],
  hay:['Parasitoid Anagyrus lopezi yang sudah dilepas di Thailand dan Indonesia terbukti menekan populasi; kumbang koksi predator.']},
  p:['Wyckhuys, K.A.G. dkk. (2018). Continental-scale suppression of an invasive pest by a host-specific parasitoid underlines both environmental and economic benefits of arthropod biological control. PeerJ 6: e5796. https://doi.org/10.7717/peerj.5796','CABI Compendium: lembar data Phenacoccus manihoti. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'tetranychus-urticae',n:'Tungau merah (tungau laba-laba)',en:'Two-spotted spider mite',s:'Tetranychus urticae',a:'Koch, 1836',o:'Trombidiformes',f:'Tetranychidae',g:'TUNGAU',t:'pengisap',
  kom:['Ubi kayu','Cabai','Tomat','Stroberi','Mentimun','Tanaman hias'],peran:'Hama',
  r:'Tungau sangat kecil yang hidup di permukaan bawah daun di bawah jaring halus. Daun berbintik kuning lalu mengering; populasi meledak pada cuaca kering dan setelah penyemprotan yang membunuh musuh alaminya.',
  c:{
  pan:['Periksa permukaan bawah daun dengan kaca pembesar, terutama di musim kemarau.'],
  kul:['Siram tajuk atau jaga kelembapan; hindari debu dan pemupukan nitrogen berlebih.'],
  hay:['Tungau predator Phytoseiulus persimilis dan Neoseiulus; kumbang Stethorus.'],
  kim:['Akarisida terdaftar golongan IRAC 6, 10, 20, 21A, 23, atau 25; gilir golongan karena tungau ini sangat cepat resisten.']},
  p:['Zhang, Z.-Q. (2003). Mites of Greenhouses: Identification, Biology and Control. CABI Publishing, Wallingford.','CABI Compendium: lembar data Tetranychus urticae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'spodoptera-exigua',n:'Ulat bawang',en:'Beet armyworm',s:'Spodoptera exigua',a:'(Hübner, 1808)',o:'Lepidoptera',f:'Noctuidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Bawang','Cabai','Kedelai','Sayuran'],peran:'Hama',
  r:'Hama utama bawang merah di Brebes, Nganjuk, Cirebon, dan sentra lain. Larva masuk ke dalam rongga daun bawang sehingga daun memutih transparan lalu terkulai; dikenal resisten terhadap banyak insektisida.',
  c:{
  pan:['Amati kelompok telur di ujung daun dan daun transparan sejak 1 minggu setelah tanam; pasang perangkap feromon.'],
  kul:['Gilir tanaman dengan padi, tanam serempak, dan bersihkan sisa tanaman.'],
  fis:['Kumpulkan kelompok telur dan larva; lampu perangkap dan kelambu (net) di sekeliling petak.'],
  hay:['Virus SeNPV yang diperbanyak petani dan Bacillus thuringiensis.'],
  sem:['Perangkap feromon seks untuk pemantauan dan penangkapan massal ngengat jantan.'],
  kim:['Insektisida IRAC 28, 6, 5, atau 13 hanya bila melewati ambang; gilir golongan karena resistensi sudah luas.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Spodoptera exigua. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'crocidolomia-pavonana',n:'Ulat krop kubis',en:'Cabbage head caterpillar',s:'Crocidolomia pavonana',a:'(Fabricius, 1794)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kubis','Sawi','Brokoli','Kembang kol'],peran:'Hama',
  r:'Larva hidup berkelompok dan masuk ke dalam krop kubis sehingga krop busuk penuh kotoran. Bersama ngengat punggung berlian, menjadi hama utama kubis di dataran tinggi.',
  c:{
  pan:['Amati kelompok telur di bawah daun dan larva di titik tumbuh.'],
  kul:['Tumpang sari dengan tomat atau tanaman lain dan tanaman perangkap sawi jabung.'],
  fis:['Kumpulkan kelompok telur dan larva.'],
  hay:['Bacillus thuringiensis dan parasitoid larva Eriborus argenteopilosus.'],
  kim:['Insektisida terdaftar golongan IRAC 28, 5, atau 6 bila melewati ambang; gilir golongan.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Crocidolomia pavonana. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'thrips-palmi',n:'Thrips melon',en:'Melon thrips',s:'Thrips palmi',a:'Karny, 1925',o:'Thysanoptera',f:'Thripidae',g:'SERANGGA',t:'pengisap',
  kom:['Cabai','Mentimun','Melon','Semangka','Terung','Kentang'],peran:'Hama dan vektor virus',
  r:'Thrips kuning pucat yang menggaruk dan mengisap daun, bunga, dan buah sehingga tampak keperakan dan keriting. Thrips ini menularkan tospovirus, antara lain virus bercak melon.',
  c:{
  pan:['Pasang perangkap lekat biru atau kuning dan amati pucuk serta bunga.'],
  kul:['Mulsa plastik perak, bersihkan gulma inang, dan gilir tanaman.'],
  hay:['Kepik Orius, tungau predator, dan cendawan Beauveria bassiana.'],
  kim:['Insektisida IRAC 5, 6, atau 13 dengan pergiliran golongan.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Thrips palmi. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'thrips-tabaci',n:'Thrips bawang',en:'Onion thrips',s:'Thrips tabaci',a:'Lindeman, 1889',o:'Thysanoptera',f:'Thripidae',g:'SERANGGA',t:'pengisap',
  kom:['Bawang','Bawang daun','Kubis','Tembakau'],peran:'Hama dan vektor virus',
  r:'Thrips kecil yang hidup di lipatan daun bawang dan membuat bercak putih keperakan memanjang. Serangan berat pada musim kemarau membuat daun mengering dan umbi kecil.',
  c:{
  pan:['Periksa lipatan daun dan pasang perangkap lekat biru.'],
  kul:['Siram dengan sprinkler pada musim kemarau dan gilir tanaman.'],
  hay:['Kepik Orius dan cendawan entomopatogen.'],
  kim:['Insektisida terdaftar golongan IRAC 5 atau 6 bila melewati ambang.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Thrips tabaci. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'myzus-persicae',n:'Kutu daun persik',en:'Green peach aphid',s:'Myzus persicae',a:'(Sulzer, 1776)',o:'Hemiptera',f:'Aphididae',g:'SERANGGA',t:'pengisap',
  kom:['Kentang','Cabai','Tembakau','Kubis','Sawi'],peran:'Hama dan vektor virus',
  r:'Kutu daun hijau kekuningan yang sangat polifag. Penting terutama sebagai vektor lebih dari 100 virus, termasuk virus Y kentang dan virus menggulung daun kentang.',
  c:{
  pan:['Pasang perangkap nampan kuning dan amati koloni pada daun bawah.'],
  kul:['Gunakan benih kentang bersertifikat dan cabut tanaman bergejala virus.','Tanaman pembatas jagung di sekeliling kebun cabai untuk menghadang kutu bersayap.'],
  hay:['Kumbang koksi, larva Syrphidae, parasitoid Aphidiinae, dan cendawan entomopatogen.'],
  kim:['Insektisida IRAC 9B, 29, atau 23; di banyak negara sudah resisten terhadap beberapa golongan.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Myzus persicae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','van Emden, H.F. & Harrington, R. (eds.) (2017). Aphids as Crop Pests, 2nd ed. CABI, Wallingford.','Insecticide Resistance Action Committee (IRAC). Mode of Action Classification Scheme. https://irac-online.org/mode-of-action/']},

 {id:'polyphagotarsonemus-latus',n:'Tungau kuning (tungau teh)',en:'Broad mite',s:'Polyphagotarsonemus latus',a:'(Banks, 1904)',o:'Trombidiformes',f:'Tarsonemidae',g:'TUNGAU',t:'pengisap',
  kom:['Cabai','Teh','Pepaya','Terung','Jeruk'],peran:'Hama',
  r:'Tungau yang hanya terlihat dengan kaca pembesar dan menyerang pucuk muda. Daun cabai menjadi kaku, menggulung ke bawah, dan berwarna tembaga, sering dikira gejala virus.',
  c:{
  pan:['Periksa permukaan bawah daun pucuk dengan kaca pembesar.'],
  kul:['Cabut dan musnahkan pucuk yang terserang berat; bibit bebas tungau.'],
  hay:['Tungau predator Neoseiulus dan Amblyseius.'],
  kim:['Akarisida terdaftar seperti IRAC 6 atau 23; belerang pada tanaman yang toleran.']},
  p:['Zhang, Z.-Q. (2003). Mites of Greenhouses: Identification, Biology and Control. CABI Publishing, Wallingford.','CABI Compendium: lembar data Polyphagotarsonemus latus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'liriomyza-sativae',n:'Lalat pengorok daun sayuran',en:'Vegetable leafminer',s:'Liriomyza sativae',a:'Blanchard, 1938',o:'Diptera',f:'Agromyzidae',g:'SERANGGA',t:'pengorok daun',
  kom:['Tomat','Mentimun','Kacang panjang','Bawang','Seledri'],peran:'Hama',
  r:'Larva membuat liang berkelok di dalam daun di dataran rendah sampai menengah. Bersama L. huidobrensis di dataran tinggi, lalat ini menjadi hama sayuran penting sejak 1990-an.',
  c:{
  pan:['Pasang perangkap lekat kuning dan hitung daun berliang.'],
  kul:['Musnahkan daun berliang dan gilir tanaman.'],
  hay:['Parasitoid Hemiptarsenus varicornis dan Neochrysocharis; hindari insektisida berspektrum luas yang memicu ledakan.'],
  kim:['Insektisida IRAC 17 (siromazin) atau 6 bila melewati ambang.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Liriomyza sativae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Rauf, A., Shepard, B.M. & Johnson, M.W. (2000). Leafminers in vegetables, ornamental plants and weeds in Indonesia: surveys of host crops, species composition and parasitoids. International Journal of Pest Management 46(4): 257–266.']},

 {id:'zeugodacus-cucurbitae',n:'Lalat buah labu',en:'Melon fly',s:'Zeugodacus cucurbitae',a:'(Coquillett, 1899)',o:'Diptera',f:'Tephritidae',g:'SERANGGA',t:'perusak buah',
  kom:['Mentimun','Melon','Pare','Labu','Semangka'],peran:'Hama dan organisme karantina',
  r:'Lalat buah utama tanaman labu-labuan. Betina meletakkan telur di buah muda sehingga buah busuk dan gugur. Nama lamanya Bactrocera cucurbitae.',
  c:{
  reg:['Termasuk hama karantina penting di banyak negara pengimpor buah.'],
  pan:['Perangkap berumpan cue-lure untuk memantau lalat jantan.'],
  kul:['Kumpulkan dan musnahkan buah yang jatuh atau busuk dengan cara dikubur dalam.'],
  fis:['Bungkus buah muda dengan kertas atau plastik.'],
  hay:['Parasitoid Psyttalia fletcheri.'],
  sem:['Penangkapan massal jantan dengan cue-lure dan umpan protein untuk betina.']},
  p:['CABI Compendium: lembar data Zeugodacus cucurbitae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Dhillon, M.K., Singh, R., Naresh, J.S. & Sharma, H.C. (2005). The melon fruit fly, Bactrocera cucurbitae: a review of its biology and management. Journal of Insect Science 5: 40. https://doi.org/10.1093/jis/5.1.40','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.']},

 {id:'henosepilachna-vigintioctopunctata',n:'Kumbang koksi pemakan daun',en:'28-spotted ladybird',s:'Henosepilachna vigintioctopunctata',a:'(Fabricius, 1775)',o:'Coleoptera',f:'Coccinellidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Terung','Kentang','Tomat','Mentimun'],peran:'Hama',
  r:'Berbeda dengan kebanyakan kumbang koksi yang predator, kumbang ini dan larvanya yang berduri mengikis daun terung dan kentang sehingga daun berjendela lalu kering.',
  c:{
  pan:['Hitung kumbang dan larva per tanaman.'],
  fis:['Kumpulkan kumbang, larva, dan kelompok telur kuning di bawah daun.'],
  hay:['Parasitoid larva Pediobius foveolatus.'],
  kim:['Insektisida terdaftar bila populasi tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Henosepilachna vigintioctopunctata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'leucinodes-orbonalis',n:'Penggerek buah terung',en:'Eggplant fruit and shoot borer',s:'Leucinodes orbonalis',a:'Guenée, 1854',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Terung'],peran:'Hama',
  r:'Hama utama terung di Asia. Larva menggerek pucuk sehingga layu, lalu menggerek buah sehingga buah berlubang dan tidak laku.',
  c:{
  pan:['Amati pucuk layu dan buah berlubang; pasang perangkap feromon.'],
  kul:['Pangkas dan musnahkan pucuk layu serta buah terserang setiap minggu.'],
  fis:['Kurungan kasa atau kelambu di persemaian dan pertanaman.'],
  hay:['Parasitoid larva Trathala flavoorbitalis.'],
  sem:['Perangkap feromon seks untuk penangkapan massal.'],
  kim:['Insektisida terdaftar IRAC 28 atau 5 dengan masa tunggu panen sesuai label.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Leucinodes orbonalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Srinivasan, R. (2008). Integrated pest management for eggplant fruit and shoot borer (Leucinodes orbonalis) in south and southeast Asia: past, present and future. Journal of Biopesticides 1(2): 105–112.']},

 {id:'aulacophora-similis',n:'Kumbang daun oranye',en:'Pumpkin beetle',s:'Aulacophora similis',a:'(Olivier, 1808)',o:'Coleoptera',f:'Chrysomelidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Mentimun','Melon','Semangka','Labu'],peran:'Hama',
  r:'Kumbang oranye yang memakan daun dan bunga labu-labuan dengan pola melingkar; larvanya memakan akar. Bibit muda bisa habis.',
  c:{
  pan:['Amati kumbang pada pagi hari di bibit muda.'],
  fis:['Tangkap kumbang dan pasang sungkup kasa pada bibit.'],
  kul:['Tanam serempak dan bersihkan sisa tanaman.'],
  kim:['Insektisida terdaftar pada bibit bila populasi tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Aulacophora similis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hellula-undalis',n:'Penggerek titik tumbuh kubis',en:'Cabbage webworm',s:'Hellula undalis',a:'(Fabricius, 1781)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Kubis','Sawi','Lobak'],peran:'Hama',
  r:'Larva menggerek titik tumbuh bibit kubis sehingga tanaman tidak membentuk krop atau bercabang.',
  c:{
  pan:['Periksa titik tumbuh bibit selama 4 minggu pertama.'],
  fis:['Musnahkan bibit terserang dan pasang sungkup kasa di persemaian.'],
  hay:['Bacillus thuringiensis.'],
  kim:['Insektisida terdaftar di persemaian bila serangan tinggi.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Hellula undalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'phyllotreta-striolata',n:'Kumbang loncat',en:'Striped flea beetle',s:'Phyllotreta striolata',a:'(Fabricius, 1803)',o:'Coleoptera',f:'Chrysomelidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Sawi','Kubis','Lobak'],peran:'Hama',
  r:'Kumbang kecil bergaris kuning yang meloncat bila diganggu, membuat lubang-lubang kecil pada daun sawi. Larvanya memakan akar.',
  c:{
  pan:['Pasang perangkap lekat kuning.'],
  kul:['Gilir tanaman dengan bukan kubis-kubisan dan bersihkan gulma inang.'],
  fis:['Sungkup kasa halus di persemaian.'],
  hay:['Nematoda entomopatogen di tanah untuk larva.'],
  kim:['Insektisida terdaftar bila populasi tinggi pada bibit.']},
  p:['Capinera, J.L. (2001). Handbook of Vegetable Pests. Academic Press, San Diego.','CABI Compendium: lembar data Phyllotreta striolata. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'scirtothrips-dorsalis',n:'Thrips teh',en:'Chilli thrips',s:'Scirtothrips dorsalis',a:'Hood, 1919',o:'Thysanoptera',f:'Thripidae',g:'SERANGGA',t:'pengisap',
  kom:['Cabai','Teh','Mangga','Bawang'],peran:'Hama',
  r:'Thrips kecil yang menyerang pucuk muda cabai dan teh sehingga daun keriting ke atas dan bergaris cokelat.',
  c:{
  pan:['Pasang perangkap lekat kuning atau biru dan amati pucuk.'],
  kul:['Bersihkan gulma inang dan gilir tanaman.'],
  hay:['Kepik Orius, tungau predator, dan cendawan entomopatogen.'],
  kim:['Insektisida IRAC 5 atau 6 dengan pergiliran golongan.']},
  p:['CABI Compendium: lembar data Scirtothrips dorsalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'bactrocera-umbrosa',n:'Lalat buah nangka',en:'Breadfruit fly',s:'Bactrocera umbrosa',a:'(Fabricius, 1805)',o:'Diptera',f:'Tephritidae',g:'SERANGGA',t:'perusak buah',
  kom:['Nangka','Cempedak','Sukun'],peran:'Hama dan organisme karantina',
  r:'Lalat buah bersayap tiga pita melintang yang menyerang buah famili Moraceae. Larva memakan daging buah sehingga buah busuk dari dalam.',
  c:{
  pan:['Perangkap metil eugenol untuk memantau lalat jantan.'],
  kul:['Kumpulkan dan musnahkan buah yang jatuh atau busuk.'],
  fis:['Bungkus buah nangka muda dengan karung atau plastik.'],
  sem:['Penangkapan massal jantan dengan metil eugenol dan umpan protein untuk betina.']},
  p:['CABI Compendium: lembar data Bactrocera umbrosa. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Peña, J.E., Sharp, J.L. & Wysoki, M. (eds.) (2002). Tropical Fruit Pests and Pollinators: Biology, Economic Importance, Natural Enemies and Control. CABI Publishing, Wallingford.','Drew, R.A.I. & Hancock, D.L. (1994). The Bactrocera dorsalis complex of fruit flies (Diptera: Tephritidae: Dacinae) in Asia. Bulletin of Entomological Research Supplement 2.']},

 {id:'sternochetus-mangiferae',n:'Penggerek biji mangga',en:'Mango seed weevil',s:'Sternochetus mangiferae',a:'(Fabricius, 1775)',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Mangga'],peran:'Hama dan organisme karantina',
  r:'Larva hidup di dalam biji mangga tanpa tanda dari luar, lalu kumbang dewasa keluar melalui daging buah. Hama ini menjadi hambatan ekspor mangga ke banyak negara.',
  c:{
  reg:['Diatur sebagai organisme karantina oleh banyak negara pengimpor; buah dari kebun terserang ditolak.'],
  pan:['Belah sampel buah atau biji jatuh untuk menghitung tingkat serangan.'],
  kul:['Kumpulkan dan musnahkan buah dan biji yang jatuh, termasuk biji sisa konsumsi di sekitar kebun.','Kumpulkan kumbang yang bersembunyi di celah kulit batang sebelum berbunga.'],
  kim:['Insektisida terdaftar pada saat buah sebesar kelereng bila serangan tinggi.']},
  p:['Peña, J.E., Sharp, J.L. & Wysoki, M. (eds.) (2002). Tropical Fruit Pests and Pollinators: Biology, Economic Importance, Natural Enemies and Control. CABI Publishing, Wallingford.','CABI Compendium: lembar data Sternochetus mangiferae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'idioscopus-clypealis',n:'Wereng mangga',en:'Mango leafhopper',s:'Idioscopus clypealis',a:'(Lethierry, 1889)',o:'Hemiptera',f:'Cicadellidae',g:'SERANGGA',t:'pengisap',
  kom:['Mangga'],peran:'Hama',
  r:'Nimfa dan imago mengisap tangkai bunga sehingga bunga gugur, dan embun madunya ditumbuhi cendawan jelaga yang menghitamkan daun.',
  c:{
  pan:['Ketuk malai bunga di atas kertas putih untuk menghitung wereng saat pembungaan.'],
  kul:['Pangkas tajuk agar tidak rimbun dan cahaya masuk.'],
  hay:['Cendawan Beauveria bassiana dan Metarhizium anisopliae; laba-laba dan semut rangrang.'],
  kim:['Insektisida terdaftar saat bunga mulai muncul bila populasi tinggi, dengan memperhatikan lebah penyerbuk.']},
  p:['Peña, J.E., Sharp, J.L. & Wysoki, M. (eds.) (2002). Tropical Fruit Pests and Pollinators: Biology, Economic Importance, Natural Enemies and Control. CABI Publishing, Wallingford.','CABI Compendium: lembar data Idioscopus clypealis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'cosmopolites-sordidus',n:'Penggerek bonggol pisang',en:'Banana weevil',s:'Cosmopolites sordidus',a:'(Germar, 1824)',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Pisang','Abaka'],peran:'Hama',
  r:'Larva menggerek bonggol pisang sehingga tanaman lemah, mudah roboh, dan tandannya kecil. Penyebarannya terutama melalui bibit bonggol yang terinfestasi.',
  c:{
  pan:['Pasang perangkap potongan batang semu dan hitung kumbang yang terkumpul.'],
  kul:['Gunakan bibit bersih, misalnya hasil kultur jaringan, atau kupas dan rendam bonggol bibit dalam air panas.','Sanitasi: potong batang setelah panen rata tanah dan cacah sisa batang.'],
  fis:['Perangkap belahan batang semu untuk menangkap kumbang secara massal.'],
  hay:['Cendawan Beauveria bassiana pada perangkap batang dan nematoda entomopatogen.'],
  sem:['Perangkap feromon agregasi sordidin.']},
  p:['Gold, C.S., Peña, J.E. & Karamura, E.B. (2001). Biology and integrated pest management for the banana weevil Cosmopolites sordidus (Germar) (Coleoptera: Curculionidae). Integrated Pest Management Reviews 6: 79–155.','CABI Compendium: lembar data Cosmopolites sordidus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.']},

 {id:'erionota-thrax',n:'Ulat penggulung daun pisang',en:'Banana skipper',s:'Erionota thrax',a:'(Linnaeus, 1767)',o:'Lepidoptera',f:'Hesperiidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Pisang'],peran:'Hama',
  r:'Larva berlapis lilin putih menggulung daun pisang menjadi tabung dan memakannya dari dalam; serangan berat membuat daun tinggal tulang.',
  c:{
  pan:['Hitung gulungan daun per tanaman.'],
  fis:['Potong dan musnahkan gulungan daun berisi larva atau pupa.'],
  hay:['Parasitoid larva Cotesia erionotae dan parasitoid telur Ooencyrtus erionotae.'],
  kim:['Insektisida terdaftar hanya bila serangan sangat berat.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Erionota thrax. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'odoiporus-longicollis',n:'Penggerek batang pisang',en:'Banana stem weevil',s:'Odoiporus longicollis',a:'(Olivier, 1807)',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Pisang'],peran:'Hama',
  r:'Larva menggerek batang semu pisang sehingga keluar getah, batang membusuk, dan tanaman patah sebelum tandan masak.',
  c:{
  pan:['Amati lubang dan getah pada batang semu; pasang perangkap potongan batang.'],
  kul:['Buang pelepah kering, potong batang setelah panen, dan cacah sisa tanaman.'],
  hay:['Cendawan Beauveria bassiana dan Metarhizium anisopliae pada perangkap batang.']},
  p:['CABI Compendium: lembar data Odoiporus longicollis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'phyllocnistis-citrella',n:'Pengorok daun jeruk',en:'Citrus leafminer',s:'Phyllocnistis citrella',a:'Stainton, 1856',o:'Lepidoptera',f:'Gracillariidae',g:'SERANGGA',t:'pengorok daun',
  kom:['Jeruk'],peran:'Hama',
  r:'Larva membuat liang berkelok keperakan pada daun muda jeruk sehingga daun menggulung. Luka korokan memudahkan bakteri kanker jeruk masuk.',
  c:{
  pan:['Amati tunas muda setiap periode pertunasan.'],
  kul:['Atur pertunasan serempak dengan pemangkasan dan pemupukan sehingga masa rentan singkat.'],
  hay:['Parasitoid Ageniaspis citricola dan parasitoid Eulophidae lain.'],
  kim:['Minyak hortikultura atau insektisida terdaftar pada saat tunas muda muncul.']},
  p:['CABI Compendium: lembar data Phyllocnistis citrella. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'papilio-demoleus',n:'Ulat jeruk',en:'Lime swallowtail',s:'Papilio demoleus',a:'Linnaeus, 1758',o:'Lepidoptera',f:'Papilionidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Jeruk'],peran:'Hama',
  r:'Larva memakan daun muda jeruk, terutama di persemaian dan tanaman muda; larva muda menyerupai kotoran burung.',
  c:{
  pan:['Periksa tunas muda di persemaian.'],
  fis:['Petik telur dan larva dengan tangan.'],
  hay:['Parasitoid telur dan pupa; Bacillus thuringiensis.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Papilio demoleus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'toxoptera-citricida',n:'Kutu daun cokelat jeruk',en:'Brown citrus aphid',s:'Toxoptera citricida',a:'(Kirkaldy, 1907)',o:'Hemiptera',f:'Aphididae',g:'SERANGGA',t:'pengisap',
  kom:['Jeruk'],peran:'Hama dan vektor virus',
  r:'Koloni kutu hitam pada tunas muda jeruk. Kutu ini vektor paling efisien virus tristeza (CTV) yang mematikan jeruk pada batang bawah yang peka.',
  c:{
  pan:['Amati tunas muda pada setiap periode pertunasan.'],
  kul:['Gunakan bibit bebas penyakit dan batang bawah yang toleran tristeza.'],
  hay:['Kumbang koksi, larva Syrphidae, dan parasitoid Aphidiinae.'],
  kim:['Insektisida terdaftar pada tunas muda bila koloni padat.']},
  p:['CABI Compendium: lembar data Toxoptera citricida. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'dysmicoccus-brevipes',n:'Kutu putih nanas',en:'Pineapple mealybug',s:'Dysmicoccus brevipes',a:'(Cockerell, 1893)',o:'Hemiptera',f:'Pseudococcidae',g:'SERANGGA',t:'pengisap',
  kom:['Nanas','Pisang','Tebu'],peran:'Hama dan vektor virus',
  r:'Koloni kutu putih di pangkal daun dan akar nanas yang dijaga semut. Kutu ini menularkan virus layu nanas (pineapple mealybug wilt) sehingga daun memerah dan layu.',
  c:{
  pan:['Periksa pangkal daun dan akar; perhatikan semut yang berkerumun.'],
  kul:['Gunakan bibit sehat dan bersihkan sisa tanaman lama.'],
  fis:['Kendalikan semut yang melindungi kutu, misalnya dengan umpan semut.'],
  hay:['Kumbang koksi Cryptolaemus montrouzieri dan parasitoid.'],
  kim:['Celup bibit dalam insektisida terdaftar sebelum tanam di kebun endemik.']},
  p:['CABI Compendium: lembar data Dysmicoccus brevipes. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Peña, J.E., Sharp, J.L. & Wysoki, M. (eds.) (2002). Tropical Fruit Pests and Pollinators: Biology, Economic Importance, Natural Enemies and Control. CABI Publishing, Wallingford.']},

 {id:'conogethes-punctiferalis',n:'Penggerek buah durian dan kakao',en:'Yellow peach moth',s:'Conogethes punctiferalis',a:'(Guenée, 1854)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Durian','Kakao','Jagung','Jahe','Kapulaga','Pepaya'],peran:'Hama',
  r:'Larva yang sangat polifag menggerek buah durian, kakao, dan banyak buah lain; buah berlubang penuh kotoran dan mudah busuk.',
  c:{
  pan:['Amati lubang gerekan dan kotoran pada buah muda.'],
  kul:['Petik dan musnahkan buah terserang; jarangkan buah.'],
  fis:['Bungkus buah muda.'],
  hay:['Parasitoid dan Bacillus thuringiensis.'],
  kim:['Insektisida terdaftar pada buah muda bila serangan tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Conogethes punctiferalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'planococcus-minor',n:'Kutu putih pasifik',en:'Pacific mealybug',s:'Planococcus minor',a:'(Maskell, 1897)',o:'Hemiptera',f:'Pseudococcidae',g:'SERANGGA',t:'pengisap',
  kom:['Kakao','Kopi','Jeruk','Pisang','Mangga'],peran:'Hama dan vektor virus',
  r:'Kutu putih yang hidup berkoloni pada tunas, bunga, dan buah, sering dijaga semut. Pada kakao di Afrika Barat menularkan virus bengkak pucuk; di Asia lebih penting sebagai perusak buah dan tunas.',
  c:{
  pan:['Periksa ketiak tunas dan pangkal buah; perhatikan semut.'],
  kul:['Pangkas bagian yang terserang dan kendalikan semut penjaga.'],
  hay:['Kumbang koksi Cryptolaemus montrouzieri dan parasitoid Encyrtidae.'],
  kim:['Insektisida terdaftar atau minyak nabati bila koloni padat.']},
  p:['CABI Compendium: lembar data Planococcus minor. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Entwistle, P.F. (1972). Pests of Cocoa. Longman, London.']},

 {id:'aleurodicus-dispersus',n:'Kutu kebul spiral',en:'Spiralling whitefly',s:'Aleurodicus dispersus',a:'Russell, 1965',o:'Hemiptera',f:'Aleyrodidae',g:'SERANGGA',t:'pengisap',
  kom:['Jambu biji','Pisang','Kelapa','Singkong','Tanaman hias'],peran:'Hama invasif',
  r:'Asli Karibia dan menyebar ke Asia Tenggara pada 1990-an. Betina meletakkan telur dalam pola spiral berlilin di bawah daun; koloninya menghasilkan embun madu dan cendawan jelaga.',
  c:{
  pan:['Amati pola spiral lilin di bawah daun.'],
  kul:['Pangkas dan musnahkan daun yang terserang berat.'],
  hay:['Parasitoid Encarsia guadeloupae dan kumbang koksi predator.'],
  kim:['Hindari insektisida berspektrum luas yang membunuh parasitoid; gunakan sabun atau minyak hortikultura.']},
  p:['CABI Compendium: lembar data Aleurodicus dispersus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'setora-nitens',n:'Ulat api setora',en:'Nettle caterpillar',s:'Setora nitens',a:'(Walker, 1855)',o:'Lepidoptera',f:'Limacodidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa sawit','Kelapa'],peran:'Hama',
  r:'Salah satu ulat api utama kelapa sawit selain Setothosea asigna. Larva berduri gatal memakan daun sampai tinggal lidi; ledakan populasi menurunkan produksi tandan 1–2 tahun berikutnya.',
  c:{
  pan:['Sensus ulat per pelepah contoh secara berkala dan kendalikan bila melewati ambang kritis.'],
  kul:['Tanam tanaman berbunga seperti Turnera subulata dan Cassia cobanensis sebagai sumber nektar parasitoid dan predator.'],
  hay:['Virus β-Nudaurelia dan granulovirus dari larva sakit, cendawan Cordyceps militaris pada kepompong, predator Sycanus dan Eocanthecona furcellata.'],
  kim:['Insektisida terdaftar atau injeksi batang hanya saat ledakan populasi; hindari penyemprotan rutin yang membunuh musuh alami.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Setora nitens. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'darna-trima',n:'Ulat api darna',en:'Small nettle caterpillar',s:'Darna trima',a:'(Moore, 1859)',o:'Lepidoptera',f:'Limacodidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa sawit','Kelapa'],peran:'Hama',
  r:'Ulat api kecil yang hidup bergerombol di bawah daun dan mengikis permukaannya. Populasinya bisa sangat tinggi dalam waktu singkat.',
  c:{
  pan:['Sensus ulat per pelepah contoh.'],
  kul:['Tanaman berbunga untuk musuh alami.'],
  hay:['Virus dan cendawan entomopatogen; predator kepik Sycanus.'],
  kim:['Insektisida terdaftar hanya saat ledakan populasi.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','CABI Compendium: lembar data Darna trima. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'metisa-plana',n:'Ulat kantong kelapa sawit',en:'Oil palm bagworm',s:'Metisa plana',a:'Walker, 1883',o:'Lepidoptera',f:'Psychidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa sawit','Kelapa'],peran:'Hama',
  r:'Larva hidup di dalam kantong dari potongan daun dan memakan daun sampai berlubang dan kering. Ledakannya bisa meliputi ribuan hektare kebun.',
  c:{
  pan:['Sensus larva hidup per pelepah dan bedakan kantong kosong dari yang berisi larva.'],
  kul:['Tanaman berbunga untuk parasitoid.'],
  hay:['Parasitoid dan predator alami; Bacillus thuringiensis pada larva muda.'],
  kim:['Injeksi batang atau penyemprotan insektisida terdaftar saat ledakan populasi pada larva muda.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','CABI Compendium: lembar data Metisa plana. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Kok, C.C., Eng, O.K., Razak, A.R. & Arshad, A.M. (2011). Microstructure and life cycle of Metisa plana Walker (Lepidoptera: Psychidae). Journal of Sustainability Science and Management 6(1): 51–59.']},

 {id:'mahasena-corbetti',n:'Ulat kantong besar',en:'Large bagworm',s:'Mahasena corbetti',a:'Tams, 1928',o:'Lepidoptera',f:'Psychidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa sawit','Kelapa'],peran:'Hama',
  r:'Ulat kantong berukuran besar dengan kantong dari potongan daun. Larva makan rakus sehingga daun cepat habis.',
  c:{
  pan:['Sensus larva per pelepah.'],
  fis:['Kutip kantong secara manual pada serangan terbatas.'],
  hay:['Parasitoid dan Bacillus thuringiensis.'],
  kim:['Injeksi batang insektisida terdaftar saat ledakan.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','CABI Compendium: lembar data Mahasena corbetti. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'tirathaba-mundella',n:'Penggerek tandan kelapa sawit',en:'Oil palm bunch moth',s:'Tirathaba mundella',a:'Walker, 1864',o:'Lepidoptera',f:'Pyralidae',g:'SERANGGA',t:'penggerek',
  kom:['Kelapa sawit','Kelapa'],peran:'Hama',
  r:'Larva menggerek bunga dan buah muda pada tandan sehingga buah gugur dan tandan berisi kotoran. Lebih banyak di tanaman muda dan kebun yang tandannya tidak dipanen rutin.',
  c:{
  pan:['Periksa tandan muda dan bunga.'],
  kul:['Panen dan kastrasi teratur; buang tandan busuk dan bunga jantan kering.'],
  hay:['Bacillus thuringiensis dan parasitoid.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','CABI Compendium: lembar data Tirathaba mundella. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'rattus-tiomanicus',n:'Tikus pohon (tikus kebun)',en:'Malaysian field rat',s:'Rattus tiomanicus',a:'(Miller, 1900)',o:'Rodentia',f:'Muridae',g:'VERTEBRATA',t:'pengerat',
  kom:['Kelapa sawit','Kelapa','Kakao'],peran:'Hama',
  r:'Tikus utama di perkebunan kelapa sawit. Tikus memakan buah dan bunga pada tandan serta melukai titik tumbuh tanaman muda.',
  c:{
  pan:['Hitung umpan yang dimakan dan buah yang digerogoti tikus per blok.'],
  kul:['Jaga kebersihan piringan dan gawangan dari tumpukan pelepah tempat bersarang.'],
  hay:['Burung hantu Tyto alba dengan sarang buatan (satu rumah burung hantu untuk beberapa hektare) terbukti menekan populasi tikus.'],
  kim:['Umpan rodentisida antikoagulan secara berkala bila serangan tinggi, dengan memperhatikan keselamatan burung hantu.']},
  p:['Susanto, A., Prasetyo, A.E., Priwiratama, H. dkk. (2012). Kunci Sukses Pengendalian Hama dan Penyakit Kelapa Sawit. Pusat Penelitian Kelapa Sawit, Medan.','Singleton, G.R., Hinds, L.A., Leirs, H. & Zhang, Z. (eds.) (1999). Ecologically-based Management of Rodent Pests. ACIAR Monograph No. 59. ACIAR, Canberra.','CABI Compendium: lembar data Rattus tiomanicus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'rhynchophorus-vulneratus',n:'Kumbang sagu (kumbang moncong merah)',en:'Asian palm weevil',s:'Rhynchophorus vulneratus',a:'(Panzer, 1798)',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Kelapa','Kelapa sawit','Sagu','Aren','Palem hias'],peran:'Hama',
  r:'Larva menggerek batang dan titik tumbuh palma sehingga pucuk layu dan tanaman mati. Di Indonesia jenis ini yang umum; kerabatnya R. ferrugineus adalah kumbang merah palma yang menyebar ke banyak negara. Kumbang tertarik pada luka di batang, termasuk bekas serangan kumbang tanduk.',
  c:{
  pan:['Pasang perangkap feromon agregasi dengan umpan potongan batang.'],
  kul:['Hindari melukai batang; tutup luka dengan ter atau lumpur, dan kendalikan kumbang tanduk yang membuka jalan masuk.','Tebang dan cacah pohon mati agar tidak menjadi tempat berkembang biak.'],
  hay:['Cendawan Beauveria bassiana dan Metarhizium anisopliae.'],
  sem:['Penangkapan massal dengan feromon agregasi.'],
  kim:['Injeksi batang insektisida terdaftar pada pohon terserang awal.']},
  p:['Rugman-Jones, P.F., Hoddle, C.D., Hoddle, M.S. & Stouthamer, R. (2013). The lesser of two weevils: molecular-genetics of pest palm weevil populations confirm Rhynchophorus vulneratus (Panzer 1798) as a valid species distinct from R. ferrugineus (Olivier 1790), and reveal the global extent of both. PLoS ONE 8(10).','Lever, R.J.A.W. (1969). Pests of the Coconut Palm. FAO Agricultural Studies No. 77. FAO, Roma.','Faleiro, J.R. (2006). A review of the issues and management of the red palm weevil Rhynchophorus ferrugineus (Coleoptera: Rhynchophoridae) in coconut and date palm during the last one hundred years. International Journal of Tropical Insect Science 26(3): 135–154.']},

 {id:'artona-catoxantha',n:'Ulat api kelapa (artona)',en:'Coconut leaf moth',s:'Artona catoxantha',a:'(Hampson, 1892)',o:'Lepidoptera',f:'Zygaenidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa','Kelapa sawit'],peran:'Hama',
  r:'Larva mengikis daun kelapa sehingga daun cokelat seperti terbakar. Pernah menjadi hama kelapa penting di Indonesia dan Malaysia.',
  c:{
  pan:['Pantau larva dan daun cokelat pada pelepah bawah.'],
  fis:['Potong pelepah bawah yang terserang berat.'],
  hay:['Lalat parasitoid Bessa remota yang terkenal efektif menekan hama ini.']},
  p:['Lever, R.J.A.W. (1969). Pests of the Coconut Palm. FAO Agricultural Studies No. 77. FAO, Roma.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Artona catoxantha. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'sexava-nubila',n:'Belalang sexava',en:'Coconut long-horned grasshopper',s:'Sexava nubila',a:'(Stål, 1874)',o:'Orthoptera',f:'Tettigoniidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa','Kelapa sawit','Pisang'],peran:'Hama',
  r:'Belalang besar bersungut panjang yang memakan daun kelapa sampai tinggal lidi, terutama di Sulawesi Utara, Maluku, dan Papua.',
  c:{
  pan:['Hitung nimfa dan kerusakan daun.'],
  kul:['Bersihkan gulma dan semak di bawah tegakan, tempat telur diletakkan di tanah.'],
  hay:['Parasitoid telur Leefmansia bicolor dan cendawan Metarhizium.'],
  kim:['Injeksi batang insektisida terdaftar saat ledakan populasi.']},
  p:['Lever, R.J.A.W. (1969). Pests of the Coconut Palm. FAO Agricultural Studies No. 77. FAO, Roma.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Sexava nubila. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hidari-irava',n:'Ulat penggulung daun kelapa',en:'Coconut skipper',s:'Hidari irava',a:'(Moore, 1858)',o:'Lepidoptera',f:'Hesperiidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Kelapa','Kelapa sawit'],peran:'Hama',
  r:'Larva bergerombol dalam gulungan anak daun dan memakan helaian daun kelapa.',
  c:{
  pan:['Hitung gulungan daun berisi larva.'],
  fis:['Potong anak daun yang tergulung pada tanaman muda.'],
  hay:['Parasitoid larva dan pupa, misalnya dari famili Braconidae.']},
  p:['Lever, R.J.A.W. (1969). Pests of the Coconut Palm. FAO Agricultural Studies No. 77. FAO, Roma.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Hidari irava. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'aspidiotus-destructor',n:'Kutu perisai kelapa',en:'Coconut scale',s:'Aspidiotus destructor',a:'Signoret, 1869',o:'Hemiptera',f:'Diaspididae',g:'SERANGGA',t:'pengisap',
  kom:['Kelapa','Kelapa sawit','Pisang','Mangga','Pepaya'],peran:'Hama',
  r:'Kutu perisai bulat pipih yang menutupi permukaan bawah daun; daun menguning, mengering, dan produksi turun.',
  c:{
  pan:['Periksa permukaan bawah anak daun.'],
  fis:['Potong dan bakar pelepah yang terserang berat.'],
  hay:['Kumbang koksi predator dari genus Chilocorus dan Telsimia serta parasitoid Aphytis.']},
  p:['Lever, R.J.A.W. (1969). Pests of the Coconut Palm. FAO Agricultural Studies No. 77. FAO, Roma.','CABI Compendium: lembar data Aspidiotus destructor. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'zeuzera-coffeae',n:'Penggerek batang merah',en:'Red coffee borer',s:'Zeuzera coffeae',a:'Nietner, 1861',o:'Lepidoptera',f:'Cossidae',g:'SERANGGA',t:'penggerek',
  kom:['Kopi','Kakao','Teh','Jati','Jambu mete'],peran:'Hama',
  r:'Larva merah menggerek cabang dan batang muda sehingga cabang di atasnya layu dan patah. Serbuk gerek keluar dari lubang di batang.',
  c:{
  pan:["Cari cabang layu dan serbuk gerek."],
  fis:["Potong cabang terserang sekitar 10 cm di bawah lubang gerekan lalu musnahkan (Ditjenbun 2019), atau tusuk larva dengan kawat melalui lubang gerekan.", "Perangkap lampu untuk ngengat (Harni dkk. 2015)."],
  hay:["Suntikkan Beauveria bassiana 10⁶ spora/ml ke lubang gerekan lalu tutup lubangnya (Ditjenbun 2019).", "Infus akar dengan MS APH (Ditjenbun 2019)."],
  kim:["BIOTRIS (asam alfa-eleostearat) dimasukkan ke lubang gerekan aktif (Harni dkk. 2015).", "Insektisida kimia hanya pilihan terakhir pada waktu yang tepat (Harni dkk. 2015): masukkan insektisida terdaftar ke lubang gerekan lalu tutup dengan lumpur."]},
  p:["Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.", "Le Pelley, R.H. (1968). Pests of Coffee. Longmans, London.", "CABI Compendium: lembar data Zeuzera coffeae. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium", "Maryani, Y. & Daniati, C. (peny.); Samsudin & Arsiah (ed.) (2019). Buku Saku Hama dan Penyakit Tanaman Kakao. Direktorat Perlindungan Perkebunan, Direktorat Jenderal Perkebunan, Kementerian Pertanian. https://repository.pertanian.go.id/bitstream/handle/123456789/9785/Buku%20saku%20hama%20dan%20penyakit%20kakao.pdf", "Harni, R., Samsudin, Amaria, W., Indriati, G., Soesanthy, F., Khaerati, Taufiq, E., Hasibuan, A.M. & Hapsari, A.D. (2015). Teknologi Pengendalian Hama dan Penyakit Tanaman Kopi. IAARD Press, Badan Litbang Pertanian. ISBN 978-602-344-133-4. https://repository.pertanian.go.id/bitstreams/1a41d808-3997-4671-b574-df32765da108/download"]},

 {id:'xylosandrus-compactus',n:'Penggerek cabang kopi',en:'Black twig borer',s:'Xylosandrus compactus',a:'(Eichhoff, 1876)',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Kopi','Kakao','Alpukat','Mahoni'],peran:'Hama',
  r:'Kumbang betina menggerek ranting dan membiakkan cendawan ambrosia di dalamnya sebagai makanan larva. Ranting di atas lubang layu dan mati.',
  c:{
  pan:["Amati ranting layu dengan lubang kecil di sisi bawah."],
  kul:["Pangkas dan bakar ranting terserang; jaga pohon pelindung dan pemupukan agar tanaman tidak tertekan."],
  hay:["Cendawan Beauveria bassiana atau BIOTRIS (Harni dkk. 2015)."],
  sem:["Perangkap berumpan etanol untuk pemantauan.", "Perangkap yang sama dengan perangkap penggerek buah kopi (Harni dkk. 2015)."]},
  p:["Le Pelley, R.H. (1968). Pests of Coffee. Longmans, London.", "CABI Compendium: lembar data Xylosandrus compactus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium", "Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.", "Harni, R., Samsudin, Amaria, W., Indriati, G., Soesanthy, F., Khaerati, Taufiq, E., Hasibuan, A.M. & Hapsari, A.D. (2015). Teknologi Pengendalian Hama dan Penyakit Tanaman Kopi. IAARD Press, Badan Litbang Pertanian. ISBN 978-602-344-133-4. https://repository.pertanian.go.id/bitstreams/1a41d808-3997-4671-b574-df32765da108/download"]},

 {id:'coccus-viridis',n:'Kutu hijau kopi',en:'Green coffee scale',s:'Coccus viridis',a:'(Green, 1889)',o:'Hemiptera',f:'Coccidae',g:'SERANGGA',t:'pengisap',
  kom:['Kopi','Jeruk','Jambu biji'],peran:'Hama',
  r:'Kutu lunak hijau yang berderet di sepanjang tulang daun dan ranting muda, dijaga semut. Embun madunya ditumbuhi cendawan jelaga.',
  c:{
  pan:["Periksa daun muda dan ranting; perhatikan semut."],
  kul:["Kendalikan semut penjaga dan pangkas bagian yang terserang.", "Pangkas dan atur pohon penaung (Harni dkk. 2015)."],
  hay:["Cendawan Lecanicillium lecanii dapat membunuh kutu hijau sampai 90% pada musim hujan dan akhir kemarau (Harni dkk. 2015).", "Kumbang koksi serta parasitoid Coccophagus rusti dan Encarsia sp. (Harni dkk. 2015)."],
  kim:["Minyak nabati atau insektisida terdaftar bila populasi tinggi.", "Rendaman tembakau 1 kg dalam 2 l air, diencerkan 10 kali (Harni dkk. 2015)."]},
  p:["Le Pelley, R.H. (1968). Pests of Coffee. Longmans, London.", "Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.", "CABI Compendium: lembar data Coccus viridis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium", "Harni, R., Samsudin, Amaria, W., Indriati, G., Soesanthy, F., Khaerati, Taufiq, E., Hasibuan, A.M. & Hapsari, A.D. (2015). Teknologi Pengendalian Hama dan Penyakit Tanaman Kopi. IAARD Press, Badan Litbang Pertanian. ISBN 978-602-344-133-4. https://repository.pertanian.go.id/bitstreams/1a41d808-3997-4671-b574-df32765da108/download"]},

 {id:'homona-coffearia',n:'Ulat penggulung daun teh',en:'Tea tortrix',s:'Homona coffearia',a:'(Nietner, 1861)',o:'Lepidoptera',f:'Tortricidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Teh','Kopi'],peran:'Hama',
  r:'Larva merekatkan daun pucuk teh dan memakan dari dalam gulungan sehingga pucuk tidak layak petik.',
  c:{
  pan:['Hitung pucuk tergulung saat pemetikan.'],
  kul:['Petik teratur, karena pemetikan juga membuang telur dan larva muda.'],
  hay:['Parasitoid larva dan virus granulosis.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Homona coffearia. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'chilo-sacchariphagus',n:'Penggerek batang tebu bergaris',en:'Sugarcane internode borer',s:'Chilo sacchariphagus',a:'(Bojer, 1856)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Tebu'],peran:'Hama',
  r:'Hama tebu utama di Jawa. Larva menggerek ruas batang sehingga rendemen gula turun dan batang mudah patah.',
  c:{
  pan:['Amati gejala daun berlubang seperti jendela dan ruas tergerek; pasang perangkap feromon.'],
  kul:['Gunakan bibit bebas hama dan bersihkan sisa tebangan.'],
  hay:['Parasitoid telur Trichogramma chilonis yang diperbanyak dan dilepas di kebun tebu, serta parasitoid larva Cotesia flavipes.'],
  var:['Gunakan varietas yang kurang disukai.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Chilo sacchariphagus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium','Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.']},

 {id:'scirpophaga-excerptalis',n:'Penggerek pucuk tebu',en:'Sugarcane top borer',s:'Scirpophaga excerptalis',a:'(Walker, 1863)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'penggerek',
  kom:['Tebu'],peran:'Hama',
  r:'Larva masuk melalui tulang daun ke titik tumbuh tebu sehingga pucuk mati dan muncul tunas samping (sogolan).',
  c:{
  pan:['Hitung batang bergejala mati pucuk dan kelompok telur berbulu jingga di bawah daun.'],
  fis:['Kumpulkan kelompok telur dan potong pucuk terserang.'],
  hay:['Parasitoid telur dan larva.'],
  kim:['Insektisida sistemik terdaftar pada tanaman muda di daerah endemik.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Scirpophaga excerptalis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'lepidiota-stigma',n:'Uret tebu',en:'Sugarcane white grub',s:'Lepidiota stigma',a:'(Fabricius, 1798)',o:'Coleoptera',f:'Scarabaeidae',g:'SERANGGA',t:'pemakan akar',
  kom:['Tebu','Jagung','Ubi kayu'],peran:'Hama',
  r:'Larva (uret) memakan akar tebu sehingga tanaman layu dan mudah roboh, terutama di lahan berpasir.',
  c:{
  pan:['Gali contoh tanah untuk menghitung uret; kumbang terbang pada awal musim hujan.'],
  kul:['Olah tanah dalam untuk membongkar uret agar dimakan burung.'],
  fis:['Kumpulkan kumbang dewasa saat terbang awal musim hujan dan uret saat olah tanah.'],
  hay:['Cendawan Metarhizium anisopliae yang dicampurkan ke tanah.'],
  kim:['Insektisida tanah terdaftar di daerah endemik.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Lepidiota stigma. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'ceratovacuna-lanigera',n:'Kutu bulu putih tebu',en:'Sugarcane woolly aphid',s:'Ceratovacuna lanigera',a:'Zehntner, 1897',o:'Hemiptera',f:'Aphididae',g:'SERANGGA',t:'pengisap',
  kom:['Tebu'],peran:'Hama',
  r:'Koloni kutu berlapis lilin putih di bawah daun tebu. Embun madunya ditumbuhi cendawan jelaga sehingga fotosintesis dan rendemen turun.',
  c:{
  pan:['Amati koloni putih di bawah daun pada musim kemarau.'],
  hay:['Predator Dipha aphidivora, larva Syrphidae, dan kumbang koksi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Ceratovacuna lanigera. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'lophobaris-piperis',n:'Penggerek batang lada',en:'Pepper stem weevil',s:'Lophobaris piperis',a:'Marshall, 1916',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'penggerek',
  kom:['Lada'],peran:'Hama',
  r:'Larva menggerek cabang dan batang lada sehingga cabang layu dan patah. Hama utama lada di Bangka Belitung dan Lampung.',
  c:{
  pan:['Amati cabang layu dan kumbang di pucuk.'],
  kul:['Potong dan musnahkan cabang terserang; jaga kebersihan kebun dan pemupukan.'],
  hay:['Cendawan Beauveria bassiana.'],
  kim:['Insektisida terdaftar pada saat kumbang aktif bila serangan tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Lophobaris piperis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'dasynus-piperis',n:'Kepik pengisap buah lada',en:'Pepper bug',s:'Dasynus piperis',a:'China, 1934',o:'Hemiptera',f:'Coreidae',g:'SERANGGA',t:'pengisap',
  kom:['Lada'],peran:'Hama',
  r:'Kepik mengisap buah lada muda sehingga buah hampa, menghitam, dan gugur.',
  c:{
  pan:['Amati kepik pada malai buah pagi hari.'],
  fis:['Kumpulkan kepik dan kelompok telur.'],
  hay:['Parasitoid telur Anastatus dan cendawan entomopatogen; semut rangrang.'],
  kim:['Insektisida terdaftar pada fase buah muda bila populasi tinggi.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Dasynus piperis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'diconocoris-hewetti',n:'Kepik renda lada',en:'Pepper flower lacebug',s:'Diconocoris hewetti',a:'(Distant, 1908)',o:'Hemiptera',f:'Tingidae',g:'SERANGGA',t:'pengisap',
  kom:['Lada'],peran:'Hama',
  r:'Kepik bersayap seperti renda yang mengisap bunga lada sehingga malai rontok dan tidak berbuah.',
  c:{
  pan:['Amati malai bunga.'],
  fis:['Petik dan musnahkan malai bergejala.'],
  hay:['Cendawan entomopatogen dan predator.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Diconocoris hewetti. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hexamitodera-semivelutina',n:'Penggerek batang cengkeh',en:'Clove stem borer',s:'Hexamitodera semivelutina',a:'Heller, 1926',o:'Coleoptera',f:'Cerambycidae',g:'SERANGGA',t:'penggerek',
  kom:['Cengkeh'],peran:'Hama',
  r:'Larva kumbang sungut panjang menggerek cabang dan batang cengkeh sehingga cabang mati dan pohon bisa mati, terutama di Maluku dan Sulawesi.',
  c:{
  pan:['Amati serbuk gerek dan cabang mati.'],
  fis:['Tusuk larva dengan kawat melalui lubang gerekan; potong cabang terserang.'],
  kim:['Masukkan insektisida terdaftar ke lubang gerekan lalu tutup.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Hexamitodera semivelutina. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'pectinophora-gossypiella',n:'Penggerek buah kapas merah jambu',en:'Pink bollworm',s:'Pectinophora gossypiella',a:'(Saunders, 1844)',o:'Lepidoptera',f:'Gelechiidae',g:'SERANGGA',t:'penggerek',
  kom:['Kapas'],peran:'Hama',
  r:'Larva merah jambu menggerek bunga dan buah kapas sehingga serat rusak dan biji berlubang.',
  c:{
  pan:['Perangkap feromon gossyplure untuk memantau ngengat.'],
  kul:['Akhiri musim tanam serempak, musnahkan sisa tanaman, dan beri masa bebas kapas.'],
  hay:['Parasitoid dan predator umum.'],
  sem:['Gangguan kawin dengan feromon gossyplure.'],
  kim:['Insektisida terdaftar bila melewati ambang; kapas Bt sesuai izin.']},
  p:['Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Pectinophora gossypiella. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'amrasca-biguttula',n:'Wereng kapas',en:'Cotton leafhopper',s:'Amrasca biguttula',a:'(Ishida, 1913)',o:'Hemiptera',f:'Cicadellidae',g:'SERANGGA',t:'pengisap',
  kom:['Kapas','Terung','Okra','Kacang-kacangan'],peran:'Hama',
  r:'Wereng hijau kecil yang mengisap daun sehingga tepinya menguning lalu kemerahan dan mengering (hopperburn).',
  c:{
  pan:['Hitung nimfa di bawah daun.'],
  var:['Gunakan varietas kapas berdaun berbulu yang lebih tahan.'],
  hay:['Predator laba-laba, kepik, dan kumbang koksi.'],
  kim:['Insektisida terdaftar dengan pergiliran golongan bila melewati ambang.']},
  p:['Hill, D.S. (2008). Pests of Crops in Warmer Climates and Their Control. Springer, Dordrecht.','CABI Compendium: lembar data Amrasca biguttula. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hypsipyla-robusta',n:'Penggerek pucuk mahoni',en:'Mahogany shoot borer',s:'Hypsipyla robusta',a:'(Moore, 1886)',o:'Lepidoptera',f:'Pyralidae',g:'SERANGGA',t:'penggerek',
  kom:['Mahoni','Suren','Meranti merah'],peran:'Hama hutan tanaman',
  r:'Larva menggerek pucuk utama mahoni dan suren sehingga batang bercabang dan kualitas kayu turun. Hama paling membatasi penanaman Meliaceae di Asia.',
  c:{
  pan:['Periksa pucuk yang layu dan berlubang dengan kotoran bercampur benang.'],
  kul:['Tanam campuran atau di bawah naungan sebagian, karena serangan lebih ringan pada tegakan campuran.'],
  fis:['Potong pucuk terserang dan pelihara satu tunas pengganti agar batang tetap lurus.'],
  hay:['Semut rangrang dan parasitoid larva.']},
  p:['Floyd, R.B. & Hauxwell, C. (eds.) (2001). Hypsipyla Shoot Borers in Meliaceae. ACIAR Proceedings No. 97. Australian Centre for International Agricultural Research, Canberra.','Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','CABI Compendium: lembar data Hypsipyla robusta. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'hyblaea-puera',n:'Ulat jati',en:'Teak defoliator',s:'Hyblaea puera',a:'(Cramer, 1777)',o:'Lepidoptera',f:'Hyblaeidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Jati'],peran:'Hama hutan tanaman',
  r:'Ulat yang menggunduli daun jati pada awal musim hujan. Ledakan berulang menurunkan pertumbuhan riap kayu.',
  c:{
  pan:['Pantau awal musim hujan saat daun muda keluar.'],
  hay:['Bacillus thuringiensis dan virus HpNPV pada larva muda; burung, laba-laba, dan parasitoid.'],
  kim:['Insektisida terdaftar hanya pada persemaian atau tanaman muda bila diperlukan.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Hyblaea puera. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'eutectona-machaeralis',n:'Ulat kerangka daun jati',en:'Teak skeletonizer',s:'Eutectona machaeralis',a:'(Walker, 1859)',o:'Lepidoptera',f:'Crambidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Jati'],peran:'Hama hutan tanaman',
  r:'Larva memakan daging daun jati sehingga tinggal tulang daun seperti jaring, biasanya setelah serangan ulat jati.',
  c:{
  pan:['Pantau daun tua pada akhir musim hujan.'],
  hay:['Parasitoid dan predator alami.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Eutectona machaeralis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'neotermes-tectonae',n:'Rayap inger-inger',en:'Teak termite',s:'Neotermes tectonae',a:'(Dammerman, 1918)',o:'Blattodea',f:'Kalotermitidae',g:'SERANGGA',t:'pemakan kayu',
  kom:['Jati'],peran:'Hama hutan tanaman',
  r:'Rayap kayu basah yang bersarang di batang jati hidup sehingga batang menggelembung dan kayunya berongga. Khas di hutan jati Jawa.',
  c:{
  pan:['Amati gelembung pada batang dan cabang.'],
  kul:['Tebang dan musnahkan pohon atau cabang terserang sebelum laron keluar; pangkas cabang dengan rapi agar tidak ada sisa cabang mati sebagai jalan masuk.']},
  p:['Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.']},

 {id:'eurema-blanda',n:'Ulat kupu kuning sengon',en:'Three-spot grass yellow',s:'Eurema blanda',a:'(Boisduval, 1836)',o:'Lepidoptera',f:'Pieridae',g:'SERANGGA',t:'pemakan daun',
  kom:['Sengon'],peran:'Hama hutan tanaman',
  r:'Larva hijau memakan daun sengon dan bisa menggunduli tanaman muda di persemaian dan hutan rakyat.',
  c:{
  pan:['Periksa pucuk dan daun muda di persemaian.'],
  fis:['Kumpulkan larva dan kepompong pada tanaman muda.'],
  hay:['Parasitoid dan Bacillus thuringiensis.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','CABI Compendium: lembar data Eurema blanda. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'pteroma-plagiophleps',n:'Ulat kantong sengon',en:'Bagworm',s:'Pteroma plagiophleps',a:'Hampson, 1893',o:'Lepidoptera',f:'Psychidae',g:'SERANGGA',t:'pemakan daun',
  kom:['Sengon','Akasia'],peran:'Hama hutan tanaman',
  r:'Ulat kantong kecil yang memakan daun dan kulit ranting sengon sehingga tanaman meranggas dan ranting mati.',
  c:{
  pan:['Hitung kantong hidup per ranting contoh.'],
  fis:['Pangkas ranting yang dipenuhi kantong pada tanaman muda.'],
  hay:['Parasitoid dan Bacillus thuringiensis.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','CABI Compendium: lembar data Pteroma plagiophleps. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'leptocybe-invasa',n:'Tawon puru eukaliptus',en:'Blue gum chalcid',s:'Leptocybe invasa',a:'Fisher & LaSalle, 2004',o:'Hymenoptera',f:'Eulophidae',g:'SERANGGA',t:'pembentuk puru',
  kom:['Eukaliptus'],peran:'Hama hutan tanaman',
  r:'Tawon kecil invasif yang bertelur di tangkai dan tulang daun eukaliptus muda sehingga muncul puru dan pertumbuhan terhambat. Sudah dilaporkan di Indonesia.',
  c:{
  reg:['Awasi bibit dan bahan tanaman eukaliptus antarwilayah.'],
  pan:['Periksa puru pada daun dan pucuk di persemaian.'],
  var:['Gunakan klon eukaliptus yang tahan.'],
  hay:['Parasitoid Quadrastichus mendeli dan Selitrichodes kryceri yang digunakan dalam pengendalian hayati klasik di beberapa negara.']},
  p:['Mendel, Z., Protasov, A., Fisher, N. & La Salle, J. (2004). Taxonomy and biology of Leptocybe invasa gen. & sp. n. (Hymenoptera: Eulophidae), an invasive gall inducer on Eucalyptus. Australian Journal of Entomology 43: 101–113.','CABI Compendium: lembar data Leptocybe invasa. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'xyleutes-ceramica',n:'Penggerek batang jati',en:'Beehole borer',s:'Xyleutes ceramica',a:'(Walker, 1865)',o:'Lepidoptera',f:'Cossidae',g:'SERANGGA',t:'penggerek',
  kom:['Jati','Sengon'],peran:'Hama hutan tanaman',
  r:'Larva menggerek lorong besar di batang jati dan sengon sehingga kayu cacat dan batang mudah patah.',
  c:{
  pan:['Amati serbuk gerek dan lubang di batang.'],
  fis:['Tusuk larva melalui lubang gerekan; tebang pohon yang rusak berat.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','Kalshoven, L.G.E. (1981). Pests of Crops in Indonesia. Direvisi dan diterjemahkan oleh P.A. van der Laan. PT Ichtiar Baru–Van Hoeve, Jakarta.','CABI Compendium: lembar data Xyleutes ceramica. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'heteropsylla-cubana',n:'Kutu loncat lamtoro',en:'Leucaena psyllid',s:'Heteropsylla cubana',a:'Crawford, 1914',o:'Hemiptera',f:'Psyllidae',g:'SERANGGA',t:'pengisap',
  kom:['Lamtoro'],peran:'Hama',
  r:'Kutu loncat asal Amerika yang pada 1986 menyebar cepat di Indonesia dan mematikan pucuk lamtoro, sumber pakan ternak dan kayu bakar.',
  c:{
  pan:['Periksa pucuk muda.'],
  var:['Gunakan lamtoro hibrida atau jenis Leucaena yang tahan.'],
  hay:['Kumbang koksi Curinus coeruleus yang didatangkan untuk pengendalian hayati.']},
  p:['Nair, K.S.S. (ed.) (2007). Tropical Forest Insect Pests: Ecology, Impact, and Management. Cambridge University Press, Cambridge.','CABI Compendium: lembar data Heteropsylla cubana. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'sitophilus-zeamais',n:'Kumbang bubuk jagung',en:'Maize weevil',s:'Sitophilus zeamais',a:'Motschulsky, 1855',o:'Coleoptera',f:'Curculionidae',g:'SERANGGA',t:'hama gudang',
  kom:['Jagung','Beras','Gabah'],peran:'Hama gudang',
  r:'Hama gudang utama jagung pipilan dan beras di Indonesia. Larva berkembang di dalam butir sehingga butir berlubang dan tepungnya menurun mutunya.',
  c:{
  pan:['Ambil contoh butir dan hitung butir berlubang; perangkap sondek di tumpukan.'],
  kul:['Keringkan biji sampai kadar air sekitar 12 persen sebelum disimpan dan bersihkan gudang dari sisa lama.'],
  fis:['Simpan dalam wadah kedap udara (hermetik) atau kantong berlapis.'],
  var:['Gunakan varietas jagung berkelobot rapat dan biji keras.'],
  kim:['Fumigasi oleh petugas bersertifikat bila populasi tinggi.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Sitophilus zeamais. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'tribolium-castaneum',n:'Kumbang tepung merah',en:'Red flour beetle',s:'Tribolium castaneum',a:'(Herbst, 1797)',o:'Coleoptera',f:'Tenebrionidae',g:'SERANGGA',t:'hama gudang',
  kom:['Tepung','Beras','Bungkil','Pakan'],peran:'Hama gudang',
  r:'Hama sekunder pada tepung dan butir yang sudah rusak. Mengeluarkan senyawa berbau yang merusak mutu tepung.',
  c:{
  pan:['Perangkap feromon agregasi dan ayakan contoh.'],
  kul:['Bersihkan sisa tepung di mesin dan gudang; rotasi stok.'],
  fis:['Pemanasan ruang atau pendinginan.'],
  kim:['Fumigasi oleh petugas bersertifikat; kumbang ini dikenal resisten fosfin di banyak tempat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Tribolium castaneum. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'rhyzopertha-dominica',n:'Kumbang bubuk gabah',en:'Lesser grain borer',s:'Rhyzopertha dominica',a:'(Fabricius, 1792)',o:'Coleoptera',f:'Bostrichidae',g:'SERANGGA',t:'hama gudang',
  kom:['Gabah','Beras','Jagung'],peran:'Hama gudang',
  r:'Kumbang kecil yang menggerek gabah dan butir lain sehingga tinggal tepung. Hama primer penting pada gabah simpan.',
  c:{
  pan:['Ambil contoh butir dan perangkap feromon.'],
  kul:['Keringkan dan bersihkan gabah; jaga kebersihan gudang.'],
  fis:['Penyimpanan hermetik.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Rhyzopertha dominica. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'corcyra-cephalonica',n:'Ngengat beras',en:'Rice moth',s:'Corcyra cephalonica',a:'(Stainton, 1866)',o:'Lepidoptera',f:'Pyralidae',g:'SERANGGA',t:'hama gudang',
  kom:['Beras','Jagung','Kacang tanah','Kakao'],peran:'Hama gudang',
  r:'Larva membuat benang yang merekatkan butir menjadi gumpalan dan mengotori beras serta bahan lain.',
  c:{
  pan:['Amati gumpalan berbenang di permukaan tumpukan.'],
  kul:['Bersihkan gudang dan rotasi stok.'],
  fis:['Penyimpanan hermetik dan ayak bahan.'],
  hay:['Parasitoid Habrobracon hebetor.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Corcyra cephalonica. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'lasioderma-serricorne',n:'Kumbang rokok',en:'Cigarette beetle',s:'Lasioderma serricorne',a:'(Fabricius, 1792)',o:'Coleoptera',f:'Ptinidae',g:'SERANGGA',t:'hama gudang',
  kom:['Tembakau','Rempah','Kakao','Jamu'],peran:'Hama gudang',
  r:'Kumbang kecil yang merusak tembakau kering, rokok, rempah, dan simplisia jamu. Masalah utama di gudang tembakau.',
  c:{
  pan:['Perangkap feromon serricornin.'],
  kul:['Bersihkan gudang dan rotasi stok.'],
  fis:['Pendinginan atau pembekuan bahan bernilai tinggi.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Lasioderma serricorne. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'araecerus-fasciculatus',n:'Kumbang biji kopi',en:'Coffee bean weevil',s:'Araecerus fasciculatus',a:'(De Geer, 1775)',o:'Coleoptera',f:'Anthribidae',g:'SERANGGA',t:'hama gudang',
  kom:['Kakao','Kopi','Pala','Ubi kayu kering'],peran:'Hama gudang',
  r:'Kumbang yang merusak biji kakao, kopi, pala, dan gaplek di gudang, terutama bila kadar air tinggi. Penting untuk mutu ekspor.',
  c:{
  pan:['Periksa biji berlubang.'],
  kul:['Keringkan biji sesuai standar mutu sebelum disimpan dan bersihkan gudang.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','CABI Compendium: lembar data Araecerus fasciculatus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'cryptolestes-ferrugineus',n:'Kumbang pipih karat',en:'Rusty grain beetle',s:'Cryptolestes ferrugineus',a:'(Stephens, 1831)',o:'Coleoptera',f:'Laemophloeidae',g:'SERANGGA',t:'hama gudang',
  kom:['Gabah','Jagung','Tepung'],peran:'Hama gudang',
  r:'Kumbang sangat kecil dan pipih yang memakan lembaga butir rusak. Sering ditemukan bersama hama primer.',
  c:{
  pan:['Perangkap dan ayakan contoh.'],
  kul:['Keringkan dan bersihkan bahan.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Cryptolestes ferrugineus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'callosobruchus-maculatus',n:'Kumbang kacang hijau',en:'Cowpea weevil',s:'Callosobruchus maculatus',a:'(Fabricius, 1775)',o:'Coleoptera',f:'Chrysomelidae',g:'SERANGGA',t:'hama gudang',
  kom:['Kacang hijau','Kacang tunggak','Kedelai'],peran:'Hama gudang',
  r:'Larva berkembang di dalam biji kacang-kacangan; biji berlubang bulat dan daya tumbuhnya hilang.',
  c:{
  pan:['Hitung biji berlubang dan telur putih di kulit biji.'],
  kul:['Keringkan biji dan simpan terpisah dari stok lama.'],
  fis:['Penyimpanan hermetik; campur biji dengan abu atau minyak nabati untuk benih skala kecil.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Callosobruchus maculatus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'oryzaephilus-surinamensis',n:'Kumbang gerigi',en:'Sawtoothed grain beetle',s:'Oryzaephilus surinamensis',a:'(Linnaeus, 1758)',o:'Coleoptera',f:'Silvanidae',g:'SERANGGA',t:'hama gudang',
  kom:['Beras','Kopra','Gula','Tepung'],peran:'Hama gudang',
  r:'Kumbang pipih bergerigi di sisi dada yang memakan butir rusak, kopra, dan makanan olahan.',
  c:{
  pan:['Perangkap dan ayakan contoh.'],
  kul:['Bersihkan gudang dan wadah; rotasi stok.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Oryzaephilus surinamensis. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'ephestia-cautella',n:'Ngengat kakao',en:'Almond moth',s:'Ephestia cautella',a:'(Walker, 1863)',o:'Lepidoptera',f:'Pyralidae',g:'SERANGGA',t:'hama gudang',
  kom:['Kakao','Kacang tanah','Tepung','Buah kering'],peran:'Hama gudang',
  r:'Larva merusak biji kakao, kacang, dan tepung serta meninggalkan benang dan kotoran yang menurunkan mutu.',
  c:{
  pan:['Perangkap feromon.'],
  kul:['Bersihkan gudang dan rotasi stok.'],
  sem:['Gangguan kawin dengan feromon di gudang besar.'],
  kim:['Fumigasi oleh petugas bersertifikat.']},
  p:['Rees, D. (2004). Insects of Stored Products. CSIRO Publishing, Collingwood.','Hagstrum, D.W., Phillips, T.W. & Cuperus, G. (eds.) (2012). Stored Product Protection. Kansas State University, Manhattan.','CABI Compendium: lembar data Ephestia cautella. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'aedes-albopictus',n:'Nyamuk kebun',en:'Asian tiger mosquito',s:'Aedes albopictus',a:'(Skuse, 1894)',o:'Diptera',f:'Culicidae',g:'SERANGGA',t:'vektor',
  kom:['Kesehatan masyarakat'],peran:'Vektor demam berdarah dan chikungunya',
  r:'Vektor kedua demam berdarah setelah Aedes aegypti. Berkembang biak di wadah air di kebun, pelepah, dan potongan bambu.',
  c:{
  pan:['Survei jentik dan ovitrap.'],
  kul:['3M Plus: menguras, menutup, dan mendaur ulang wadah air, termasuk wadah di kebun dan potongan bambu.'],
  hay:['Ikan pemakan jentik dan Bacillus thuringiensis israelensis di wadah air.'],
  kim:['Larvasida terdaftar dan pengasapan saat ada kasus, sesuai petunjuk dinas kesehatan.']},
  p:['WHO (2009). Dengue: Guidelines for Diagnosis, Treatment, Prevention and Control. World Health Organization, Jenewa.','WHO (2012). Handbook for Integrated Vector Management. World Health Organization, Jenewa.','CABI Compendium: lembar data Aedes albopictus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'anopheles-sundaicus',n:'Nyamuk malaria pantai',en:'Sundaic malaria mosquito',s:'Anopheles sundaicus',a:'(Rodenwaldt, 1925)',o:'Diptera',f:'Culicidae',g:'SERANGGA',t:'vektor',
  kom:['Kesehatan masyarakat'],peran:'Vektor malaria',
  r:'Vektor malaria utama di pesisir Indonesia. Jentiknya hidup di air payau seperti lagun, tambak terbengkalai, dan genangan berlumut.',
  c:{
  pan:['Survei jentik di genangan payau dan penangkapan nyamuk.'],
  kul:['Perbaiki tambak terbengkalai, bersihkan lumut, dan buka aliran lagun ke laut.'],
  fis:['Kelambu berinsektisida tahan lama.'],
  hay:['Ikan pemakan jentik.'],
  kim:['Penyemprotan dinding rumah oleh petugas kesehatan.']},
  p:['WHO (2012). Handbook for Integrated Vector Management. World Health Organization, Jenewa.','Sinka, M.E., Bangs, M.J., Manguin, S. dkk. (2011). The dominant Anopheles vectors of human malaria in the Asia-Pacific region: occurrence data, distribution maps and bionomic précis. Parasites & Vectors 4: 89.']},

 {id:'culex-quinquefasciatus',n:'Nyamuk rumah',en:'Southern house mosquito',s:'Culex quinquefasciatus',a:'Say, 1823',o:'Diptera',f:'Culicidae',g:'SERANGGA',t:'vektor',
  kom:['Kesehatan masyarakat','Permukiman'],peran:'Vektor filariasis',
  r:'Nyamuk malam yang berkembang biak di air kotor seperti selokan dan septic tank. Vektor filariasis (kaki gajah) di perkotaan.',
  c:{
  pan:['Survei jentik di saluran air kotor.'],
  kul:['Perbaiki saluran agar air mengalir dan tutup septic tank.'],
  fis:['Kelambu dan kasa jendela.'],
  hay:['Bacillus sphaericus dan ikan pemakan jentik.'],
  kim:['Larvasida terdaftar di saluran.']},
  p:['WHO (2012). Handbook for Integrated Vector Management. World Health Organization, Jenewa.','Mullen, G.R. & Durden, L.A. (eds.) (2019). Medical and Veterinary Entomology, 3rd ed. Academic Press, London.','CABI Compendium: lembar data Culex quinquefasciatus. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'musca-domestica',n:'Lalat rumah',en:'House fly',s:'Musca domestica',a:'Linnaeus, 1758',o:'Diptera',f:'Muscidae',g:'SERANGGA',t:'permukiman',
  kom:['Permukiman','Peternakan','Pasar'],peran:'Hama permukiman dan pembawa patogen',
  r:'Lalat yang berkembang biak di sampah organik dan kotoran ternak dan membawa bakteri penyebab diare ke makanan.',
  c:{
  pan:['Hitung lalat dengan blok grill atau kartu lengket.'],
  kul:['Kelola sampah dan kotoran ternak: angkut rutin, tutup, dan kompos.'],
  fis:['Kasa, tudung saji, dan perangkap lengket atau perangkap umpan.'],
  hay:['Parasitoid pupa Spalangia dan Muscidifurax di peternakan.'],
  kim:['Umpan dan insektisida terdaftar secara terbatas karena lalat cepat resisten.']},
  p:['Mullen, G.R. & Durden, L.A. (eds.) (2019). Medical and Veterinary Entomology, 3rd ed. Academic Press, London.','WHO (2012). Handbook for Integrated Vector Management. World Health Organization, Jenewa.','CABI Compendium: lembar data Musca domestica. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'blattella-germanica',n:'Kecoa jerman',en:'German cockroach',s:'Blattella germanica',a:'(Linnaeus, 1767)',o:'Blattodea',f:'Ectobiidae',g:'SERANGGA',t:'permukiman',
  kom:['Permukiman','Dapur','Restoran','Rumah sakit'],peran:'Hama permukiman dan pembawa patogen',
  r:'Kecoa kecil cokelat muda yang hidup di dapur dan ruang hangat. Pembawa patogen dan alergen, serta cepat resisten insektisida.',
  c:{
  pan:['Perangkap lengket di dapur untuk memantau.'],
  kul:['Sanitasi: simpan makanan tertutup, bersihkan sisa makanan, dan tutup celah.'],
  kim:['Umpan gel insektisida dengan pergiliran golongan; hindari semprotan yang menyebarkan kecoa.']},
  p:['Rust, M.K., Owens, J.M. & Reierson, D.A. (eds.) (1995). Understanding and Controlling the German Cockroach. Oxford University Press, New York.','Mullen, G.R. & Durden, L.A. (eds.) (2019). Medical and Veterinary Entomology, 3rd ed. Academic Press, London.']},

 {id:'coptotermes-gestroi',n:'Rayap tanah asia',en:'Asian subterranean termite',s:'Coptotermes gestroi',a:'(Wasmann, 1896)',o:'Blattodea',f:'Rhinotermitidae',g:'SERANGGA',t:'pemakan kayu',
  kom:['Permukiman','Bangunan'],peran:'Hama permukiman',
  r:'Rayap tanah utama perusak bangunan di kota-kota Indonesia. Menyerang kusen, lantai kayu, buku, dan dokumen melalui liang tanah.',
  c:{
  pan:['Pantau liang kembara di dinding dan stasiun pemantau di sekitar bangunan.'],
  kul:['Jauhkan kayu dari tanah, perbaiki kebocoran, dan bersihkan sisa kayu di sekitar bangunan.'],
  fis:['Penghalang fisik seperti pasir berbutir tertentu atau lembaran baja tahan karat saat membangun.'],
  kim:['Sistem umpan rayap atau perlakuan tanah dengan termitisida terdaftar oleh pengendali hama bersertifikat.']},
  p:['Rust, M.K. & Su, N.-Y. (2012). Managing social insects of urban importance. Annual Review of Entomology 57: 355–375.','CABI Compendium: lembar data Coptotermes gestroi. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']},

 {id:'cimex-hemipterus',n:'Kutu busuk tropis',en:'Tropical bed bug',s:'Cimex hemipterus',a:'(Fabricius, 1803)',o:'Hemiptera',f:'Cimicidae',g:'SERANGGA',t:'permukiman',
  kom:['Permukiman','Hotel','Asrama'],peran:'Hama permukiman (pengisap darah)',
  r:'Kutu busuk yang mengisap darah manusia di malam hari dan bersembunyi di kasur, ranjang, dan celah dinding. Gigitannya gatal dan mengganggu tidur.',
  c:{
  pan:['Periksa jahitan kasur dan celah ranjang untuk kutu, telur, dan bercak hitam.'],
  fis:['Cuci sprei dengan air panas lalu keringkan dengan panas; sedot debu; bungkus kasur dengan sarung khusus.'],
  kim:['Perlakuan oleh pengendali hama bersertifikat; kutu busuk banyak yang resisten piretroid.']},
  p:['Doggett, S.L., Dwyer, D.E., Peñas, P.F. & Russell, R.C. (2012). Bed bugs: clinical relevance and control options. Clinical Microbiology Reviews 25(1): 164–192.','Mullen, G.R. & Durden, L.A. (eds.) (2019). Medical and Veterinary Entomology, 3rd ed. Academic Press, London.']},

 {id:'achatina-fulica',n:'Bekicot',en:'Giant African snail',s:'Achatina fulica',a:'Bowdich, 1822',o:'Stylommatophora',f:'Achatinidae',g:'SIPUT',t:'pemakan tanaman',
  kom:['Sayuran','Tanaman hias','Pepaya','Kakao muda'],peran:'Hama',
  r:'Siput darat besar invasif (nama ilmiah terbaru Lissachatina fulica) yang memakan tanaman muda di malam hari. Juga dapat membawa cacing Angiostrongylus cantonensis, jadi tangani dengan sarung tangan.',
  c:{
  pan:['Cari bekicot pada malam hari atau setelah hujan.'],
  kul:['Bersihkan tumpukan sampah, batu, dan gulma tempat bersembunyi.'],
  fis:['Pungut dan musnahkan bekicot serta telurnya dengan sarung tangan; penghalang abu atau kapur di sekitar bedengan.'],
  kim:['Umpan moluskisida terdaftar, dijauhkan dari anak dan hewan peliharaan.']},
  p:['Raut, S.K. & Barker, G.M. (2002). Achatina fulica Bowdich and other Achatinidae as pests in tropical agriculture. In: Barker, G.M. (ed.) Molluscs as Crop Pests. CABI Publishing, Wallingford, pp. 55–114.','CABI Compendium: lembar data Achatina fulica. CABI International, Wallingford. https://www.cabidigitallibrary.org/journal/cabicompendium']}
];
