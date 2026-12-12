# Pengendalian Hama Dunia

Basis data pencarian cara pengendalian hama berbahasa Indonesia, disusun oleh **Choirul Mahdianto** untuk situs [Informasi Serangga](https://www.informasiserangga.com). Terbit di <https://pengendalian.informasiserangga.com> dan di halaman Blogger **Pengendalian Hama Dunia**.

Isinya:

- **140 profil hama utama Indonesia**: 30 dari artikel label *Profil Hama* (`data/hama.js`) dan 110 tambahan (`data/hama-tambahan.js`) untuk padi, palawija, sayuran, buah, perkebunan, kehutanan, gudang, dan kesehatan, masing-masing dengan cara pengendalian per kategori (regulasi & karantina, pemantauan & ambang, kultur teknis, fisik & mekanis, hayati, varietas tahan, semiokimia & perangkap, kimiawi) dan rujukan ilmiah.
- **854 OPTK** (Keputusan Kepala Badan Karantina Indonesia No. 571 Tahun 2025, dari repo `optk-indonesia`) dengan prinsip pengendalian umum per golongan.
- Istilah yang ada di **Kamus Istilah Serangga** otomatis bergaris titik dan menampilkan definisinya.
- **Peta dunia** per negara: hitungan catatan GBIF untuk profil hama, dan daerah sebar untuk OPTK. Nama yang belum ada di data dapat dicari langsung ke API GBIF.

## Isi repositori

- `data/hama.js` — data induk profil hama (sunting di sini untuk menambah atau mengubah hama)
- `data/golongan.js` — prinsip pengendalian per golongan OPTK dan catatan A1/A2
- `data/gbif.txt` — hitungan catatan GBIF per negara untuk profil hama
- `data/data.json` — gabungan siap pakai yang dibaca halaman (dihasilkan oleh `alat/`)
- `src/` — mesin halaman (`pengendalian.js`), gaya (`pengendalian.css`, semua aturan dibatasi di `#pengendalian-hama`), dan markup
- `halaman-blogger.html` — isi halaman Blogger (dihasilkan `build.js`)
- `alat/` — skrip penyusun `data/data.json`: `peta.js` (peta Equal Earth), `negara.py` (teks daerah sebar ke kode negara), `susun_data.py`
- `build.js` — memvalidasi data lalu membangun situs ke `_site/`

Setiap `push` ke `main` menjalankan GitHub Actions: `node build.js` lalu terbit ke GitHub Pages. Bila data tidak lengkap, build gagal dan situs lama tetap tayang.

## Mengubah data

1. Sunting `data/hama.js`, `data/golongan.js`, atau `data/gbif.txt`.
2. Siapkan paket peta di `alat/`: `npm i --prefix alat world-atlas@2.0.2 i18n-iso-countries@7.11.3 topojson-client@3.1.0`
3. Dengan repo `optk-indonesia` dan `kamus-serangga` di folder sebelah, jalankan `node alat/peta.js && python3 alat/susun_data.py`.
4. Jalankan `node build.js` untuk memeriksa, lalu commit `data/data.json` dan `halaman-blogger.html`.

## Halaman Blogger

Isi `halaman-blogger.html` ditempel ke halaman Blogger **Pengendalian Hama Dunia** dalam mode HTML. Mesin dan data dimuat dari subdomain, sehingga perubahan di repo langsung ikut tampil, dan tayangan halaman tercatat di Statistik Blogger seperti halaman Kamus. Setiap hama punya alamat sendiri, misalnya `.../p/pengendalian-hama-dunia.html#nilaparvata-lugens` atau `#optk-12`.

## Catatan ilmiah

Catatan GBIF mencakup spesimen museum, intersepsi, dan kemungkinan salah input, jadi bukan bukti hama telah menetap di suatu negara. Butir pengendalian kimiawi menyebut golongan IRAC, FRAC, atau HRAC dan wajib mengikuti label serta registrasi pestisida di negara masing-masing.

## Hak cipta

© Choirul Mahdianto. Repositori ini bersifat publik hanya agar situs dapat diterbitkan; isi tidak boleh disalin, diterbitkan ulang, atau digunakan untuk tujuan komersial tanpa izin tertulis. Lihat `LICENSE.md`.
