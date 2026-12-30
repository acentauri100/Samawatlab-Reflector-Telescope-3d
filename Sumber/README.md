# Kode sumber

HTML di tingkat teratas sudah lengkap. Folder ini hanya dibutuhkan untuk pengembangan.

Untuk membangun ulang di folder Sumber, instal dependensi dengan `npm install` lalu jalankan `npm run build`. Proses ini memakai Node.js dan folder Lisensi di direktori induk. Hasilnya menjadi index.html di dalam Sumber. Versi publik bawaan telah memuat Three.js, Manifold dan fflate secara lokal.

- model.js menghitung ukuran dan memeriksa rentang.
- parts.js menyusun operasi geometri dan ekspor OpenSCAD.
- bom.js mencatat komponen, pengikat dan urutan.
- files.js menulis STL, CSV, SVG, ZIP dan konfigurasi.
- plan.js membentuk proyeksi jalur optik.
- scene.js mengatur hierarki poros, tampilan, ekspor GLB dan kamera.
- main.js menautkan masukan dan simulasi ke model.
- page.html dan style.css membentuk antarmuka.
