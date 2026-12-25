// Data induk profil pengendalian hama utama (artikel label "Profil Hama" di informasiserangga.com).
// Kategori c: reg = regulasi & karantina, pan = pemantauan & ambang, kul = kultur teknis,
// fis = fisik & mekanis, hay = hayati, var = varietas tahan, sem = semiokimia & perangkap, kim = kimiawi.
// Setiap butir kimia mengikuti label dan registrasi pestisida di negara masing-masing.
const B = 'https://www.informasiserangga.com/2026/12/';
module.exports = [
{
 id:'nilaparvata-lugens', n:'Wereng batang cokelat', en:'Brown planthopper', s:'Nilaparvata lugens', a:'(Stål, 1854)', o:'Hemiptera', f:'Delphacidae', g:'SERANGGA', t:'pengisap', kom:['Padi'], peran:'Hama dan vektor virus',
 u:B+'wereng-batang-cokelat-nilaparvata.html',
 r:'Nimfa dan imago mengisap cairan pangkal batang padi hingga tanaman mengering seperti terbakar (hopperburn), serta menularkan virus kerdil rumput dan kerdil hampa. Populasi mudah meledak setelah penyemprotan yang membunuh musuh alami.',
 c:{
  pan:['Amati pangkal rumpun secara rutin dan hitung wereng serta musuh alaminya sebagai dasar keputusan; insektisida hanya bila populasi melewati ambang ekonomi.'],
  kul:['Jarak tanam tidak terlalu rapat, misalnya jajar legowo, agar iklim mikro pangkal rumpun tidak lembap.','Pemupukan nitrogen berimbang; nitrogen berlebih memicu perkembangan wereng.','Pengairan berselang dan tanam serempak dalam satu hamparan untuk memutus tumpang-tindih generasi.'],
  hay:['Kepik predator Cyrtorhinus lividipennis memangsa telur dan nimfa (pemangsaan dilaporkan 50–80%).','Laba-laba serigala Pardosa pseudoannulata dan kumbang predator di pangkal rumpun; lestarikan dengan menghindari penyemprotan berspektrum luas.','Cendawan entomopatogen Beauveria bassiana dan Metarhizium anisopliae.'],
  var:['Tanam varietas tahan wereng secara bergilir sesuai biotipe setempat; wereng mampu mematahkan ketahanan varietas bila satu varietas ditanam terus-menerus.'],
  kim:['Di Indonesia sudah dilaporkan resistensi terhadap BPMC, karbofuran, MIPC, dan imidakloprid.','Hindari bahan aktif yang memicu resurjensi, terutama piretroid sintetik dan sebagian organofosfat.','Bila perlu, pilih golongan yang lebih selektif terhadap musuh alami, misalnya IRAC 9B (pimetrozin) atau 16 (buprofezin), dan gilir antargolongan.']
 },
 p:['Iamba, K. & Dono, D. (2021). A review on brown planthopper (Nilaparvata lugens Stål), a major pest of rice in Asia and Pacific. Asian Journal of Research in Crop Science 6(4): 7–19. https://doi.org/10.9734/ajrcs/2021/v6i4301','Thorburn, C. (2015). The rise and demise of integrated pest management in rice in Indonesia. Insects 6(2): 381–408. https://doi.org/10.3390/insects6020381','Chaerani (2017). Virulensi wereng batang cokelat dan strategi pengelolaannya. Jurnal AgroBiogen 13(1): 53–66.','Heong, K.L., Cheng, J. & Escalada, M.M. (eds.) (2015). Rice Planthoppers: Ecology, Management, Socio Economics and Policy. Springer. https://doi.org/10.1007/978-94-017-9535-7']
},
{
 id:'spodoptera-frugiperda', n:'Ulat grayak jagung', en:'Fall armyworm', s:'Spodoptera frugiperda', a:'(J.E. Smith, 1797)', o:'Lepidoptera', f:'Noctuidae', g:'SERANGGA', t:'pemakan daun', kom:['Jagung','Padi','Sorgum','Tebu'], peran:'Hama invasif',
 u:B+'ulat-grayak-jagung-spodoptera.html',
 r:'Asli benua Amerika; tercatat pertama di Indonesia pada 2019 (Sumatra Barat) lalu menyebar ke banyak provinsi. Larva merusak daun muda dan titik tumbuh jagung; kerusakan tercatat 26,5–100%.',
 c:{
  reg:['Termasuk hama invasif lintas benua; FAO menjalankan Global Action for Fall Armyworm Control untuk pemantauan dan pengelolaan antarnegara.'],
  pan:['Periksa pucuk dan kelompok telur sejak tanaman muda; pasang perangkap feromon untuk memantau kedatangan ngengat.'],
  kul:['Tanam serempak dan atur waktu tanam untuk mengurangi tumpang-tindih generasi.','Tumpang sari dan sistem dorong-tarik (push-pull) dengan Desmodium dan rumput Brachiaria terbukti menekan serangan pada petani kecil di Afrika.'],
  fis:['Hancurkan kelompok telur dan larva yang ditemukan di pucuk.'],
  hay:['Parasitoid telur Telenomus remus dan Trichogramma spp.','Cendawan Metarhizium rileyi dan Beauveria bassiana, virus SfMNPV, serta Bacillus thuringiensis.','Lestarikan predator seperti semut, kepik Reduviidae, dan cocopet (Dermaptera).'],
  kim:['Uji kepekaan populasi lapangan di Indonesia menunjukkan emamektin benzoat (IRAC 6) dan klorantraniliprol (IRAC 28) masih efektif; gilir dengan golongan lain untuk mencegah resistensi.','Aplikasi diarahkan ke pucuk saat larva masih muda.']
 },
 p:['EPPO (2019). First report of Spodoptera frugiperda in Indonesia. EPPO Reporting Service 07/2019 art. 2019/139. https://gd.eppo.int/reporting/article-6569','Supartha, I.W. et al. (2021). Damage characteristics and distribution patterns of invasive pest Spodoptera frugiperda on maize crop in Bali, Indonesia. Biodiversitas 22: 3378–3387.','An update on the fall armyworm: severity of maize damage and susceptibility to emamectin benzoate and chlorantraniliprole (2024). Jurnal Perlindungan Tanaman Indonesia. https://doi.org/10.22146/jpti.95262','Midega, C.A.O. et al. (2018). A climate-adapted push-pull system effectively controls fall armyworm in maize in Africa. Crop Protection 105: 10–15. https://doi.org/10.1016/j.cropro.2017.11.003','FAO (2020). Global Action for Fall Armyworm Control. https://www.fao.org/fall-armyworm']
},
{
 id:'bemisia-tabaci', n:'Kutu kebul', en:'Silverleaf/tobacco whitefly', s:'Bemisia tabaci', a:'(Gennadius, 1889)', o:'Hemiptera', f:'Aleyrodidae', g:'SERANGGA', t:'pengisap', kom:['Cabai','Tomat','Kedelai','Ubi kayu','Kapas'], peran:'Hama dan vektor virus',
 u:B+'kutu-kebul-bemisia-tabaci-ciri-siklus.html',
 r:'Kompleks spesies kriptik yang mengisap cairan daun, menghasilkan embun madu, dan menularkan begomovirus seperti virus kuning keriting cabai. Sangat polifag dan cepat resisten.',
 c:{
  pan:['Pantau imago dengan perangkap kuning berperekat sejak persemaian.'],
  kul:['Cabut dan musnahkan tanaman bergejala virus serta gulma inang di sekitar lahan.','Tanaman pembatas seperti jagung di pinggir lahan dan pergiliran dengan tanaman bukan inang.'],
  fis:['Semai bibit di bawah kelambu kasa agar tidak tertular virus sejak awal.','Mulsa plastik perak mengurangi kedatangan kutu kebul.'],
  hay:['Parasitoid Encarsia formosa dan Eretmocerus spp.','Predator kumbang koksi dan kepik Miridae; cendawan Beauveria bassiana dan Cordyceps fumosorosea (Isaria).'],
  var:['Varietas tomat bergen ketahanan virus (misalnya Ty-1) menekan kerugian akibat penyakit yang ditularkan kutu kebul.'],
  kim:['Resisten terhadap banyak golongan; gilir antargolongan IRAC, misalnya pengatur tumbuh 7C (piriproksifen) dan 16 (buprofezin) untuk nimfa, serta 9B dan 23.','Hindari penggunaan neonikotinoid (4A) berulang karena resistensi luas.']
 },
 p:['Abubakar, M. et al. (2022). Whitefly (Bemisia tabaci) management (WFM) strategies for sustainable agriculture: a review. Agriculture 12(9): 1317. https://doi.org/10.3390/agriculture12091317','Horowitz, A.R. et al. (2020). Insecticide resistance and its management in Bemisia tabaci species. Journal of Pest Science. https://doi.org/10.1007/s10340-020-01210-0','Harnessing natural enemies for sustainable management of Bemisia tabaci (2025). Frontiers in Agronomy 7: 1684672. https://doi.org/10.3389/fagro.2025.1684672']
},
{
 id:'bactrocera-dorsalis', n:'Lalat buah oriental', en:'Oriental fruit fly', s:'Bactrocera dorsalis', a:'(Hendel, 1912)', o:'Diptera', f:'Tephritidae', g:'SERANGGA', t:'perusak buah', kom:['Mangga','Jambu','Belimbing','Pepaya','Jeruk','Cabai'], peran:'Hama dan organisme karantina',
 u:B+'lalat-buah-oriental-bactrocera-dorsalis.html',
 r:'Betina meletakkan telur di bawah kulit buah; larva memakan daging buah hingga busuk dan gugur. Salah satu hama karantina terpenting dunia bagi perdagangan buah.',
 c:{
  reg:['Organisme karantina di banyak negara pengimpor (EPPO A1); ekspor buah memerlukan area bebas lalat buah (ISPM 26) atau perlakuan pascapanen seperti perlakuan uap panas, air panas, dingin, atau iradiasi (ISPM 28).'],
  pan:['Pantau jantan dengan perangkap metil eugenol.'],
  kul:['Kumpulkan buah jatuh dan terserang, lalu musnahkan dengan dikubur dalam atau direndam.','Kendalikan berbasis kawasan bersama kebun dan pekarangan sekitar.'],
  fis:['Bungkus buah sejak masih muda.'],
  hay:['Parasitoid Braconidae, terutama Fopius arisanus (parasitoid telur) dan Diachasmimorpha longicaudata.','Teknik serangga mandul dalam program berbasis kawasan.'],
  sem:['Teknik pemusnahan jantan (male annihilation technique) dengan metil eugenol dicampur sedikit insektisida pada blok atau tali umpan.'],
  kim:['Semprotan umpan protein bercampur sedikit insektisida, misalnya spinosad (IRAC 5), hanya pada sebagian tajuk untuk menarik betina.']
 },
 p:['Clarke, A.R. et al. (2005). Invasive phytophagous pests arising through a recent tropical evolutionary radiation: the Bactrocera dorsalis complex of fruit flies. Annual Review of Entomology 50: 293–319.','Jaffar, S., Rizvi, S.A.H. & Lu, Y. (2023). Horticulturae 9(9): 1004. https://doi.org/10.3390/horticulturae9091004','Vargas, R.I., Piñero, J.C. & Leblanc, L. (2015). An overview of pest species of Bactrocera fruit flies and the integration of biological control into management. Insects 6(2): 297–318. https://doi.org/10.3390/insects6020297','IPPC. ISPM 26: Establishment of pest free areas for fruit flies (Tephritidae). https://www.ippc.int/en/core-activities/standards-setting/ispms/']
},
{
 id:'hypothenemus-hampei', n:'Penggerek buah kopi', en:'Coffee berry borer', s:'Hypothenemus hampei', a:'(Ferrari, 1867)', o:'Coleoptera', f:'Curculionidae (Scolytinae)', g:'SERANGGA', t:'penggerek', kom:['Kopi'], peran:'Hama',
 u:B+'penggerek-buah-kopi-hypothenemus-hampei.html',
 r:'Kumbang betina menggerek buah kopi dan berkembang biak di dalam biji, sehingga mutu dan bobot biji turun. Telah menyebar ke hampir semua negara penghasil kopi.',
 c:{
  kul:["Petik buah masak secara teratur (petik bubuk), pungut buah jatuh (lelesan), dan habiskan sisa buah di pohon setelah panen (rampasan).", "Kebun berpenaung yang beragam mendukung semut dan burung pemangsa.", "Pemupukan teratur agar pembungaan serempak sehingga siklus hama terputus; pangkas kopi dan pohon penaung untuk menurunkan kelembapan (Harni dkk. 2015).", "Petik buah terserang 15–30 hari sebelum panen raya; buah jatuh dikubur, dikomposkan, atau dibakar (Harni dkk. 2015)."],
  fis:["Keringkan buah hasil panen dengan baik agar hama di dalamnya mati sebelum disimpan.", "Sortasi: rendam buah hasil petik dalam air; buah yang mengapung dimusnahkan (Ditjenbun 2025)."],
  hay:["Cendawan Beauveria bassiana disemprotkan saat betina berpindah ke buah baru.", "Parasitoid Bethylidae Cephalonomia stephanoderis dan Prorops nasuta, serta parasitoid dewasa Phymastichus coffea.", "Pelepasan Cephalonomia stephanoderis di kebun Malang perlu diulang berkala; B. bassiana dapat diperbanyak, dan buah terserang dicampur cendawan semalam agar kumbang yang keluar membawa spora ke kebun (Harni dkk. 2015).", "Beauveria bassiana 2,5 kg media biakan per ha, 3 kali per musim panen, disemprot sore hari (Ditjenbun 2025)."],
  sem:["Perangkap berisi atraktan campuran etanol dan metanol untuk menangkap betina yang mencari buah baru.", "Perangkap dari botol air mineral bekas dengan kapas beralkohol, minimal 20 set per ha, dipasang saat buah berumur sekitar 3 bulan atau setelah panen raya, dan diperiksa setiap 2 minggu (Ditjenbun 2025; Harni dkk. 2015 menyarankan botol dicat merah)."],
  kim:["Insektisida jarang efektif karena hama berada di dalam buah; bila dipakai, waktunya disesuaikan dengan saat betina berpindah ke buah baru.", "Insektisida nabati (mimba, Tephrosia, akar tuba, tembakau, babadotan): rendam 50–100 g bahan dalam 1 l air selama 48 jam, encerkan 10 kali dengan sedikit deterjen, lalu semprotkan ke tandan buah (Harni dkk. 2015).", "Pedoman Ditjenbun (2025) menyebut deltametrin, betasiflutrin, dan bifentrin; pakai hanya produk yang masih terdaftar untuk komoditas tersebut, sesuai label."]
 },
 p:["Vega, F.E. et al. (2009). The coffee berry borer, Hypothenemus hampei: a short review, with recent findings and future research directions. Terrestrial Arthropod Reviews 2: 129–147. https://doi.org/10.1163/187498209X12525675906031", "Johnson, M.A. et al. (2020). Coffee berry borer, a global pest of coffee. Insects 11(12): 882. https://doi.org/10.3390/insects11120882", "Damon, A. (2000). A review of the biology and control of the coffee berry borer. Bulletin of Entomological Research 90: 453–465.", "Moreno-Ramirez, N. et al. (2024). Ecology and management of the coffee berry borer: the potential of biological control. BioControl. https://doi.org/10.1007/s10526-024-10253-6", "Harni, R., Samsudin, Amaria, W., Indriati, G., Soesanthy, F., Khaerati, Taufiq, E., Hasibuan, A.M. & Hapsari, A.D. (2015). Teknologi Pengendalian Hama dan Penyakit Tanaman Kopi. IAARD Press, Badan Litbang Pertanian. ISBN 978-602-344-133-4. https://repository.pertanian.go.id/bitstreams/1a41d808-3997-4671-b574-df32765da108/download", "Wibawanti, R., Bakoh, B., Indra Budi, H., Astuti, Y., Balqis, A., Martdiyanti, R. & Nuningtyas, E. (2025). Pengenalan dan Pengendalian OPT Tanaman Penyegar dan Tahunan (Kakao, Kopi, dan Jambu Mete): Buku Pedoman. Lizarmi, E. (ed.). Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-432-9. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/196/171/1512?inline=1"]
},
{
 id:'scirpophaga-incertulas', n:'Penggerek batang padi kuning', en:'Yellow stem borer', s:'Scirpophaga incertulas', a:'(Walker, 1863)', o:'Lepidoptera', f:'Crambidae', g:'SERANGGA', t:'penggerek', kom:['Padi'], peran:'Hama',
 u:B+'penggerek-batang-padi-kuning.html',
 r:'Monofag pada padi. Larva menggerek batang sehingga pucuk mati pada fase vegetatif (sundep) dan malai hampa memutih pada fase generatif (beluk).',
 c:{
  pan:['Hitung kelompok telur di persemaian dan pertanaman muda; perangkap lampu membantu memantau penerbangan ngengat.'],
  kul:['Tanam serempak dan atur waktu tanam.','Potong jerami serendah mungkin saat panen untuk membunuh larva dan pupa di tunggul.'],
  fis:['Kumpulkan kelompok telur di persemaian dan pertanaman muda.'],
  hay:['Parasitoid telur Trichogramma japonicum, Telenomus rowani, dan Tetrastichus schoenobii; lindungi dari penyemprotan yang tidak perlu.'],
  var:['Gunakan varietas yang lebih toleran; varietas agak tahan tetap rusak saat populasi tinggi.'],
  sem:['Gangguan kawin dengan feromon seks sintetis sudah diuji di Indonesia sebagai alternatif insektisida.'],
  kim:['Insektisida terdaftar hanya bila serangan melewati ambang, dengan pergiliran golongan IRAC.']
 },
 p:['Subedi, S. et al. (2024). Safeguarding rice crops in Nepal: strategies against the yellow stem borer. Discover Agriculture 2(1). https://doi.org/10.1007/s44279-024-00065-8','Horgan, F.G. (2023). The structure of rice stemborer assemblages: a review. Insects 14(12): 921. https://doi.org/10.3390/insects14120921','Iqbal, M. et al. (2023). Mating disruption technology for managing yellow stem borer of rice in Indonesia. AGRIS. https://agris.fao.org/search/en/records/675ad3f30ce2cede71d2853f']
},
{
 id:'leptocorisa-oratorius', n:'Walang sangit', en:'Rice bug', s:'Leptocorisa oratorius', a:'(Fabricius, 1794)', o:'Hemiptera', f:'Alydidae', g:'SERANGGA', t:'pengisap', kom:['Padi'], peran:'Hama',
 u:B+'walang-sangit-leptocorisa-oratorius.html',
 r:'Nimfa dan imago mengisap bulir padi pada fase masak susu sehingga gabah hampa atau berbintik. Juga berkembang pada rumput Echinochloa.',
 c:{
  pan:['Waspadai fase berbunga sampai masak susu, saat bulir paling rentan.'],
  kul:['Bersihkan rumput inang di pematang dan sekitar sawah.','Tanam serempak agar fase masak susu tidak bergiliran dalam satu hamparan.'],
  fis:['Musnahkan walang sangit yang terkumpul pada umpan.'],
  hay:['Lestarikan laba-laba dan predator lain; cendawan Beauveria bassiana dan Metarhizium spp.'],
  sem:['Umpan bangkai busuk (kepiting, udang, atau keong mas); kunjungan tertinggi sekitar pukul 17.00.'],
  kim:['Insektisida hanya pada fase rentan bila populasi melewati ambang, dengan pergiliran golongan IRAC.']
 },
 p:['Solikhin & Martono, E. Daily periodicity of rice bug occurrence on decomposing crabs. Jurnal Perlindungan Tanaman Indonesia. https://doi.org/10.22146/jpti.12957','Barrion, A.T. & Litsinger, J.A. (1981). Clarifying the Leptocorisa acuta and L. oratorius species. International Rice Research Newsletter 6(1): 20–21.','Guimba, J.M. (2006). Reproductive biology and population dynamics of rice bugs and evaluation of indigenous baits. UPLB.']
},
{
 id:'plutella-xylostella', n:'Ngengat punggung berlian', en:'Diamondback moth', s:'Plutella xylostella', a:'(Linnaeus, 1758)', o:'Lepidoptera', f:'Plutellidae', g:'SERANGGA', t:'pemakan daun', kom:['Kubis','Sawi','Brokoli','Kembang kol'], peran:'Hama',
 u:B+'ngengat-punggung-berlian-ulat-daun.html',
 r:'Hama kubis-kubisan paling merusak di dunia dan paling cepat resisten terhadap insektisida, termasuk Bt dan diamida.',
 c:{
  kul:['Pergiliran dengan tanaman bukan kubis-kubisan dan sanitasi sisa panen.','Tanaman perangkap sawi India (Brassica juncea) di pinggir atau sela pertanaman.','Penyiraman sprinkler mengganggu peletakan telur dan menghanyutkan larva muda.','Gunakan bibit sehat bebas telur dan larva sejak persemaian.'],
  hay:['Parasitoid Diadegma semiclausum (efektif di dataran tinggi) dan Cotesia vestalis.','Bacillus thuringiensis yang digilir subspesies dan golongannya.'],
  sem:['Perangkap feromon seks untuk memantau ngengat jantan.'],
  kim:['Gunakan insektisida selektif yang aman bagi Diadegma; gilir per jendela waktu antara golongan IRAC 5 (spinosin), 6, 11A (Bt), 22A (indoksakarb), dan 28 (diamida).']
 },
 p:['Furlong, M.J., Wright, D.J. & Dosdall, L.M. (2013). Diamondback moth ecology and management. Annual Review of Entomology 58: 517–541. https://doi.org/10.1146/annurev-ento-120811-153605','Philips, C.R. et al. (2014). Natural history, ecology, and management of diamondback moth. Journal of Integrated Pest Management. https://doi.org/10.1603/IPM14012','Li, Z. et al. (2016). Biology, ecology, and management of the diamondback moth in China. Annual Review of Entomology 61: 277–296.']
},
{
 id:'spodoptera-litura', n:'Ulat grayak', en:'Tobacco cutworm', s:'Spodoptera litura', a:'(Fabricius, 1775)', o:'Lepidoptera', f:'Noctuidae', g:'SERANGGA', t:'pemakan daun', kom:['Kedelai','Cabai','Bawang','Sawi','Tembakau'], peran:'Hama',
 u:B+'ulat-grayak-spodoptera-litura-ciri.html',
 r:'Sangat polifag (sekitar 150 jenis inang). Larva makan berkelompok lalu menyebar, terutama malam hari, dan dapat menggunduli daun.',
 c:{
  kul:['Sanitasi gulma dan pengolahan tanah untuk membongkar pupa.'],
  fis:['Kumpulkan kelompok telur dan larva muda sebelum menyebar.'],
  hay:['Virus SlNPV, Bacillus thuringiensis, cendawan Metarhizium rileyi, dan nematoda entomopatogen Steinernema spp.'],
  sem:['Perangkap feromon seks untuk memantau dan menekan ngengat jantan.'],
  kim:['Resistensi luas terhadap organofosfat, piretroid, karbamat, dan beberapa golongan baru; semprot sore atau malam hari dengan pergiliran golongan IRAC.']
 },
 p:['Tong, H. et al. (2013). Field resistance of Spodoptera litura to organophosphates, pyrethroids, carbamates and four newer chemistry insecticides. Journal of Pest Science. https://doi.org/10.1007/s10340-013-0505-y','Ranga Rao, G.V. et al. (1993). World review of the natural enemies and diseases of Spodoptera litura. Insect Science and Its Application 14: 273–284. https://doi.org/10.1017/S1742758400014764','Insect pest Spodoptera litura and its resistance against the chemical insecticides: a review (2024). Plant Science Today 11(4): 192–203. https://doi.org/10.14719/pst.3078']
},
{
 id:'helicoverpa-armigera', n:'Ulat buah / penggerek tongkol', en:'Cotton bollworm', s:'Helicoverpa armigera', a:'(Hübner, 1808)', o:'Lepidoptera', f:'Noctuidae', g:'SERANGGA', t:'perusak buah', kom:['Tomat','Cabai','Jagung','Kedelai','Kapas','Tembakau'], peran:'Hama',
 u:B+'ulat-buah-penggerek-tongkol-helicoverpa.html',
 r:'Larva menggerek buah, polong, dan tongkol. Mobilitas ngengat tinggi, sangat polifag, dan mudah resisten (termasuk terhadap DDT dan piretroid).',
 c:{
  pan:['Amati telur dan larva muda di pucuk dan bunga; perangkap feromon dan perangkap lampu untuk memantau ngengat.'],
  fis:['Petik dan musnahkan buah atau tongkol yang terserang.'],
  hay:['Virus HaNPV, Bacillus thuringiensis, dan parasitoid telur Trichogramma spp. (misalnya T. chilonis).'],
  var:['Di beberapa negara digunakan kapas Bt transgenik; pengelolaannya memerlukan refugia untuk menunda resistensi.'],
  sem:['Tanaman perangkap seperti jagung atau bunga tagetes di sekitar tomat.'],
  kim:['Semprot saat larva masih muda, sebelum masuk buah, dengan insektisida selektif yang digilir antargolongan IRAC.']
 },
 p:['Fitt, G.P. (1989). The ecology of Heliothis species in relation to agroecosystems. Annual Review of Entomology 34: 17–52.','Zalucki, M.P. et al. (1986). Biology and ecology of Heliothis armigera and H. punctigera in Australia. Australian Journal of Zoology 34: 779–814.','Yadav, S.P.S. et al. (2022). A review on the biology, ecology, and management tactics of Helicoverpa armigera. Turkish Journal of Agriculture 10(12): 2467–2476.']
},
{
 id:'nephotettix-virescens', n:'Wereng hijau', en:'Green leafhopper', s:'Nephotettix virescens', a:'(Distant, 1908)', o:'Hemiptera', f:'Cicadellidae', g:'SERANGGA', t:'pengisap', kom:['Padi'], peran:'Vektor virus tungro',
 u:B+'wereng-hijau-nephotettix-virescens.html',
 r:'Kerugian utamanya bukan dari isapan, melainkan karena menularkan virus tungro; satu wereng infektif sudah cukup untuk menularkan.',
 c:{
  pan:['Di daerah endemis tungro, amati wereng dan gejala tungro sejak persemaian.'],
  kul:['Tanam serempak dan atur waktu tanam dalam satu hamparan.','Singkirkan singgang (ratun), bajak sisa tunggul, dan bersihkan gulma inang.','Pemupukan nitrogen berimbang.'],
  fis:['Cabut dan musnahkan tanaman bergejala tungro sebagai sumber virus.'],
  hay:['Konservasi predator dan parasitoid di sawah, termasuk kepik Cyrtorhinus lividipennis dan laba-laba.'],
  var:['Gunakan varietas tahan wereng hijau atau tahan tungro secara bergiliran.'],
  kim:['Insektisida hanya di daerah endemis tungro pada persemaian dan awal tanam, dengan rotasi golongan IRAC.']
 },
 p:['Way, M.J. & Heong, K.L. (1994). The role of biodiversity in the dynamics and management of insect pests of tropical irrigated rice. Bulletin of Entomological Research 84(4): 567–587.','Cook, A.G. & Perfect, T.J. (1989). Population dynamics of three leafhopper vectors of rice tungro viruses. Bulletin of Entomological Research.','A review of vector-borne rice viruses (2022). Viruses 14(10): 2258. https://doi.org/10.3390/v14102258']
},
{
 id:'cnaphalocrocis-medinalis', n:'Hama putih palsu / penggulung daun padi', en:'Rice leaffolder', s:'Cnaphalocrocis medinalis', a:'(Guenée, 1854)', o:'Lepidoptera', f:'Crambidae', g:'SERANGGA', t:'pemakan daun', kom:['Padi'], peran:'Hama',
 u:B+'hama-putih-palsu-penggulung-daun-padi.html',
 r:'Larva melipat daun lalu memakan jaringan hijau sehingga daun bergaris putih. Tanaman fase anakan mampu pulih dari kerusakan cukup tinggi.',
 c:{
  pan:['Semprot hanya bila kerusakan pada fase anakan sangat tinggi (CABI menyebut di atas 50%); perangkap feromon atau umpan hayati untuk memantau ngengat.'],
  kul:['Pemupukan nitrogen berimbang, sanitasi rumput di pematang, dan jarak tanam tidak terlalu rapat.'],
  hay:['Parasitoid telur Trichogramma spp. dan parasitoid larva, laba-laba, serta predator lain; tanaman berbunga di pematang mendukung parasitoid.'],
  sem:['Umpan hayati (bio-bait) dilaporkan sangat selektif untuk spesies ini.'],
  kim:['Pilihan terakhir; hindari penyemprotan awal musim yang membunuh musuh alami dan memicu wereng.']
 },
 p:['Joshi, R.C., Cadapan, E.P. & Heinrichs, E.A. (1987). Natural enemies of rice leaf folder: a critical review. Agricultural Reviews 8(1): 22–34.','CABI. Leaf folder management in rice. PlantwisePlus Knowledge Bank. https://doi.org/10.1079/pwkb.20147800010','The effectiveness of bio-bait for managing Cnaphalocrocis medinalis in rice fields (2026). Pest Management Science. https://doi.org/10.1002/ps.70540']
},
{
 id:'aphis-gossypii', n:'Kutu daun kapas / kutu daun melon', en:'Cotton/melon aphid', s:'Aphis gossypii', a:'Glover, 1877', o:'Hemiptera', f:'Aphididae', g:'SERANGGA', t:'pengisap', kom:['Mentimun','Melon','Semangka','Cabai','Terung','Kapas','Jeruk'], peran:'Hama dan vektor virus',
 u:B+'kutu-daun-kapas-kutu-daun-melon-aphis.html',
 r:'Berkembang biak tanpa kawin dengan sangat cepat, mengisap cairan pucuk, menghasilkan embun madu, dan menularkan banyak virus nonpersisten.',
 c:{
  pan:['Amati pucuk secara rutin; perangkap kuning berperekat untuk bentuk bersayap.'],
  kul:['Sanitasi gulma inang dan sisa tanaman bergejala virus.'],
  fis:['Mulsa plastik perak terutama di awal tanam.'],
  hay:['Kumbang koksi, larva lalat Syrphidae, larva Chrysoperla, parasitoid Aphidiinae, dan cendawan entomopatogen.'],
  var:['Varietas tahan bila tersedia, misalnya melon bergen Vat.'],
  kim:['Resistensi tinggi di banyak negara; gilir afisida antargolongan IRAC.']
 },
 p:['Boissot, N. et al. (2016). Vat, an amazing gene conferring resistance to aphids and viruses they carry. Frontiers in Plant Science 7: 1420. https://doi.org/10.3389/fpls.2016.01420','Capinera, J.L. Melon aphid or cotton aphid, Aphis gossypii. UF/IFAS Featured Creatures. https://ask.ifas.ufl.edu/publication/IN330','IRAC. Aphis gossypii resistance profile. https://irac-online.org/pests/aphis-gossypii']
},
{
 id:'thrips-parvispinus', n:'Thrips cabai', en:'Pepper thrips', s:'Thrips parvispinus', a:'(Karny, 1922)', o:'Thysanoptera', f:'Thripidae', g:'SERANGGA', t:'pengisap', kom:['Cabai','Paprika','Terung','Kentang','Buncis','Stroberi'], peran:'Hama invasif di beberapa negara',
 u:B+'thrips-cabai-thrips-parvispinus-ciri.html',
 r:'Mengisap daun, bunga, dan buah muda sehingga daun keriting dan bunga gugur. Asal Asia Tenggara dan kini invasif di Amerika dan Eropa.',
 c:{
  reg:['Dilaporkan invasif di Amerika Serikat (Florida) dan beberapa negara Eropa; termasuk dalam daftar peringatan EPPO.'],
  pan:['Perangkap berperekat biru atau kuning dan pengamatan bunga.'],
  kul:['Sanitasi gulma dan sisa tanaman; pergiliran dengan tanaman bukan inang.'],
  fis:['Mulsa plastik perak.'],
  hay:['Kepik predator Orius spp., tungau predator (misalnya Amblyseius swirskii), dan cendawan Beauveria bassiana.'],
  kim:['Gilir antargolongan, misalnya IRAC 5 (spinosin) dan 6 (avermektin), sesuai label.']
 },
 p:['Seal, D. et al. (2023). Thrips parvispinus: a new invasive pest. EDIS EENY-805, University of Florida. https://doi.org/10.32473/edis-IN1407-2023','Sartiami, D. & Mound, L.A. (2013). Identification of terebrantian thrips on cultivated plants in Java. ZooKeys 306: 1–21. https://doi.org/10.3897/zookeys.306.5455','Prabaningrum, L. et al. (2008). Integrated pest management on sweet pepper in Indonesia: biological control and thresholds for thrips. Acta Horticulturae.']
},
{
 id:'oryctes-rhinoceros', n:'Kumbang tanduk kelapa', en:'Coconut rhinoceros beetle', s:'Oryctes rhinoceros', a:'(Linnaeus, 1758)', o:'Coleoptera', f:'Scarabaeidae (Dynastinae)', g:'SERANGGA', t:'penggerek', kom:['Kelapa','Kelapa sawit'], peran:'Hama',
 u:B+'kumbang-tanduk-kelapa-oryctes.html',
 r:'Kumbang dewasa menggerek pucuk palem sehingga daun yang membuka terpotong berbentuk huruf V; tanaman muda bisa mati. Larva hidup di batang lapuk dan bahan organik.',
 c:{
  reg:["Haplotipe invasif CRB-G yang toleran terhadap virus OrNV menyebar di Guam, Hawaii, dan Kepulauan Solomon; perpindahan bahan organik dan bibit palem perlu diawasi."],
  kul:["Sanitasi tempat berkembang biak: cacah, tutup dengan tanaman penutup tanah, atau musnahkan batang dan tunggul lapuk; hindari tumpukan bahan organik terbuka."],
  fis:["Keluarkan kumbang dari lubang gerekan tanaman muda dengan pengait kawat.", "Pasang jaring, bentang atau per pohon (Ditjenbun 2025)."],
  hay:["Virus Oryctes rhinoceros nudivirus (OrNV) yang dilepas melalui kumbang terinfeksi.", "Cendawan Metarhizium (kompleks spesies) diaplikasikan ke tempat berkembang biak larva.", "Metarhizium anisopliae 25–50 g/m² pada tempat berkembang biak atau sarang perangkap (Ditjenbun 2025)."],
  sem:["Perangkap feromon agregasi etil 4-metiloktanoat: 1 perangkap per 2 ha di tepi kebun bila serangan ringan, 1–2 perangkap per ha bila serangan berat dan meluas, 1 perangkap per 5 ha untuk pemantauan (Ditjenbun 2025)."],
  kim:["Pilihan terakhir pada pucuk tanaman muda. Pedoman Ditjenbun (2025) menyebut sipermetrin, karbosulfan, asefat, dan diazinon; pakai hanya produk yang masih terdaftar untuk komoditas tersebut, sesuai label."]
 },
 p:["Huger, A.M. (2005). The Oryctes virus: its detection, identification, and implementation in biological control. Journal of Invertebrate Pathology 89: 78–84. https://doi.org/10.1016/j.jip.2005.02.010", "Paudel, S. et al. (2021). Can biological control overcome the threat from newly invasive coconut rhinoceros beetle populations? Annals of the Entomological Society of America 114(2): 247–256. https://doi.org/10.1093/aesa/saaa057", "Marshall, S.D.G. et al. (2017). New coconut rhinoceros beetle Oryctes rhinoceros haplotype causing high damage in the Pacific region. Journal of Invertebrate Pathology. https://doi.org/10.1016/j.jip.2017.07.006", "Wibawanti, R., Bakoh, B., Indrabudi, H., Astuti, Y., Balqis, A., Martdiyanti, R. & Nuningtyas, E. (2025). Pengenalan dan Pengendalian OPT Kelapa: Buku Pedoman. Lizarmi, E. (ed.). Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-425-1. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/195/172/1514?inline=1"]
},
{
 id:'setothosea-asigna', n:'Ulat api kelapa sawit', en:'Nettle caterpillar', s:'Setothosea asigna', a:'van Eecke, 1929', o:'Lepidoptera', f:'Limacodidae', g:'SERANGGA', t:'pemakan daun', kom:['Kelapa sawit','Kelapa'], peran:'Hama',
 u:B+'ulat-api-kelapa-sawit-setothosea-asigna.html',
 r:'Larva berbulu gatal memakan daun kelapa sawit dan dapat menggunduli pelepah saat ledakan populasi.',
 c:{
  pan:['Sensus hama berkala per blok sebagai dasar tindakan.'],
  kul:['Tanam tumbuhan berbunga penghasil nektar, seperti Turnera subulata dan Antigonon leptopus, di sekitar kebun untuk parasitoid.'],
  hay:['Parasitoid larva dan pupa yang ditemukan di kebun Dharmasraya.','Kepik predator Sycanus annulicornis dan Eocanthecona furcellata.','Virus entomopatogen ulat api, Bacillus thuringiensis, dan cendawan Cordyceps.'],
  kim:['Pilihan terakhir saat sensus melewati ambang, dengan pergiliran golongan IRAC.']
 },
 p:['Anggraini, E. et al. (2025). Identification of the nettle caterpillar in smallholding oil palm plantation cultivated on peatland. Biodiversitas 26(1): 36–44. https://doi.org/10.13057/biodiv/d260104','Sudharto, P.S. & Naim, M. (2011). Nettle caterpillars, rats and termite: development of control and management strategies. AGRIS.','Loong, C.Y. et al. (2017). The efficacy of entomopathogenic virus for the control of oil palm nettle caterpillar. Proceeding ABSC, Kuala Lumpur.']
},
{
 id:'conopomorpha-cramerella', n:'Penggerek buah kakao', en:'Cocoa pod borer', s:'Conopomorpha cramerella', a:'(Snellen, 1904)', o:'Lepidoptera', f:'Gracillariidae', g:'SERANGGA', t:'penggerek', kom:['Kakao'], peran:'Hama',
 u:B+'penggerek-buah-kakao-conopomorpha.html',
 r:'Larva menggerek kulit dan plasenta buah kakao sehingga biji melekat dan sulit dikeluarkan. Inang asli antara lain rambutan dan Sapindaceae lain.',
 c:{
  kul:["Panen sering setiap 4–7 hari, disertai sanitasi buah terserang dan sisa panen yang dikubur (Ditjenbun 2019).", "Pangkas 3–4 kali setahun agar kebun tidak lembap dan cahaya masuk; pemupukan berimbang atau pupuk organik (Ditjenbun 2019). Rangkaian panen sering, pemangkasan, sanitasi, dan pemupukan dikenal sebagai PsPSP.", "Pengendalian berbasis kawasan yang dikoordinasikan antarpetani."],
  fis:["Kubur atau komposkan kulit buah hasil panen.", "Selubungi buah muda dengan kantong plastik (sarungisasi) agar ngengat tidak bertelur."],
  hay:["Semut hitam Dolichoderus thoracicus yang dipelihara bersama kutu putih; cendawan Beauveria bassiana.", "Buat sarang untuk memperbanyak semut hitam; infus akar dengan metabolit sekunder agens pengendali hayati (MS APH) (Ditjenbun 2019).", "Beauveria bassiana dan Paecilomyces fumosoroseus 1–1,5 kg biakan padat/ha atau 25–50 g spora/ha dengan volume semprot 500 l/ha (Ditjenbun 2025)."],
  var:["Klon kakao yang lebih tahan.", "Sambung samping atau ganti tanaman dengan klon toleran PBK (Ditjenbun 2019).", "Klon toleran PBK yang disebut pedoman Ditjenbun (2025): Sulawesi 2 dan Sulawesi 3."],
  sem:["Perangkap feromon seks untuk pemantauan dan tangkap massal (diuji di Sabah, Malaysia)."],
  kim:["Insektisida hanya pilihan terakhir saat ledakan, diarahkan ke buah berukuran sekitar 8 cm dan cabang mendatar tempat ngengat hinggap (Ditjenbun 2019).", "Buku saku Ditjenbun (2019) menyebut bahan aktif sihalotrin, sipermetrin, klorpirifos, fipronil, dan betasiflutrin; pakai hanya produk yang masih terdaftar untuk kakao, sesuai label."]
 },
 p:["Bakar, S.B. (2020). Infestations of two major pests of cocoa, Conopomorpha cramerella and Helopeltis theivora. Pelita Perkebunan 35(3): 186–192. https://doi.org/10.22302/iccri.jur.pelitaperkebunan.v35i3.359", "ACIAR (2019). Basic research on the cocoa pod borer in Papua New Guinea. Final report HORT/2018/114. https://www.aciar.gov.au/project/hort-2018-114", "Pacific Pests, Pathogens & Weeds. Cocoa pod borer (175). https://apps.lucidcentral.org/ppp_v9/pdf/web_full/cocoa_pod_borer_175.pdf", "Maryani, Y. & Daniati, C. (peny.); Samsudin & Arsiah (ed.) (2019). Buku Saku Hama dan Penyakit Tanaman Kakao. Direktorat Perlindungan Perkebunan, Direktorat Jenderal Perkebunan, Kementerian Pertanian. https://repository.pertanian.go.id/bitstream/handle/123456789/9785/Buku%20saku%20hama%20dan%20penyakit%20kakao.pdf", "Wibawanti, R., Bakoh, B., Indra Budi, H., Astuti, Y., Balqis, A., Martdiyanti, R. & Nuningtyas, E. (2025). Pengenalan dan Pengendalian OPT Tanaman Penyegar dan Tahunan (Kakao, Kopi, dan Jambu Mete): Buku Pedoman. Lizarmi, E. (ed.). Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-432-9. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/196/171/1512?inline=1"]
},
{
 id:'helopeltis', n:'Kepik penghisap buah kakao', en:'Cocoa mirid / tea mosquito bug', s:'Helopeltis spp.', a:'', gbif:'Helopeltis', o:'Hemiptera', f:'Miridae', g:'SERANGGA', t:'pengisap', kom:['Kakao','Teh','Jambu mete','Kina','Lada'], peran:'Hama',
 u:B+'kepik-penghisap-buah-kakao-helopeltis.html',
 r:'Kepik mengisap buah muda dan pucuk sehingga timbul bercak hitam dan buah cacat. Spesies di Indonesia antara lain H. bradyi, H. antonii, dan H. theivora.',
 c:{
  pan:["Pantau bercak pada buah muda secara rutin.", "Data luar negeri: ambang ekonomi H. theivora pada teh di Bangladesh adalah serangan 5% (Indriati & Soesanthy 2014)."],
  kul:["Pemangkasan tajuk dan pengaturan naungan.", "Pada teh: pemetikan, pemangkasan, pengaturan naungan, dan pembersihan gulma inang (Indriati & Soesanthy 2014).", "Jambu mete: pangkas dan pantau populasi pada awal musim hujan (Ditjenbun 2025)."],
  fis:["Sanitasi buah yang terserang berat dan inang alternatif di sekitar kebun.", "Kakao: sarungkan buah muda berukuran 8–12 cm dengan kantong plastik yang bagian bawahnya terbuka (Ditjenbun 2025)."],
  hay:["Semut hitam Dolichoderus thoracicus dan semut rangrang Oecophylla smaragdina; cendawan Beauveria bassiana; kurangi penyemprotan berspektrum luas.", "Kakao: Beauveria bassiana 1–1,5 kg biakan padat/ha atau 25–50 g spora/ha dengan volume semprot 500 l/ha (Ditjenbun 2025; edisi 2019 menyebut 50–100 g spora/ha); sarang semut hitam atau semut merah; infus akar MS APH (Ditjenbun 2019).", "Teh: parasitoid telur dan nimfa, belalang sembah, B. bassiana, dan Lecanicillium lecanii (Indriati & Soesanthy 2014).", "Jambu mete: 200 g biakan B. bassiana dalam 1 l air, disaring, ditambah 50 g gula dan 20 ml perekat-perata, lalu air hingga 30 l; semprot pagi atau sore sebulan sekali (Ditjenbun 2025)."],
  var:["Klon kakao yang lebih tahan; ketahanan klon terhadap H. theivora berbeda-beda.", "Kakao: klon ICCRI 01, 02, 03, dan 04 (Ditjenbun 2025)."],
  kim:["Hanya bila serangan di atas ambang, dengan pergiliran golongan IRAC.", "Insektisida nabati dari mimba, tembakau, babadotan, atau sirsak (Ditjenbun 2019).", "Pada serangan berat di kakao, buku saku Ditjenbun (2019) menyebut sipermetrin, BPMC, dan MIPC sebagai pilihan terakhir; pakai hanya produk yang masih terdaftar untuk komoditas tersebut."]
 },
 p:["Buchory, G.N. et al. (2024). Menilik Helopeltis spp. hama penting komoditas perkebunan di Indonesia. Agriprima 8(2): 175–193. https://doi.org/10.25047/agriprima.v8i2.664", "Melina, S. et al. (2016). Confirmation that Helopeltis species attacking cacao in Yogyakarta is H. bradyi. Jurnal Entomologi Indonesia 13(1). https://doi.org/10.5994/jei.13.1.9", "Busniah, M. et al. (2025). Helopeltis theivora dynamics and damage on cocoa clones. Biodiversitas 26(10). https://doi.org/10.13057/biodiv/d261026", "Maryani, Y. & Daniati, C. (peny.); Samsudin & Arsiah (ed.) (2019). Buku Saku Hama dan Penyakit Tanaman Kakao. Direktorat Perlindungan Perkebunan, Direktorat Jenderal Perkebunan, Kementerian Pertanian. https://repository.pertanian.go.id/bitstream/handle/123456789/9785/Buku%20saku%20hama%20dan%20penyakit%20kakao.pdf", "Indriati, G. & Soesanthy, F. (2014). Hama Helopeltis spp. dan teknik pengendaliannya pada pertanaman teh (Camellia sinensis). SIRINOV 2(3): 189–198. Balai Penelitian Tanaman Industri dan Penyegar. https://repository.pertanian.go.id/bitstreams/be6e384e-0902-4dd9-ab13-f77684872aff/download", "Wibawanti, R., Bakoh, B., Indra Budi, H., Astuti, Y., Balqis, A., Martdiyanti, R. & Nuningtyas, E. (2025). Pengenalan dan Pengendalian OPT Tanaman Penyegar dan Tahunan (Kakao, Kopi, dan Jambu Mete): Buku Pedoman. Lizarmi, E. (ed.). Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-432-9. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/196/171/1512?inline=1"]
},
{
 id:'coptotermes-curvignathus', n:'Rayap tanah kelapa sawit', en:'Subterranean termite', s:'Coptotermes curvignathus', a:'Holmgren, 1913', o:'Blattodea', f:'Rhinotermitidae', g:'SERANGGA', t:'pemakan kayu', kom:['Kelapa sawit','Karet','Tanaman berkayu'], peran:'Hama',
 u:B+'rayap-tanah-kelapa-sawit-coptotermes.html',
 r:'Menyerang batang kelapa sawit hidup, terutama di lahan gambut, dan dapat mematikan tanaman. Serangannya sering berkaitan dengan infeksi Ganoderma.',
 c:{
  pan:['Sensus sejak tanaman muda dengan indeks keparahan serangan (TISI); pasak kayu karet sebagai umpan pemantau di gambut.'],
  kul:['Atur muka air tanah 15–30 cm di bawah permukaan gambut.','Kendalikan Ganoderma dan sanitasi batang terinfeksi.','Lestarikan rayap bukan hama yang berperan sebagai pengurai.'],
  hay:['Cendawan Metarhizium spp. dalam umpan sedang dikembangkan.'],
  kim:['Umpan berisi penghambat sintesis kitin (IRAC 15) yang dibawa ke koloni, atau termitisida tanah sesuai label.']
 },
 p:['Sulaiman, M.R. et al. (2024). Assessment of subterranean termite infestation severity index (TISI) and water table on a peat oil palm plantation in Sarawak. Journal of Oil Palm Research 36(2): 335–348. https://doi.org/10.21894/jopr.2023.0044','Chan, S.P. et al. (2011). Damage pattern and nesting characteristic of Coptotermes curvignathus. American Journal of Applied Sciences: 420–427.','Hoak, O.L. et al. (2019). The relationship of Ganoderma infection and termite infestation on oil palm in organic soil planting. AGRIS.']
},
{
 id:'brontispa-longissima', n:'Kumbang janur kelapa', en:'Coconut hispine beetle', s:'Brontispa longissima', a:'(Gestro, 1885)', o:'Coleoptera', f:'Chrysomelidae', g:'SERANGGA', t:'pemakan daun', kom:['Kelapa','Palem hias'], peran:'Hama',
 u:B+'kumbang-janur-kelapa-brontispa.html',
 r:'Larva dan kumbang hidup di dalam janur yang belum membuka dan memakan permukaannya sehingga daun mengering kecokelatan.',
 c:{kul:["Pemupukan, bersihkan sampah organik, dan atur air agar tanah tidak tergenang (Ditjenbun 2025)."],
  reg:["Jangan memindahkan bibit kelapa atau palem hias dari daerah terserang; spesies ini menyebar ke banyak negara Asia Tenggara dan Pasifik melalui bibit palem."],
  fis:["Potong dan musnahkan pucuk yang terserang berat pada tanaman muda."],
  hay:["Parasitoid pupa Tetrastichus brontispae dan parasitoid larva Asecodes hispinarum.", "Cendawan Metarhizium anisopliae dan Beauveria bassiana; beberapa ekstrak nabati efektif di laboratorium dan semi-lapangan.", "Lepas parasitoid Tetrastichus brontispae 5 koker per ha (tiap koker berisi 8–10 pupa terparasit); M. anisopliae atau B. bassiana 20–30 g/l air (Ditjenbun 2025)."],
  kim:["Pilihan terakhir; pedoman Ditjenbun (2025) menyebut karbaril, asefat, atau dimetoat yang disemprotkan saat janur mulai membuka; pakai hanya produk yang masih terdaftar untuk komoditas tersebut, sesuai label."]
 },
 p:["Hosang, M.L.A., Alouw, J.C. & Novarianto, H. Biological control of Brontispa longissima in Indonesia. FAO Expert Consultation on Coconut Beetle Outbreak. https://www.fao.org/4/ad522e/ad522e08.htm", "Liebregts, W. & Chapman, K. Impact and control of the coconut hispine beetle. FAO. https://www.fao.org/4/ad522e/ad522e07.htm", "Ikhsan, Z. et al. (2023). Biology of Tetrastichus brontispae, the coconut leaf beetle parasitoid. JAAST 7(1): 1–12. https://doi.org/10.55043/jaast.v7i1.61", "Wibawanti, R., Bakoh, B., Indrabudi, H., Astuti, Y., Balqis, A., Martdiyanti, R. & Nuningtyas, E. (2025). Pengenalan dan Pengendalian OPT Kelapa: Buku Pedoman. Lizarmi, E. (ed.). Direktorat Pelindungan Perkebunan, Ditjen Perkebunan, Kementerian Pertanian. Pertanian Press. ISBN 978-979-582-425-1. https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/195/172/1514?inline=1"]
},
{
 id:'xystrocera-festiva', n:'Boktor sengon', en:'Sengon stem borer', s:'Xystrocera festiva', a:'Pascoe, 1857', o:'Coleoptera', f:'Cerambycidae', g:'SERANGGA', t:'penggerek', kom:['Sengon'], peran:'Hama hutan tanaman',
 u:B+'boktor-sengon-xystrocera-festiva-ciri.html',
 r:'Larva hidup berkoloni di bawah kulit batang sengon dan menggerek kayu sehingga batang mudah patah dan mutu kayu turun.',
 c:{
  pan:['Periksa sejak umur 2–3 tahun: cairan keluar dari kulit atau serbuk gerek.'],
  kul:['Pola tanam campuran dan jarak tanam yang sesuai agar pohon sehat dan tidak stres.'],
  fis:['Kerok atau pahat koloni larva di bawah kulit lalu musnahkan.','Tebang sanitasi pohon terserang berat dan musnahkan kulitnya sebelum kumbang keluar.'],
  var:['Pemuliaan pohon tahan berdasarkan gen penghambat tripsin dan α-amilase.'],
  sem:['Perangkap lampu untuk menangkap kumbang dewasa (diuji di tegakan 20 ha, Cigombong, Bogor).'],
  kim:['Pilihan terakhir sesuai label.']
 },
 p:['Haneda, N.F. et al. (2021). Chemical characteristics of Falcataria moluccana wood infested by boktor stem borer. Biodiversitas 22: 4203–4208.','Siregar, U.J. et al. (2025). Trypsin inhibitor and α-amylase inhibitor genes of sengon against Xystrocera festiva. Plants 14(17): 2750. https://doi.org/10.3390/plants14172750','Husaeni, E.A. et al. (1997). Light trapping as a mean to control Xystrocera festiva. AGRIS.']
},
{
 id:'paracoccus-marginatus', n:'Kutu putih pepaya', en:'Papaya mealybug', s:'Paracoccus marginatus', a:'Williams & Granara de Willink, 1992', o:'Hemiptera', f:'Pseudococcidae', g:'SERANGGA', t:'pengisap', kom:['Pepaya','Ubi kayu','Jarak pagar','Alpukat','Tanaman hias'], peran:'Hama invasif',
 u:B+'kutu-putih-pepaya-paracoccus-marginatus.html',
 r:'Asal Meksiko dan Amerika Tengah; tercatat pertama di Indonesia pada 2008 (Bogor). Koloni mengisap cairan dan mengeluarkan embun madu yang ditumbuhi embun jelaga.',
 c:{
  reg:['Indonesia melaporkannya ke IPPC (laporan IDN-02/2, 2009); hindari memindahkan bibit atau tanaman hias terserang dan gunakan bahan tanam bersih.'],
  kul:['Sanitasi dan pengendalian gulma inang.','Kendalikan semut yang memelihara koloni kutu putih.'],
  fis:['Pangkas dan musnahkan bagian tanaman yang terserang berat.'],
  hay:['Pengendalian hayati klasik dengan parasitoid Acerophagus papayae (Encyrtidae) yang diintroduksi ke Indonesia.','Konservasi kumbang predator Curinus coeruleus; beberapa insektisida nabati efektif dan relatif aman bagi larvanya.'],
  kim:['Pilihan terakhir; lapisan lilin mengurangi efektivitas semprotan kontak.']
 },
 p:['Muniappan, R. et al. (2008). First report of the papaya mealybug in Indonesia and India. Journal of Agricultural and Urban Entomology 25(1): 37. https://doi.org/10.3954/1523-5475-25.1.37','IPPC (2009). Introduction of papaya mealy bug. Pest report IDN-02/2. https://ippc.int/en/countries/indonesia/pestreports/2009/07/introduction-of-papaya-mealy-bug/','Sifa, A., Prijono, D. & Rauf, A. (2013). Keefektifan tiga jenis insektisida nabati terhadap kutu putih pepaya dan keamanannya terhadap larva Curinus coeruleus. Jurnal HPT Tropika 13(2): 124–132.']
},
{
 id:'bactrocera-carambolae', n:'Lalat buah belimbing', en:'Carambola fruit fly', s:'Bactrocera carambolae', a:'Drew & Hancock, 1994', o:'Diptera', f:'Tephritidae', g:'SERANGGA', t:'perusak buah', kom:['Belimbing','Jambu air','Jambu biji','Salak','Cabai'], peran:'Hama dan organisme karantina',
 u:B+'lalat-buah-belimbing-bactrocera.html',
 r:'Anggota kompleks Bactrocera dorsalis yang polifag; larva merusak daging buah. Pernah masuk ke Suriname dan Guyana Prancis sehingga menjadi sasaran program eradikasi di Amerika Selatan.',
 c:{
  reg:['Organisme karantina bagi banyak negara pengimpor; ekspor memerlukan perlakuan pascapanen dan pemeriksaan.'],
  pan:['Perangkap metil eugenol untuk memantau dan menekan jantan.'],
  kul:['Pengendalian berbasis kawasan termasuk pohon buah di pekarangan; sanitasi buah jatuh atau busuk.'],
  fis:['Bungkus buah belimbing dan jambu sejak muda.','Kubur dalam buah jatuh, atau tutup rapat dalam kantong plastik dan jemur agar larva mati.'],
  hay:['Parasitoid Braconidae seperti Fopius arisanus yang ditemukan pada buah di Indonesia.'],
  sem:['Teknik pemusnahan jantan dengan metil eugenol.'],
  kim:['Semprotan umpan protein bercampur insektisida pada sebagian tajuk.']
 },
 p:['Drew, R.A.I. & Hancock, D.L. (1994). The Bactrocera dorsalis complex of fruit flies in Asia. Bulletin of Entomological Research Supplement 2: 1–68.','Aryuwandari, V.E.F. et al. (2020). Survey of fruit flies from 23 fruit species in Sleman. Jurnal Perlindungan Tanaman Indonesia 24(2): 122–132. https://doi.org/10.22146/jpti.57634','Koswanudin, D. et al. (2025). Population dynamics, host preferences, and parasitoids of B. carambolae and B. papayae. GJESM 11(2): 631–652. https://doi.org/10.22034/gjesm.2025.02.15']
},
{
 id:'diaphorina-citri', n:'Kutu loncat jeruk', en:'Asian citrus psyllid', s:'Diaphorina citri', a:'Kuwayama, 1908', o:'Hemiptera', f:'Liviidae', g:'SERANGGA', t:'pengisap', kom:['Jeruk','Kemuning'], peran:'Vektor penyakit CVPD/huanglongbing',
 u:B+'kutu-loncat-jeruk-diaphorina-citri.html',
 r:'Menularkan bakteri Candidatus Liberibacter asiaticus penyebab CVPD (huanglongbing), penyakit jeruk paling merusak di dunia dan belum dapat disembuhkan.',
 c:{
  reg:['Karantina menjadi salah satu dari empat strategi utama di Indonesia; bibit jeruk wajib berlabel bebas penyakit.'],
  pan:['Pantau tunas baru dan atur pengendalian vektor sesuai masa bertunas.'],
  kul:['Gunakan bibit jeruk berlabel bebas penyakit.','Tumpang sari jeruk dengan jambu biji; kurangi tanaman kemuning di sekitar kebun.','Kelola berbasis kawasan.'],
  fis:['Eradikasi tanaman sakit sebagai sumber inokulum.'],
  hay:['Parasitoid nimfa Tamarixia radiata dan Diaphorencyrtus aligarhensis.','Predator Curinus coeruleus dan Menochilus sexmaculatus.'],
  sem:['Senyawa volatil daun jambu biji menolak kutu loncat dan menarik Tamarixia radiata.'],
  kim:['Semprot saat bertunas serentak, digilir antargolongan IRAC; pilihan terakhir dalam PHT.']
 },
 p:['Bové, J.M. (2006). Huanglongbing: a destructive, newly-emerging, century-old disease of citrus. Journal of Plant Pathology 88(1): 7–37.','Leong, S.S. et al. (2022). IPM strategies for Asian citrus psyllid and huanglongbing in citrus for Sarawak. Insects 13(10): 960. https://doi.org/10.3390/insects13100960','Beattie, G.A.C. et al. (2010). Huanglongbing management for Indonesia, Vietnam and Australia. ACIAR Final Report HORT/2000/043.']
},
{
 id:'phthorimaea-operculella', n:'Penggerek umbi kentang', en:'Potato tuber moth', s:'Phthorimaea operculella', a:'(Zeller, 1873)', o:'Lepidoptera', f:'Gelechiidae', g:'SERANGGA', t:'penggerek', kom:['Kentang','Tomat','Terung','Tembakau'], peran:'Hama lapangan dan gudang',
 u:B+'penggerek-umbi-kentang-phthorimaea.html',
 r:'Larva mengorok daun di lapangan dan menggerek umbi di lahan maupun gudang penyimpanan.',
 c:{
  kul:['Gunakan bibit sehat, tanam cukup dalam, dan bumbun dengan baik agar umbi tidak terbuka.','Panen tepat waktu; jangan biarkan umbi hasil panen terbuka semalam.','Sortasi dan bersihkan gudang sebelum penyimpanan baru.'],
  fis:['Pisahkan umbi terserang saat sortasi.'],
  hay:['Nematoda entomopatogen Steinernema carpocapsae (strain Lembang) dan Heterorhabditis sp.','Parasitoid Copidosoma koehleri dan Apanteles spp.; virus granulosis PhopGV untuk umbi simpanan.'],
  var:['Varietas tahan dipadukan dengan cara lain.'],
  sem:['Feromon seks sintetis strain Indonesia: campuran (E,Z)-4,7-13Ac dan (E,Z,Z)-4,7,10-13Ac rasio 1:2,5 untuk memantau dan menangkap jantan.'],
  kim:['Pilihan terakhir sesuai label, dengan pergiliran golongan IRAC.']
 },
 p:['Rondon, S.I. (2010). The potato tuberworm: a literature review of its biology, ecology, and control. American Journal of Potato Research 87: 149–166. https://doi.org/10.1007/s12230-009-9123-x','Uhan, T.S. (2008). Kemangkusan nematoda entomopatogen Steinernema carpocapsae terhadap penggerek umbi kentang. Repositori Kementan. https://repository.pertanian.go.id/handle/123456789/916','International Potato Center (CIP). Potato tuber moth. Pest Risk Atlas for Africa. https://cipotato.org/riskatlasforafrica?p=162']
},
{
 id:'liriomyza-huidobrensis', n:'Lalat pengorok daun', en:'Pea leafminer', s:'Liriomyza huidobrensis', a:'(Blanchard, 1926)', o:'Diptera', f:'Agromyzidae', g:'SERANGGA', t:'pengorok daun', kom:['Kentang','Bawang daun','Brokoli','Kacang-kacangan','Seledri'], peran:'Hama invasif',
 u:B+'lalat-pengorok-daun-liriomyza.html',
 r:'Asal Amerika Selatan; masuk ke Indonesia sekitar 1994. Larva mengorok jaringan daun sehingga daun mengering.',
 c:{
  pan:['Perangkap kuning berperekat untuk memantau dan menangkap imago.'],
  kul:['Hindari tanam berurutan dengan inang yang sama.','Tanaman pendukung musuh alami seperti kacang babi (Vicia faba).'],
  fis:['Musnahkan daun dan sisa tanaman terserang.'],
  hay:['Parasitoid Hemiptarsenus varicornis, Diglyphus isaea, dan Opius chromatomyiae; lalat predator.'],
  kim:['Siromazin (IRAC 17) yang dipadukan dengan pelepasan parasitoid; banyak insektisida spektrum luas justru membunuh parasitoid.']
 },
 p:['Rauf, A., Shepard, B.M. & Johnson, M.W. (2000). Leafminers in vegetables, ornamental plants and weeds in Indonesia. International Journal of Pest Management 46(4): 257–266. https://doi.org/10.1080/09670870050206028','Purnomo, H. & Wright, D.J. (2016). Multiple release of two different Hymenoptera parasitoid of leafminer fly. Agriculture and Agricultural Science Procedia. https://doi.org/10.1016/j.aaspro.2016.02.126','EPPO Global Database. Liriomyza huidobrensis (LIRIHU). https://gd.eppo.int/taxon/LIRIHU']
},
{
 id:'nezara-viridula', n:'Kepik hijau', en:'Southern green stink bug', s:'Nezara viridula', a:'(Linnaeus, 1758)', o:'Hemiptera', f:'Pentatomidae', g:'SERANGGA', t:'pengisap', kom:['Kedelai','Kacang-kacangan','Padi','Kapas','Sayuran'], peran:'Hama',
 u:B+'kepik-hijau-nezara-viridula-ciri-siklus.html',
 r:'Mengisap polong dan biji sehingga biji keriput, kempis, dan mutunya turun. Kosmopolit di daerah tropis dan subtropis.',
 c:{
  pan:['Pantau sejak berbunga sampai polong masak.'],
  kul:['Tanam serempak dan pergiliran tanaman.','Tanaman perangkap di tepi lahan.'],
  fis:['Kumpulkan dan musnahkan kelompok telur serta nimfa muda.'],
  hay:['Parasitoid telur Trissolcus basalis dan lalat parasitoid Trichopoda pennipes.','Cendawan Metarhizium anisopliae; ekstrak biji sirsak dan ekstrak tanaman lain.'],
  var:['Ketahanan varietas unggul kedelai berbeda-beda; pilih yang lebih tahan.'],
  kim:['Pilihan terakhir dengan pergiliran golongan IRAC.']
 },
 p:['Todd, J.W. (1989). Ecology and behavior of Nezara viridula. Annual Review of Entomology 34: 273–292.','Knight, K.M.M. & Gurr, G.M. (2007). Review of Nezara viridula management strategies and potential for IPM in field crops. Crop Protection 26: 1–10.','Ayu & Suharto (2020). Seleksi ketahanan beberapa varietas unggul kedelai terhadap kepik hijau. Jurnal Proteksi Tanaman Tropis 1(2): 44–47.']
},
{
 id:'aedes-aegypti', n:'Nyamuk Aedes aegypti', en:'Yellow fever mosquito', s:'Aedes aegypti', a:'(Linnaeus, 1762)', o:'Diptera', f:'Culicidae', g:'SERANGGA', t:'vektor', kom:['Kesehatan masyarakat'], peran:'Vektor demam berdarah, Zika, chikungunya',
 u:B+'nyamuk-aedes-aegypti-vektor-demam.html',
 r:'Vektor utama virus dengue, Zika, chikungunya, dan demam kuning. Jentik berkembang di wadah air buatan di sekitar rumah.',
 c:{
  reg:['Program nasional PSN 3M Plus dan Gerakan Satu Rumah Satu Jumantik; pengasapan dan fumigasi skala besar hanya oleh petugas atau penyedia jasa bersertifikat.'],
  pan:['Pemantauan jentik oleh jumantik untuk menghitung angka bebas jentik.'],
  kul:['3M: menguras dan menutup tempat penampungan air, serta mendaur ulang atau mengubur barang bekas yang bisa menampung air.'],
  fis:['Kelambu, kasa jendela, dan pakaian panjang.'],
  hay:['Pelepasan nyamuk ber-Wolbachia strain wMel; uji acak di Yogyakarta menurunkan kasus dengue bergejala sekitar 77%.','Ikan pemakan jentik dan larvasida hayati Bacillus thuringiensis israelensis (Bti).'],
  kim:['Larvasida di wadah air dan pengasapan di sekitar kasus oleh petugas kesehatan; resistensi terhadap piretroid sudah dilaporkan di banyak kota.','Gunakan repelen terdaftar sesuai petunjuk.']
 },
 p:['Utarini, A. et al. (2021). Efficacy of Wolbachia-infected mosquito deployments for the control of dengue. New England Journal of Medicine 384(23): 2177–2186. https://doi.org/10.1056/NEJMoa2030243','WHO (2020). Dengue control: three-year Indonesia trial shows promising results. https://www.who.int/news-room/detail/07-09-2020-dengue-control-three-year-indonesia-trial-shows-promising-results','Puspita et al. (2024). Kajian literatur PSN dan PSN 3M Plus terhadap kejadian DBD. JKKI 15(3): 394–405.']
},
{
 id:'sitophilus-oryzae', n:'Kumbang bubuk beras', en:'Rice weevil', s:'Sitophilus oryzae', a:'(Linnaeus, 1763)', o:'Coleoptera', f:'Curculionidae', g:'SERANGGA', t:'hama gudang', kom:['Beras','Gabah','Jagung','Gandum'], peran:'Hama gudang',
 u:B+'kumbang-bubuk-beras-sitophilus-oryzae.html',
 r:'Larva berkembang di dalam butir serealia simpanan sehingga butir berlubang, berbubuk, dan susut bobot.',
 c:{
  pan:['Perangkap dan pengayakan contoh beras secara berkala.'],
  kul:['Buang sisa beras lama, bersihkan celah dan karung bekas sebelum stok baru masuk, dan terapkan sistem masuk pertama keluar pertama.'],
  fis:['Simpan biji kering di tempat sejuk.','Penyimpanan hermetik (kantong kedap udara berlapis) atau atmosfer termodifikasi.'],
  hay:['Parasitoid Anisopteromalus calandrae dan Theocolax elegans.'],
  kim:['Fumigasi fosfin hanya oleh fumigator bersertifikat; resistensi fosfin sudah dilaporkan di Indonesia dan Australia.']
 },
 p:['Environmentally friendly techniques and circular economy approaches for stored rice insect management (2023). Foods 12(3): 511. https://doi.org/10.3390/foods12030511','Harahap, N.A. et al. Bioassay method for testing S. oryzae sensitivity to phosphine. Jurnal Perlindungan Tanaman Indonesia. https://doi.org/10.22146/jpti.75904','Phosphine resistance in S. oryzae in Australia (2016). Journal of Stored Products Research 69: 129–137. https://doi.org/10.1016/j.jspr.2016.07.004']
},
{
 id:'periplaneta-americana', n:'Kecoak Amerika', en:'American cockroach', s:'Periplaneta americana', a:'(Linnaeus, 1758)', o:'Blattodea', f:'Blattidae', g:'SERANGGA', t:'permukiman', kom:['Permukiman','Gudang pangan','Rumah sakit'], peran:'Hama permukiman dan pembawa patogen',
 u:B+'kecoak-amerika-periplaneta-americana.html',
 r:'Hidup di saluran pembuangan, dapur, dan gudang; membawa bakteri patogen pada tubuh dan kotorannya.',
 c:{
  pan:['Perangkap lem untuk memantau tingkat infestasi.'],
  kul:['Simpan makanan dalam wadah tertutup, bersihkan remah dan minyak, buang sampah setiap hari dalam tempat tertutup.'],
  fis:['Tutup atau beri kasa lubang saluran, tambal celah dinding dan pipa, singkirkan tumpukan kardus, dan perbaiki kebocoran.'],
  hay:['Parasitoid telur Aprostocetus hagenowii dan Evania appendigaster.'],
  kim:['Umpan gel atau stasiun umpan lebih dianjurkan daripada penyemprotan; gunakan insektisida rumah tangga terdaftar sesuai label.']
 },
 p:['Nasirian, H. & Salehzadeh, A. (2019). Control of cockroaches (Blattaria) in sewers: a practical approach systematic review. AGRIS.','A review of alternative management tactics employed for the control of various cockroach species in the USA (2021). Insects 12(6): 550. https://doi.org/10.3390/insects12060550','Donkor, E.S. (2020). Cockroaches and food-borne pathogens. Environmental Health Insights 14. https://doi.org/10.1177/1178630220913365']
}
];
