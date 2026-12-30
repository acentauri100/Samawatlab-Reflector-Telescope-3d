# Panduan bengkel · Newton P1

Proyek Muhammad Thoyfur / SamawatLab. Ukuran berikut berlaku untuk profil 150/750 bawaan. Setiap perubahan pada cermin, bidang fokus dan profil memerlukan ekspor baru. Catat ukuran aktual sebelum memotong. Angka hasil hitung hingga tiga desimal menunjukkan posisi nominal.

## 1. Beli bertahap

| Urutan | Kode | Yang disiapkan | Periksa sebelum membeli atau memotong |
|---|---|---|---|
| 1 | O01–O03, O06 | Cermin utama parabola 150 mm dengan fokus 750 mm, cermin datar lapis depan sumbu kecil 35 mm, okuler 25 mm dan alat kolimasi | Sepasang optik dari teleskop donor dapat digunakan. Periksa kondisi lapisan, bentuk permukaan, tebal, diameter optik bersih dan fokus aktual. |
| 2 | P12, P07, P10, P11 | Kupon, panel dan focuser geser manual | Coba dengan barrel okuler asli. Jika memakai O04, ukur dahulu tinggi dari pelat, bukaan, langkah fokus dan jarak keempat baut. |
| 3 | T01–T03, H01–H13 | Profil, pipa, ujung logam, ring, baut, mur, bantalan dan pengaman | Periksa ukuran dalam pipa. Siapkan satu ujung beserta baji. Uji apakah bisa dikunci dan dilepas tanpa merusak pipa. |
| 4 | P01–P09 | Sangkar, dudukan optik dan pengikat | Validasi fokus dengan ukuran sementara. P07 sudah dihitung pada langkah 2 dan cukup satu buah. |
| 5 | D atau E | Pilih salah satu dudukan | Dobsonian memakai multipleks dan pengikat yang relatif mudah dibuat. Kepala EQ manual dapat dibeli satu paket bekas bersama tripod, batang dan pemberat. Pastikan paket mendukung lintang dan massa Anda. |

Tidak semua baris pada CSV perlu dibeli. O05 dan T04 bersifat opsional. O04 menggantikan P10, P11 dan pengunci H12 bila memakai unit lengkap. Sesuaikan H11 dengan tebal flensa aktual. E01–E05 dan E07–E08 sering dijual dalam satu paket. Periksa isi sebelum menambah barang. Bobot 4 kg adalah contoh masukan simulasi, belum ada hasil timbangan.

**Alat bengkel** meliputi jangka sorong, penggaris baja, siku, jig penahan, gergaji pipa, kikir, bor dengan ragum, tap dan kunci M3/M4/M5, kunci pas, kacamata kerja, printer FDM dan slicer. Kerjakan pengeboran dan pengikiran tanpa optik di meja. Hilangkan geram sebelum memasang kaca.

## 2. Periksa bidang fokus terlebih dahulu

Pusat permukaan optik cermin primer berada di z = 0. Langit di +Z. Okuler mengarah ke +X. Profil tumpuan menghadap −Y. Sudut pada pelat dihitung dari +X menuju +Y, dilihat dari mulut teleskop ke primer.

| Referensi | Posisi nominal |
|---|---|
| Belakang primer | z = −18 mm. Bila ketebalan diukur di tepi, koreksi kedalaman parabola 1,875 mm untuk cermin dengan belakang datar. |
| Tengah ketebalan P01, P02 | −51 dan −28,5 mm |
| Tengah ketebalan P05, P06 | +559 dan +671 mm |
| Pantulan pada diagonal | x = 0, z = 605 mm |
| Pusat elips 45° | x = −1,75 dan z = 603,25 mm |
| Muka luar panel P07 | x = 100 mm, lubang berpusat di z = 605 mm |
| Bidang fokus nominal | x = 145 mm, z = 605 mm |
| Jarak antara permukaan dalam P01 dan P05 | 598 mm |
| Panjang logam tiap pipa T01 | 591,740 mm untuk sumbat rata, baji 3,5 mm pada tiap ujung dan kemiringan 2,866° |

Ukur H dari muka luar panel sampai **bidang fokus**, termasuk posisi diafragma medan okuler terhadap bahunya. Rancangan mengambil H = 45 mm pada posisi tengah. Nilai ini tidak selalu sama dengan tinggi bodi focuser.

Uji lebih dahulu pada rangka sementara yang terkunci. Arahkan pada bintang terang pada malam hari, gunakan okuler panjang dan periksa apakah fokus didapat dekat pertengahan langkah. Objek darat dekat memindahkan bidang fokus. Untuk fokus yang baru tercapai ketika okuler ditarik keluar 4 mm dari posisi tengah, masukkan fokus primer yang telah diverifikasi dan periksa datum. Jika semua datum lain benar, jarak primer ke diagonal perlu **ditambah sekitar 4 mm** untuk membawa bidang fokus masuk. Gunakan jig untuk mencoba koreksi sebelum memotong ulang. Jangan menggeser satu pipa saja. Verifikasi ulang semua okuler yang akan digunakan.

## 3. Cetak dan uji

1. Gunakan skala 100% dalam mm. P01, P05 dan P06 berdiameter 210 mm. Alas nominal 220 × 220 mm memberi margin 5 mm pada setiap sisi, sebelum brim, klip dan area terlarang printer. Ukur area efektif. Jangan mengecilkan seluruh komponen untuk memaksakan muat.
2. Cetak P12 berukuran 92 × 50 × 6 mm. Periksa sumbu X dan Y, lubang 3,5 / 4,6 / 5,8 mm serta lubang 32,20 dan 40,45 mm. Coba baut, barrel dan tabung. Kelonggaran geser awal 0,45 mm adalah selisih diameter. Atur kompensasi lubang di slicer dan ulangi kupon bila perlu.
3. Bahan percobaan dapat memakai PETG atau ASA. Gunakan profil pabrikan filamen. Untuk nosel 0,4 mm, lapisan 0,2 mm dan 4–6 perimeter adalah titik awal percobaan. Periksa jalur sempit bilah spider di slicer, kekakuan pelat dan arah beban terhadap lapisan. Nilai kekuatan akhir perlu diuji. Periksa risiko deformasi dalam panas.
4. Letakkan pelat datar. P09 memakai muka rata di alas. Balik P11 agar bibir lebih lebar menumpu alas. Tinjau dukungan di P08 dan lubang melintang P07. Gunakan ulir dengan tap pada pilot sesuai bahan. Jika ulir mudah dol, ubah rancangan untuk insert logam sesuai spesifikasi insert sebelum dipakai. Jangan memaksakan insert pada pilot tap.
5. Susun tiruan primer dan diagonal dengan massa serupa di atas meja beralas lunak. Uji mur pengunci, benturan, kerataan dan perubahan bentuk pada berbagai arah. Hentikan bila ada retakan, selip, deformasi menetap atau pengunci longgar.

## 4. Sel primer

- P01 adalah pelat tetap. P02 mengambang di atas tiga pegas. Hadapkan sisi rata P02 ke profil T02. Garis datar berada pada y = −83 mm, berjarak nominal 2 mm dari muka profil. Pastikan posisi tengah tidak bergeser saat penyetelan.
- Tiga baut M4 × 45 masuk dari muka atas P02 pada radius 54 mm dengan sudut 60°, 180°, 300°. Tinggi kepala maksimum 4 mm, lalu pasang pegas di antara pelat, teruskan melewati P01 dan pasang ring serta mur penyetel di belakang. Jarak awal antarpelat 12 mm. Pastikan batang baut tidak ikut berputar dan pegas tetap tertekan tanpa rapat penuh di sepanjang penyetelan.
- Tempatkan tiga bantalan Ø12 pada radius 30 mm di 0°, 120°, 240°. Tinggi setelah terbebani 6 mm. Pastikan belakang kaca bebas dari kepala baut. Pilihan tiga titik ini harus diperiksa lagi untuk cermin tipis atau diameter lain.
- Gunakan tiga pilar P03 dengan dua baut M3 per pilar. P04 mengarah ke dalam. Sisakan celah nominal 0,65 mm dari permukaan tepi kaca ke bawah klip. Tambah pelapis lateral bila perlu. Jangan menjepit kaca. Potong sisa ulir H05 bila mengurangi ruang penyetelan. Tahan unit kaca dengan pengaman mekanis yang sudah diuji sebelum mengubah orientasi.

## 5. Rangka dan sangkar depan

1. Profil 2040 memiliki dua lubang ujung berjarak 20 mm pada x = ±10, y = −95 mm. Pastikan lubang inti sesuai tap M5. Permukaan profil berada di z = −45 dan +553 mm. Jangan menyambung profil dengan lem sebagai penahan utama.
2. Gunakan delapan pipa aluminium Ø10 luar dan Ø8 dalam. Sumbat logam M5 sepanjang 20 mm harus rata dengan ujung pipa. Periksa kedalaman ulir efektif. Bila sumbat mendukung, pasang pin mekanis melintang Ø2 sekitar 16 mm dari ujung, di luar daerah masuk baut. Uji sambungan terhadap tarikan, goyangan, dan puntiran sebelum menggandakan.
3. Ikuti nomor ujung di Koordinat.csv. Di setiap sambungan, urutannya dari luar adalah kepala M5, ring logam, baji P09 luar, pelat, baji P09 dalam, lalu ujung pipa. Kedua sisi datar menempel pelat. Putar baji sampai lubangnya searah dengan pipa. Setelah baut dimasukkan tanpa paksaan, kencangkan bergantian. Diperlukan 2 baji × 2 ujung × 8 pipa.
4. P05 dan P06 dihubungkan tiga spacer T03 sepanjang 100 mm beserta tiga batang ulir M4. Pasang panel P07 di sisi +X. Pusat lubang berjarak 40 mm dari tepi yang menghadap primer dan 60 mm dari tepi yang menghadap langit. Empat baut H08 masuk melalui cincin ke ujung panel, masing-masing pada y = ±16 mm.
5. Pusat P06 membawa tiga pilot M3 dan satu lubang M4. Hubungkan P08 dengan baut tarik tengah. Gunakan tiga sekrup dorong untuk setelan 45°. Cek arah bidang miring dan tambahkan tali pengaman independen yang tetap menahan unit jika sambungan utama gagal. Ikuti spesifikasi pemasok cermin mengenai perekat dan waktu pengerasan. Jangan memuatnya sebelum benar-benar mengeras.
6. Pasang P10 dengan pola nominal 52 × 54 mm ke P07. Pasang P11 dari luar, kunci gesernya, masukkan okuler, lalu kencangkan sekrup nilon secukupnya. Periksa bahwa barrel dan tabung geser tidak masuk ke bukaan primer saat digeser penuh.

## 6. Pilih dudukan

### Dudukan kayu Dobsonian

Gunakan pola D01–D05 pada multipleks 12 mm. Ekspor SVG memakai garis tengah lintasan. Ukur garis uji 100 mm dan tambahkan kompensasi lebar potong sesuai proses. Pola hanya mencantumkan lubang utama. Posisikan pengikat siku menurut komponen logam yang dibeli.

1. D05 berada di bawah. Pasang tiga kaki pada radius 141 mm, tiga bantalan PTFE di sisi atas, kemudian D04 dan poros M10 pusat. Kepala baut dan mur harus bebas meja.
2. Dua tiang D03 berdiri di atas D04 dengan bidang tengah x = ±137 mm. Ketinggian poros 360 mm dari atas D04. Tambah pengaku dan siku pada kedua sisi. Bor kedua tiang bersama agar poros sejajar.
3. Lepas rel E06. Kencangkan D01 ke profil 2040 menggunakan empat T-nut, susunan 20 × 110 mm, berpusat di titik seimbang yang diukur. Dua pipi D02 berada pada x = ±121 mm dan tumpuannya 105 mm dari atas D01. Gunakan penguat logam.
4. Sisipkan ring gesek 4 mm pada tiap sisi antara D02 dan D03. Pasang dua poros M10 terpisah. Periksa mur, kabel dan tabung saat alat bergerak dari horizontal ke zenit. Bila panjang berubah, periksa tinggi D03 dari ekspor terkini. Jangan memakai dudukan yang terangkat atau terguling saat diberi beban tiruan.

### Ekuatorial Jerman

E01–E09 adalah peta komponen untuk mengidentifikasi dan membeli unit yang serasi. Poros, kopling, bantalan, penggerak dan pengaman internal tidak didesain untuk fabrikasi. Ikuti instruksi pabrikan unit yang dibeli.

1. Timbang tabung dengan okuler, pembidik, selubung, rel dan semua aksesori. Pastikan kapasitas visual, panjang lengan, rentang lintang dan ruang ayun pemberat sesuai. Lintang −7° memerlukan kepala yang memang bisa bekerja pada 7° menghadap selatan sejati. Tidak semua kepala EQ bisa mencapai sudut ini.
2. Pasang tripod, pengaku dan kepala logam. Pastikan kunci RA dan DEC bekerja. Arahkan batang ke bawah. Tahan beban, pasang pemberat dekat kepala, kunci, lalu pasang stopper pengaman. Jangan menggunakan batang cetak.
3. Kencangkan rel aluminium ke profil. Ukuran 210 × 44 × 15 mm, pola 20 × 110 mm dan bentuk rahang pada layar adalah contoh. Ukur profil kedua sisi dovetail dan lubang pemasangannya. Cek baut rata serta penahan lepas. Tambah adaptor logam jika diperlukan.
4. Dengan satu tangan atau bantuan orang lain menopang tabung, pasang dan kunci sadel. Seimbangkan satu sumbu pada satu waktu sambil mengunci sumbu lainnya. Untuk DEC geser rel. Untuk RA geser pemberat di batang. Jangan lepaskan penopang sampai gerak terkendali. Periksa sapuan sepanjang arah yang akan dipakai.
5. Bongkar dengan menyangga tabung dan mengunci kedua sumbu. Lepaskan tabung sebelum pemberat. Tahan pemberat saat membuka stopper. Ikuti manual alat bila urutan khususnya berbeda.

## 7. Kolimasi dan pencatatan

Gunakan tutup kolimasi atau Cheshire. Periksa terlebih dahulu tanda pusat primer. Posisikan diagonal agar tampak bundar dan terpusat di bawah focuser. Atur kemiringannya hingga sumbu focuser menuju tanda pusat primer. Lalu setel tiga mur primer sampai pantulan acuan Cheshire dan tanda pusat selaras. Periksa kembali pada beberapa ketinggian. Pada malam hari pusatkan bintang, periksa fokus masuk dan keluar, lalu periksa pergeseran saat tabung dimiringkan. Ulangi sesudah setiap bongkar pasang.

Catat diameter dan fokus primer aktual, tebal pusat dan tepi, H untuk tiap okuler, panjang delapan pipa, celah klip, massa total, titik seimbang, tinggi pemberat, dan perubahan kolimasi menurut arah. Tunda pemakaian bila terlihat kelonggaran, deformasi atau komponen pengaman gagal.

**Jangan arahkan teleskop terbuka ini atau pembidiknya ke Matahari.** Gunakan untuk langit malam. Rujukan prinsip dan keselamatan ada di [Acuan](Acuan.md).
