# Acuan desain, rumus dan batas

**Muhammad Thoyfur / SamawatLab Instrument Studio · Newton P1**

## Bagian yang mengikuti referensi

| Rujukan | Hal yang digunakan |
|---|---|
| [Model OST di Printables](https://www.printables.com/model/1325533-ost-open-smallest-telescope-newton-150750) | Identitas model yang dirujuk, karya La3emedimension. STL asli tidak diukur atau disertakan. |
| [La 3ème dimension, Smallest](https://la3emedim.fr/en/blog/smallest/) | Tata letak Newtonian 150/750 portabel, rangka aluminium, focuser 1,25 inci dan dudukan Dobsonian. |
| [Panduan pembuat Smallest](https://la3emedim.fr/assets/SMALLEST%20-%20README.pdf) | Hlm. 2 mencantumkan 8 pipa 8 × 5 mm, 4 bantalan 623ZZ, poros focuser 4 mm, pengikat M4, panel sekunder dan bantalan PTFE. Hlm. 3–6 memperlihatkan dudukan, sel primer, focuser, sangkar dan susunan keseluruhan. |
| [Kit optik pembuat](https://la3emedim.fr/product/miroir-150-750/) | Pilihan primer parabola 150/750 dan sekunder datar 35 mm. Tebal pusat 18 mm dan sekunder 6 mm pada P1 adalah asumsi yang dapat diganti. |

## Keputusan P1

P1 dirancang ulang dari geometri optik dan kebutuhan tumpuan. Rancangan ini memakai 8 pipa Ø10/8 mm dengan sumbat rata berulir, baji P09 dan profil tumpuan 2040. Pipa asli 8 × 5 mm tidak cocok langsung dengan sumbat ini. P1 memakai focuser geser nilon, opsi focuser jadi, dan dudukan sekunder dengan baut tarik dan tiga penyetel. Versi kayu memakai sadel lepas dan poros samping. Kepala ekuatorial logam merupakan modul tambahan.

Tidak ada asumsi kompatibilitas langsung dengan komponen STL OST. Massa, dimensi terlipat dan hasil pengamatan kit pembuat tidak berlaku untuk P1. Ukuran 220 mm adalah alas cetak. Papan kayu D01–D05 dipotong terpisah.

## Perhitungan

D adalah diameter primer, F panjang fokus, r = D/2, d sumbu kecil sekunder, H tinggi bidang fokus di atas panel, t tebal pusat primer, dan e fokus okuler. Semua panjang dalam mm.

| Besaran | Hubungan | 150/750 |
|---|---|---|
| Rasio fokus N | F/D | 5 |
| Kedalaman tepi parabola | r²/(4F) | 1,875 mm |
| Jarak sumbu ke fokus b | r + 25 + H | 145 mm |
| Vertex primer ke pantulan sekunder L | F − b | 605 mm |
| Kebutuhan sekunder pada sumbu, pendekatan | Db/F | 29 mm |
| Diameter bidang terang penuh, pendekatan | (Fd − Db)/(F − b) | 7,438 mm |
| Offset sekunder tiap arah, pendekatan | d/(4N) | 1,75 mm |
| Panjang sumbu besar elips | d√2 | 49,497 mm |
| Obstruksi linear dari sekunder | d/D | 23,33% |
| Pembesaran dan pupil keluar | F/e dan D/(F/e) | 30× dan 5 mm |
| Bidang pandang perkiraan | bidang semu / pembesaran | 1,67° untuk 50° |
| Estimasi jarak pemberat RA | massa tabung × lengan tabung / massa pemberat | 268 mm, asumsi 4 kg pada kedua sisi |

Posisi primer mengikuti z = (x² + y²)/(4F). Sinar sejajar datang dari +Z. Setiap sinar pantul primer dihubungkan ke titik fokus tak terlipat (0, 0, F). Persilangan garis ini dengan bidang z = L + x menghasilkan titik refleksi diagonal. Pantulan membawa sinar ke (b, 0, L). Diagram menggunakan berkas contoh. Bayangan spider, tepi kaca, aberasi, efek atmosfer dan transmisi tidak dihitung. Bentuk masif cermin pada layar hanya visualisasi. Garis fokus diukur pada muka pantul.

Pusat P01 berada di z₀ = −t − 33. Pusat P05 berada di z₁ = L − 46. Pusat P06 berada di L + 66. Ambil S = z₁ − z₀ dan p = r + 20. Jarak sudut titik pipa pada setiap kuadran adalah ±a di P01, lalu ±36,5° di P05, dengan a = maks(18°, arcsin(29/p)). Jarak lateral kedua pusat lubang adalah Δ = 2p sin((36,5° − a)/2). Sudut pipa θ = atan2(Δ, S). Panjang profil = S − 12. Panjang logam per pipa = (S − 12 − 7)/cos θ. Koreksi 12 mm berasal dari dua setengah tebal pelat dan 7 mm dari dua baji bagian dalam. Perubahan tipe sumbat, tinggi baji, tebal pelat atau ujung yang menonjol membuat rumus perlu disesuaikan.

Jarak 591,740 mm adalah keluaran geometri P1. Cek panjang dengan sumbat dan baji asli. Uji keseragaman semua pipa pada jig, tegak lurus kedua pelat dan fokus bintang sebelum memutuskan potongan akhir.

## Prasyarat dan keterbatasan

- Rentang masukan dan pembatas gabungan diterapkan di fungsi solve. Diameter 110–200 mm, fokus 450–1.250 mm, sumbu kecil 28–55 mm, H 40–80 mm. Minimum sumbu kecil ditambah cadangan geometris 0,5 mm. Komponen yang melampaui area efektif alas harus dibuat pada mesin yang lebih besar.
- Pembulatan dan toleransi benda fisik berbeda. Misalnya selisih 1 mm pada H mengubah L sebesar −1 mm pada F tetap. Kesalahan sudut diagonal 0,1° dapat mengubah arah pantulan sekitar 0,2°, setara sekitar 0,51 mm di bidang fokus untuk b = 145 mm. Ini contoh sensitivitas satu variabel dan bukan batas akurasi alat.
- Penilaian harga sebaiknya mengikuti pemasok setempat sesudah mengukur barang yang tersedia. Volume padat per bagian di Daftar.csv merupakan volume CAD. Untuk biaya filamen gunakan massa aktual dari slicer beserta infill, support, brim dan purging.
- Keseimbangan memakai dua massa titik. Batang, kopling, lentur, pergeseran pusat massa dan momen dinamis tidak dihitung. Satuan kg·mm menyatakan momen massa. Nilai ini tidak menjamin keamanan kepala.
- Lintang adalah masukan mekanis untuk poros polar. Studio tidak memerlukan lokasi GPS, tanggal atau efemeris. Langit 240× memakai hari sideris rata-rata 86.164,09 detik. Kecepatan tampilan dipengaruhi perangkat. Bintang latihan adalah target sintetis.

## Referensi optik, gerak dan keselamatan

1. [Nils Olof Carlin, FAQ about Collimating a Newtonian Telescope](https://atmsite.udjat.nl/contrib/Carlin/collimation/), pembahasan Error type 2, iluminasi dan offset sekunder.
2. [Newtonian reflector diagonal flat](https://www.optics.udjat.nl/newtonian.html), persamaan 75.2 untuk diameter medan teriluminasi.
3. [Celestron, Astronomy Glossary of Terms](https://www.celestron.com/blogs/knowledgebase/astronomy-glossary-of-terms), bagian Magnification, Exit Pupil dan Field of View.
4. [Sky-Watcher, EQM-35 Instruction Manual](https://inter-static.skywatcher.com/downloads/eqm-35_manual.pdf), bagian 2.1 dan 2.2 untuk prinsip penyeimbangan dan orientasi sumbu. Rujukan ini tidak menetapkan kesesuaian model EQ tertentu dengan P1 atau lintang pengguna.
5. [Celestron, Balancing an Equatorial Mount](https://www.celestron.com/blogs/knowledgebase/how-do-i-balance-my-telescope-on-an-equatorial-mount), prosedur RA dan DEC.
6. [United States Naval Observatory, Sidereal Time](https://aa.usno.navy.mil/data/siderealtime), kaitan waktu sideris rata-rata dengan rotasi.
7. [American Astronomical Society, Solar Filters for Optics](https://eclipse.aas.org/eye-safety/optics-filters), bahaya pengamatan Matahari melalui instrumen optik.

Berkas audit menyatakan jenis dan batas pengujian. Referensi tidak memvalidasi kekuatan atau performa mekanis rancangan P1.
