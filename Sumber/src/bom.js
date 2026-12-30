import {fmt as n} from './model.js';
export function inventory(m,parts){
 let {F,r,R,D,L,b,t,d,u,p,rail,rod,theta,clip,H,mm,cw,arm,bal,baseH,W,ep,z0,z1,z2,pitch,pz,off,sag}=m;
 let out=[],ad=(id,name,count,size,use,kind='Beli',note='Logam')=>out.push({id,name,count,size,use,kind,note});
 ad('O01','Cermin primer parabola',1,'Ø'+n(D)+' · F '+n(F)+' · t pusat '+n(t),'Pemantul utama lapis depan. Jika yang diukur tebal tepi, kurangi kedalaman '+n(sag,3)+' mm untuk menduga tebal pusat. Ukur fokus aktual sebelum memotong pipa.','Beli','Optik');
 ad('O02','Cermin datar elips',1,n(d)+' × '+n(d*Math.SQRT2)+' · t '+n(u),'Cermin permukaan depan 45°. Geser pusat '+n(off)+' mm ke arah primer dan menjauhi focuser. Cek luas reflektif bersih dan bentuk tepi.','Beli','Optik');
 ad('O03','Okuler 1¼ inci',1,'Ø31,75 · fokus '+n(ep)+' mm','Pasang pada tabung geser. Periksa letak bidang fokus relatif bahu okuler. Mulai dengan okuler panjang, misalnya 25 mm.','Beli','Optik');
 ad('O04','Focuser pabrikan',1,'1¼″ · tinggi kerja '+n(H)+' · baut '+n(pitch)+' × '+n(pz),'Alternatif P10 dan P11. Pilih alas datar. Ukur lubang, langkah masuk dan keluar serta posisi bidang fokus dahulu.','Opsional','Pengganti');
 ad('O05','Pembidik titik merah',1,'Sepatu sesuai produk','Pasang dengan adaptor pilihan di luar sangkar. Sejajarkan ke objek malam yang sama dengan okuler. Tidak termasuk pola baut.','Opsional','Aksesori');
 ad('O06','Cheshire atau tutup kolimasi',1,'1¼″','Gunakan lingkar penanda pusat primer. Kolimasi kembali sesudah bongkar pasang.','Beli','Perkakas');
 ad('T01','Pipa rangka aluminium',8,'Ø10 / 8 × '+n(rod,3),'Potong tegak lurus. Kedua ujung menerima sumbat M5 rata. Samakan panjang setelah uji fokus. Tidak termasuk panjang kepala baut.','Potong','Aluminium');
 ad('T02','Profil tumpuan 2040',1,'40 × 20 × '+n(rail),'Dua alur sisi lebar dan lubang ujung berjarak 20 mm. Tap kedua ujung M5. Pasang pada y = −'+n(p)+' mm. Terima rel EQ atau sadel kayu.','Potong','Aluminium');
 ad('T03','Spacer sangkar depan',3,'Ø10 / 5 × 100','Pasang pada sudut 90°, 180° dan 270° di radius '+n(p)+' mm. Gunakan dengan batang ulir M4.','Potong','Aluminium');
 ad('T04','Selubung penahan cahaya',1,'±'+n(2*Math.PI*(R+3)+40,0)+' × '+n(rail,0),'Kain hitam elastis dengan tumpang tindih 40 mm. Sisakan akses rel. Jaga agar kain tidak masuk ke jalur sinar.','Opsional','Kain');
 ad('H01','Sumbat ujung berulir',16,'Ø8 sesuai ID aktual · M5 · L20','Gunakan sumbat logam rata tanpa bibir, dikunci mekanis. Uji tarik dan puntir tiap ujung. Hindari mengandalkan perekat saja.');
 ad('H02','Baut pengunci pipa',16,'M5 × 30 + ring Ø10 t1','Melewati dua P09 dan satu pelat. Kedalaman efektif sekitar 10 mm ke H01. Pastikan tidak mentok.');
 ad('H03','Baut ujung profil',4,'M5 × 25 + ring','Dua tiap ujung T02. Cek tap dan lubang inti pada profil yang dibeli.');
 ad('H04','Set kolimasi primer',3,'M4 × 45 + pegas OD10 × 18 bebas','Baut dari atas P02, tinggi kepala ≤4. Pegas terpasang 12 mm. Ring dan mur putar di belakang P01. Pilih pegas yang tidak rapat penuh saat dikompresi dan uji pra-tekan.');
 ad('H05','Baut klip dan mur kunci',6,'M3 × '+5*Math.ceil((clip+4+9+6)/5)+' + ring','Dua per P03 dan P04. Cek panjang sisa terhadap P01. Potong ujung yang terlalu panjang.');
 ad('H06','Bantalan primer',3,'Ø12 × 6 + 3 bantalan lateral','Tumpuan belakang setinggi 6 mm saat terbebani. Tambahkan lapis lateral sesuai celah, tanpa menjepit.','Beli','Elastomer stabil');
 ad('H07','Batang ulir sangkar',3,'M4 × 140 · 6 mur kunci + 6 ring','Melintasi P05, T03 dan P06. Kencangkan bergantian.');
 ad('H08','Baut panel radial',4,'M4 × 22 + ring','Dua dari masing-masing cincin ke ujung P07. Lubang pilot ditap setelah cetak, periksa daya cengkeram.');
 ad('H09','Sekrup diagonal',1,'1 M4 × 35 tarik + 3 M3 × 30 dorong','M4 dan ring melewati spider ke P08. Tiga M3 pada hub mengatur kemiringan. Celah awal hub 10 mm.');
 ad('H10','Perekat & tali pengaman',1,'3 titik RTV netral · jarak 1,5','Pilih produk yang dinyatakan cocok untuk bahan cermin. Ikuti waktu pengerasan. Tambahkan pengaman sekunder terpisah dan uji di atas bantalan.','Beli','Sesuai kaca');
 ad('H11','Baut flensa focuser',4,'M4 × 25 + 4 mur kunci & ring','Kencangkan P10 ke P07. Periksa sisa panjang dan pastikan tidak masuk ke bukaan.');
 ad('H12','Sekrup pengunci nilon',2,'M4 × 10 dan M4 × 12','Tap pilot pada P10 dan P11. Sekrup mengunci tabung geser dan okuler. Uji supaya tidak terlepas.','Beli','Nilon');
 ad('H13','Pengunci sumbat pipa',16,'Pin melintang Ø2 × 10','Pasang rata melintasi pipa dan sumbat di 16 mm dari ujung. Verifikasi kedalaman ulir dan izin pengeboran dari pemasok sumbat.','Beli','Baja');
 ad('E01','Tripod & pengaku',1,'Contoh tinggi 630 · bentang kaki R390','Gunakan satu set dengan kepala EQ, pengikat pusat dan penahan bukaan kaki. Pastikan kaki tidak menghalangi beban saat lintang rendah.','Beli','Paket EQ');
 ad('E02','Dasar penyetel lintang',1,'Contoh Ø138 · sudut '+n(Math.abs(m.lat))+'°','Komponen kepala EQ. Arahkan poros ke kutub langit '+(m.lat<0?'selatan':'utara')+'. Periksa rentang lintang sebelum membeli.','Beli','Paket EQ');
 ad('E03','Unit sumbu RA',1,'Selubung ilustratif Ø98 × 156','Poros polar, bantalan, pengunci dan penggerak halus. Gunakan unit logam berkapasitas sesuai, beserta E02 dan E04.','Beli','Paket EQ');
 ad('E04','Unit sumbu DEC',1,'Selubung ilustratif Ø106 × 182','Sumbu deklinasi tegak lurus RA. Ujung atas ke sadel dan ujung bawah ke batang pemberat.','Beli','Paket EQ');
 ad('E05','Sadel penjepit EQ',1,'Untuk rel sekitar 44 mm','Cocokkan profil rahang dengan E06 secara fisik. Kencangkan pengunci dan penahan lepas.','Beli','Paket EQ');
 ad('E06','Rel dovetail logam',1,'Contoh 210 × 44 × 15','Pilih rel cocok dengan sadel, cek bidang datar dan pola 20 × 110 mm terhadap T02. Pakai adaptor logam bila berbeda.','Beli','Antarmuka EQ');
 ad('E07','Batang pemberat & stopper',1,'Contoh Ø20 · pusat 145–345 dari RA','Gunakan bawaan kepala EQ, lengkap baut pengaman ujung. Jangan pernah melepas stopper saat beban bisa jatuh.','Beli','Paket EQ');
 ad('E08','Pemberat geser',1,n(cw)+' kg · lubang sesuai E07','Contoh beban awal. Lengan teleskop '+n(arm)+' mm, estimasi pusat beban '+n(bal)+' mm dari RA. Uji seimbang dengan seluruh aksesori.','Beli','Paket EQ');
 ad('E09','Baut rel dan T-nut',4,'M5 sesuai alur · pola 20 × 110','Pilih panjang dari tebal alas rel dan kedalaman T-nut. Gunakan baut tanam rata, penahan ujung dan pengaman sekunder.','Beli','Antarmuka EQ');
 ad('D06','Set poros Dobson',1,'2 M10 × 55 + 1 M10 × 55','Dua poros ketinggian dan satu azimut. Tambah washer lebar, mur kunci, dua ring gesek PTFE t4, tiga pad Ø22 × 4, tiga kaki t18.','Beli','Khusus Dobson');
 ad('D07','Pengikat sadel & siku',1,'4 T-nut M5, 4 baut, ≥8 siku 20 × 20','Pilih baut sesuai kedalaman T-nut. Bor mengikuti siku aktual. Tambah penguat segitiga, ring dan pengunci mur.','Beli','Khusus Dobson');
 return [...out,...parts]
}
export const stepsOTA=[
 ['Sel primer','P02','Pasang tiga bantalan dan baut penyetel pada sel. Uji diameter memakai replika ringan. Tambahkan pilar dan klip tanpa menekan kaca.'],
 ['Pelat dan pegas','P01','Hubungkan sel ke pelat belakang melalui tiga pegas. Atur celah awal 12 mm secara merata.'],
 ['Profil dan delapan pipa','T01','Pasang profil 2040. Cocokkan ring baji dengan arah pipa, lalu kencangkan sambungan secara bersilang.'],
 ['Sangkar atas','P05','Hubungkan ujung pipa serta profil ke cincin bawah. Pasang tiga spacer, panel focuser dan cincin spider.'],
 ['Cermin diagonal','O02','Uji penahan dengan beban tiruan. Pasang diagonal 45° beserta tali pengaman. Atur offset dan kemiringan melalui hub.'],
 ['Focuser & okuler','P10','Pasang rumah, tabung geser dan pengunci nilon. Cek jangkauan fokus pada objek astronomi sebelum menetapkan panjang akhir.']
];
export const eqSteps=[
 ['Tripod dan lintang','E01','Lebarkan kaki, kunci pengaku dan pasang kepala. Arahkan sumbu polar ke kutub yang sesuai belahan bumi.'],
 ['Poros dan sadel','E03','Kenali sumbu RA dan DEC pada kepala jadi. Kunci keduanya. Pemisahan di layar untuk belajar, jangan membongkar bantalan pabrikan.'],
 ['Pemberat','E08','Arahkan batang ke bawah. Tahan pemberat, kunci dekat kepala dan pasang kembali stopper sebelum memuat teleskop.'],
 ['Gabungkan & seimbangkan','E06','Kunci rel ke profil lalu ke sadel. Tahan beban dan seimbangkan satu sumbu pada satu waktu. Geser rel untuk DEC dan beban untuk RA.']
];
export const dobSteps=[
 ['Alas berputar','D04','Pasang kaki, tiga pad PTFE dan poros azimut. Atur tekanan mur sampai lancar dan stabil.'],
 ['Rocker','D03','Pasang kedua tiang sejajar dan tegak. Kuatkan pangkal dengan siku dan pengaku.'],
 ['Sadel kayu','D01','Pasang dasar dan pipi sadel ke profil dengan T-nut. Lepaskan rel EQ dahulu.'],
 ['Poros ketinggian','D06','Pasang dua baut poros dan ring gesek. Uji keseimbangan, gerak ke zenit serta celah belakang dengan beban tiruan.']
];
