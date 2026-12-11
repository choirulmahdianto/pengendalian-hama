// Prinsip pengendalian umum per golongan OPT, dipakai untuk 854 OPTK yang belum punya profil khusus.
// Kategori sama dengan hama.js.
module.exports = {
 _kat:{
  A1:'OPTK A1 belum terdapat di Indonesia. Tujuan utamanya mencegah masuk dan menetap: pemeriksaan dan perlakuan karantina pada media pembawa, sertifikat kesehatan tumbuhan dari negara asal, dan tindakan penolakan atau pemusnahan bila ditemukan. Bila terdeteksi di dalam negeri, penanganannya berupa eradikasi segera dan pembatasan area.',
  A2:'OPTK A2 sudah terdapat di sebagian wilayah Indonesia. Tujuan utamanya mencegah penyebaran ke area lain: pengawasan lalu lintas media pembawa antararea, area bebas atau area dengan prevalensi rendah, serta pengendalian di area yang sudah terserang.'
 },
 _reg:'Dasar hukum: UU No. 21 Tahun 2019 tentang Karantina Hewan, Ikan, dan Tumbuhan; daftar OPTK menurut Keputusan Kepala Badan Karantina Indonesia No. 571 Tahun 2025. Standar internasional: ISPM 4 dan 10 (area bebas), ISPM 11 (analisis risiko OPT), ISPM 15 (kemasan kayu), ISPM 28 (perlakuan fitosanitasi), dan ISPM 9 (program eradikasi).',
 SERANGGA:{
  pan:['Survei dan perangkap pemantau di pintu masuk dan sentra produksi, misalnya perangkap feromon, metil eugenol, atau lampu sesuai jenisnya.'],
  kul:['Bahan tanam bersih, sanitasi sisa tanaman, pergiliran tanaman, dan tanam serempak.'],
  fis:['Perlakuan fisik pada media pembawa, misalnya uap panas, perlakuan dingin, iradiasi, atau perlakuan panas pada kemasan kayu (ISPM 15).'],
  hay:['Parasitoid, predator, dan entomopatogen (cendawan, bakteri, virus, nematoda); untuk hama invasif dapat dipertimbangkan pengendalian hayati klasik setelah kajian risiko.'],
  kim:['Fumigasi media pembawa oleh fumigator bersertifikat; insektisida di lapangan mengikuti registrasi dan pergiliran golongan IRAC.']
 },
 TUNGAU:{
  pan:['Pemeriksaan bagian bawah daun, tunas, dan umbi dengan lup atau metode cuci.'],
  kul:['Bahan tanam bersih, sanitasi gulma inang, dan irigasi atau kelembapan yang menekan tungau.'],
  hay:['Tungau predator Phytoseiidae (misalnya Phytoseiulus, Neoseiulus) dan kumbang Stethorus.'],
  kim:['Akarisida terdaftar dengan pergiliran golongan IRAC; tungau cepat resisten.']
 },
 KEONG:{
  reg:['Pemeriksaan tanah, media tanam, dan kemasan; keong dan siput sering terbawa pada tanaman hias, sayuran, dan kontainer.'],
  kul:['Sanitasi, pengeringan saluran, dan pengurangan tempat berlindung.'],
  fis:['Pungut dan musnahkan keong serta kelompok telurnya; penghalang fisik.'],
  hay:['Itik atau bebek di sawah setelah tanaman cukup kuat; predator alami.'],
  kim:['Moluskisida terdaftar sesuai label (misalnya umpan berbahan besi fosfat).']
 },
 SIPUT:{
  reg:['Pemeriksaan tanah, media tanam, dan kemasan; siput sering terbawa pada tanaman hias dan sayuran.'],
  kul:['Sanitasi dan pengurangan tempat berlindung yang lembap.'],
  fis:['Pungut dan musnahkan; perangkap umpan dan penghalang fisik.'],
  kim:['Moluskisida terdaftar sesuai label.']
 },
 NEMATODA:{
  reg:['Larangan atau pemeriksaan ketat tanah yang menempel pada media pembawa; uji laboratorium akar, umbi, dan benih.'],
  kul:['Bahan tanam bebas nematoda, pergiliran dengan tanaman bukan inang, tanaman antagonis (misalnya Tagetes), bahan organik, dan bera.'],
  fis:['Solarisasi tanah dan perlakuan air panas pada bibit, umbi, atau akar.'],
  hay:['Agens hayati seperti Pasteuria penetrans, Purpureocillium lilacinum, dan Pochonia chlamydosporia.'],
  var:['Varietas atau batang bawah tahan nematoda bila tersedia.'],
  kim:['Nematisida terdaftar sesuai label.']
 },
 'GULMA PARASITIK':{
  reg:['Pemeriksaan kemurnian benih dan biji-bijian; biji gulma parasitik sangat kecil dan mudah terbawa.'],
  kul:['Benih bersih, pergiliran dengan tanaman perangkap atau tanaman pemicu perkecambahan bunuh diri, dan pemupukan nitrogen.'],
  fis:['Cabut dan musnahkan sebelum berbiji.'],
  var:['Varietas tahan bila tersedia (misalnya untuk Striga).'],
  kim:['Herbisida terdaftar sesuai label dan golongan HRAC.']
 },
 'GULMA NON PARASITIK':{
  reg:['Pemeriksaan kemurnian benih, pakan, dan bahan tanam.'],
  kul:['Benih bersih, sanitasi alat dan mesin pertanian, tanaman penutup tanah, dan pergiliran tanaman.'],
  fis:['Penyiangan dan pencabutan sebelum berbiji.'],
  hay:['Agens hayati pengendali gulma untuk spesies invasif setelah kajian risiko.'],
  kim:['Herbisida terdaftar dengan pergiliran golongan HRAC.']
 },
 CENDAWAN:{
  reg:['Uji kesehatan benih dan bahan tanam di laboratorium karantina.'],
  kul:['Benih dan bibit sehat, pergiliran tanaman, sanitasi sisa tanaman sakit, drainase, dan jarak tanam yang memperbaiki sirkulasi udara.'],
  fis:['Perlakuan air panas pada benih atau bibit sesuai jenisnya; eradikasi tanaman sakit.'],
  hay:['Agens antagonis seperti Trichoderma spp. dan Bacillus spp.'],
  var:['Varietas tahan.'],
  kim:['Fungisida terdaftar dengan pergiliran golongan FRAC untuk mencegah resistensi.']
 },
 BAKTERI:{
  reg:['Uji kesehatan benih dan bahan tanam; bakteri dapat terbawa di dalam benih tanpa gejala.'],
  kul:['Benih dan bibit sehat, pergiliran tanaman, sanitasi, dan hindari pelukaan serta penyiraman dari atas.'],
  fis:['Eradikasi tanaman sakit dan sterilisasi alat potong.'],
  hay:['Agens antagonis seperti Pseudomonas fluorescens dan Bacillus spp.'],
  var:['Varietas tahan.'],
  kim:['Bakterisida berbahan tembaga sesuai label; antibiotik pertanian dibatasi di banyak negara.']
 },
 MOLLICUTE:{
  reg:['Bibit dan bahan perbanyakan dari sumber bersertifikat bebas penyakit.'],
  kul:['Eradikasi tanaman bergejala dan gulma inang.'],
  hay:['Kendalikan serangga vektornya, umumnya wereng daun dan kutu loncat.'],
  var:['Varietas tahan bila tersedia.']
 },
 VIRUS:{
  reg:['Benih dan bibit bersertifikat bebas virus; uji serologi atau molekuler di laboratorium karantina.'],
  kul:['Eradikasi tanaman sakit, sanitasi gulma inang, tanaman pembatas, dan waktu tanam yang menghindari puncak populasi vektor.'],
  fis:['Kelambu kasa di persemaian, mulsa plastik perak, dan sterilisasi alat untuk virus yang menular secara mekanis.'],
  var:['Varietas tahan virus.'],
  kim:['Tidak ada pestisida yang menyembuhkan tanaman terinfeksi virus; pengendalian kimia hanya ditujukan pada vektornya.']
 },
 VIROID:{
  reg:['Bahan perbanyakan bersertifikat bebas viroid; uji molekuler.'],
  kul:['Eradikasi tanaman terinfeksi.'],
  fis:['Sterilisasi alat potong karena viroid menular secara mekanis.']
 }
};
