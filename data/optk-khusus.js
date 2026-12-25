// Anjuran pengendalian khusus spesies untuk OPTK A2 yang tercatat di Jawa Barat
// (Kep. Kepala Barantin 571/2025). Kunci i = nomor OPTK. Kategori sama dengan data/hama.js.
// Setiap butir menyebut sumbernya; butir dari luar negeri ditandai. Disusun 25 Des 2026.
const RFT = 'Rodríguez, D. & Coy-Barrera, E. (2023). Overview of updated control tactics for western flower thrips. Insects 14(7): 649. https://doi.org/10.3390/insects14070649';
const EPPO_FT = 'EPPO (2026). EPPO Datasheet: Frankliniella occidentalis. EPPO Global Database. https://gd.eppo.int/taxon/FRANOC/datasheet';
const UCIPM = 'UC Statewide IPM Program. Potato aphid. UC IPM Pest Management Guidelines: Tomato (UC ANR Publication 3470). University of California. https://ipm.ucanr.edu/agriculture/tomato/potato-aphid/';
const MATS = 'Matsukura, K. & Matsumura, M. (2013). Ecology of the maize orange leafhopper, Cicadulina bipunctata (Melichar) (Hemiptera: Cicadellidae). JARQ 47(4): 365–369. https://www.jircas.go.jp/sites/default/files/publication/jarq/47-04-04_0.pdf';
const FERR = 'Ferragut, F., Navia, D. & Ochoa, R. (2013). New mite invasions in citrus in the early years of the 21st century. Experimental and Applied Acarology 59: 145–164. https://doi.org/10.1007/s10493-012-9635-9';
const TEBU = 'Novianto, R. dkk. (2025). Buku Saku Pengelolaan OPT Tanaman Tebu. Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-423-7. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/193/173/1516?inline=1';
module.exports = [
 {i:747, n:'Thrips bunga barat', c:{
  pan:['Pantau dengan kartu atau pita perekat kuning atau biru, dan periksa kerusakan serta serangga dewasa minimal seminggu sekali (Rodríguez & Coy-Barrera 2023).'],
  kul:['Pergiliran dan keragaman tanaman; bersihkan sisa tanaman, gulma, dan inang lain; atur waktu tanam; pakai irigasi tetes alih-alih penyiraman dari atas (Rodríguez & Coy-Barrera 2023).','Di rumah kaca, padukan semua tindakan dengan kebersihan rumah kaca (EPPO).'],
  fis:['Mulsa reflektif mengacaukan arah terbang thrips (Rodríguez & Coy-Barrera 2023).'],
  hay:['Kepik predator Orius; tungau predator Amblyseius swirskii dan Neoseiulus (Amblyseius) cucumeris; nematoda entomopatogen; butiran Beauveria bassiana di tanah untuk stadia yang hidup di tanah (Rodríguez & Coy-Barrera 2023; EPPO).'],
  kim:['Pengendalian kimia sulit karena thrips bersembunyi dan cepat resisten (EPPO); gilir bahan aktif dengan cara kerja berbeda, batasi neonikotinoid, dan spinosad relatif aman bagi musuh alami (Rodríguez & Coy-Barrera 2023). Pakai hanya insektisida yang terdaftar untuk komoditas tersebut.'],
  reg:['Perlakuan pada tanaman dalam pengiriman sulit tuntas; tindakan paling aman adalah memastikan tempat produksi bebas thrips ini melalui pemeriksaan (EPPO).']},
  p:[RFT, EPPO_FT]},
 {i:755, n:'Kutu daun kentang', c:{
  pan:['Contoh California (tomat): sejak berbunga sampai awal pembentukan buah, ambil daun di bawah bunga teratas dari 30 tanaman acak; perlakuan bila 50–60% daun atau lebih terserang (UC IPM). Ambang ini dari luar negeri dan belum diuji di Indonesia.','Catat pula kutu yang terparasit (mumi) dan predator; bila keduanya meningkat, hindari penyemprotan yang mengganggu musuh alami (UC IPM).'],
  hay:['Parasitoid kutu daun, kumbang koksi, larva Chrysopidae, dan larva Syrphidae (UC IPM).'],
  var:['Varietas tomat dengan gen Mi dilaporkan lebih toleran, tetapi ketahanannya kini melemah, terutama terhadap bentuk merah muda (UC IPM).'],
  kim:['Gilir golongan cara kerja dan jangan pakai golongan yang sama lebih dari dua kali semusim; jangan menyemprot tanaman berbunga yang dikunjungi lebah; sabun insektisida menekan kurang dari 50% populasi (UC IPM). Pakai hanya insektisida yang terdaftar di Indonesia.']},
  p:[UCIPM]},
 {i:736, n:'Wereng daun jagung oranye', c:{
  pan:['Pantau naik-turun populasi dan sebarannya secara cermat (Matsukura & Matsumura 2013).'],
  kul:['Tanam lebih awal: di Kyushu, Jepang, tanaman yang tumbuh cepat pada kepadatan wereng rendah lebih sedikit menunjukkan gejala, dan jagung di atas daun keenam tidak lagi terpengaruh (Matsukura & Matsumura 2013).'],
  var:['Varietas jagung tahan gejala wallaby ear jarang bergejala, meski masih bisa bergejala bila serangan berat pada fase bibit (Matsukura & Matsumura 2013).']},
  r:'Wereng ini menyuntikkan zat ke jaringan jagung sehingga tanaman kerdil dan tulang daun membengkak (gejala wallaby ear); gejala ini bukan akibat virus atau fitoplasma (Matsukura & Matsumura 2013).',
  p:[MATS]},
 {i:777, n:'Tungau merah oriental', c:{
  pan:['Gejala awal berupa perubahan warna daun dan buah; serangan berat menurunkan vigor dan memperkecil buah, terberat pada lemon dan kebun muda. Debu di daun memperparah serangan (Ferragut dkk. 2013).'],
  hay:['Tungau predator Neoseiulus barkeri, Euseius olivi, dan Typhlodromus athiasae dapat berkembang pada tungau ini, dan cendawan Hirsutella thompsonii juga menyerangnya; namun belum ada musuh alami yang terbukti menekan populasi di bawah ambang di lapangan (Ferragut dkk. 2013).'],
  kim:['Di luar negeri tungau ini terutama dikendalikan dengan akarisida; untuk serangan berat disebut minyak mineral, klofentezin, etoksazol, fenazaquin, fenbutatin oksida, fenpiroksimat, heksitiazoks, propargit, spirodiklofen, dan tebufenpirad; abamektin, fenpiroksimat, dan tebufenpirad merugikan tungau predator (Ferragut dkk. 2013). Pakai hanya akarisida yang terdaftar di Indonesia untuk jeruk.']},
  p:[FERR]},
 {i:746, n:'Boktor tebu', c:{
  fis:['Kumpulkan larva saat pengolahan tanah; pasang perangkap feromon atau lampu pada awal musim hujan; bongkar dan cacah atau bakar tunggul (Ditjenbun 2025, untuk Dorysthenes sp.).'],
  hay:['Butiran Metarhizium flavoviridae 74 kg/ha saat tanam, diaplikasikan sore hari; bioinsektisida berbahan eugenol dan azadirachtin (Ditjenbun 2025, untuk Dorysthenes sp.).'],
  kim:['Pedoman Ditjenbun (2025) menyebut klorantraniliprol dan lamda sihalotrin untuk boktor tebu (Dorysthenes sp.); pakai hanya produk yang terdaftar untuk tebu.']},
  p:[TEBU]}
];
