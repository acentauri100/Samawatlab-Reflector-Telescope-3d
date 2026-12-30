# SamawatLab Instrument Studio · Newton P1

**Muhammad Thoyfur / SamawatLab**

Model 3D reflektor Newtonian terbuka dengan dua pilihan dudukan. Konfigurasi awal memakai primer parabola 150/750, diagonal 35 mm dan okuler 1¼ inci. Semua ukuran fabrikasi menggunakan mm. P1 masih berupa prototipe digital.

## Membuka studio

Buka [index.html](index.html) di Chrome, Edge atau peramban modern yang mendukung WebGL dan WebAssembly. Setelah diunduh, seluruh fungsi inti dapat dijalankan tanpa jaringan. Gunakan peramban penuh jika penampil lampiran membatasi JavaScript, WebGL atau unduhan.

Untuk GitHub Pages cukup simpan **index.html** di tingkat teratas sumber publikasi. Bila memakai cabang main, buka Settings → Pages → Deploy from a branch → main → /(root) → Save. Berkas pendukung tidak perlu diunggah untuk menjalankan studio. [Dokumentasi GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Praktik pertama

1. Pilih Teleskop, lalu Urai semua. Putar dengan menyeret, cubit atau gulir untuk zoom, dan gunakan dua jari atau tombol kanan untuk menggeser. Ketuk komponen dan pilih Isolasi untuk melihat detail. Lepas menyembunyikan satu kelompok kode.
2. Pilih Rakit semua, kemudian Sinar. Garis biru datang dari langit, garis jingga menunjukkan lintasan setelah pantulan. Tombol Dari mulut melihat sepanjang sumbu optik.
3. Pilih Gabungan dan Ekuatorial. Gunakan Lepas tabung dan Gabungkan. Beralih ke Dobsonian untuk berlatih dengan sadel kayu dan dua sumbu manual.
4. Pada Gerak, tetapkan lintang dan coba kedua sumbu. Pusatkan target di okuler. Aktifkan Langit 240×, lalu bandingkan dengan pelacakan dinonaktifkan. Sesuaikan fokus dan pemberat.
5. Masukkan hasil pengukuran di Ukuran lalu tekan Terapkan ukuran. Gunakan Komponen untuk melihat dimensi dan jumlah setiap bagian. Tampilan sudut mekanis dan jarak fokus latihan tidak mengubah panjang potong.
6. Ekspor ZIP untuk ukuran yang sedang aktif. Simpan JSON agar proyek dapat dibuka kembali. GLB menyimpan pose yang terlihat dalam meter, STL untuk slicer dalam mm. Gambar SVG jalur optik dan pola kayu memakai satuan mm.

## Isi paket

- [Panduan bengkel](Dokumen/Perakitan.md) membahas prioritas belanja, perakitan, uji dan koreksi.
- [Daftar komponen](Prototipe/Daftar.csv) memuat 51 baris, termasuk alternatif dan aksesori. Buka sebagai UTF-8 dengan pemisah titik koma. Satu baris bisa mewakili satu set.
- [Koordinat](Prototipe/Koordinat.csv) memuat posisi pelat, cermin, ujung pipa dan kemiringan. [Skema optik](Prototipe/Geometri-optik.svg) mengikuti bidang XZ.
- Prototipe/STL berisi P01–P11 beserta P12 untuk uji toleransi. Angka setelah x adalah jumlah salinan. Total untuk satu tabung dengan focuser geser adalah 46 buah, ditambah satu kupon uji.
- Prototipe/STEP memuat 17 model solid terpisah untuk penyunting CAD. Prototipe/CAD memuat bentuk OpenSCAD. Keduanya mengikuti ukuran awal. Untuk ukuran lain buat ulang berkas OpenSCAD dan STL melalui menu Ekspor. STEP kustom tidak dibuat oleh HTML.
- Prototipe/Kayu-1banding1 berisi lima pola D01–D05 untuk tujuh potongan multipleks. Prototipe/Irisan-cek berisi irisan lokal komponen cetak untuk pemeriksaan. Gunakan STL untuk mencetak.
- [Acuan dan perhitungan](Dokumen/Acuan.md) membedakan data pembuat OST, asumsi dan geometri khusus P1. Folder Audit merangkum hasil pemeriksaan digital.
- [Model rakitan](Prototipe/Newton-150-750-EQ.glb) adalah salinan visual dalam posisi awal. Untuk memutar sumbu, mengurai atau membuat ukuran lain, gunakan studio HTML.

**Batas keselamatan.** Jangan arahkan instrumen atau pembidik ke Matahari. Semua ukuran perlu dicocokkan dengan barang aktual. Jangan pasang kaca sebelum uji beban tiruan, pengaman dan kolimasi. Model EQ menggunakan unit logam jadi. Geometrinya adalah ilustrasi antarmuka, tanpa rating beban atau data pemesinan poros.
