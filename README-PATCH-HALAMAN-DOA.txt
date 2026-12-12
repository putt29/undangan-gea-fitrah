PATCH AMPLOP PEMBUKA — UNDANGAN GEA & FITRAH

Tujuan:
- Saat amplop dibuka, halaman yang keluar adalah halaman doa pembuka dari desain SVG terbaru.
- Mengganti kartu nama mempelai yang sebelumnya keluar dari amplop.
- Halaman doa menggunakan elemen dari halaman pertama desain terbaru: bunga, basmalah,
  kutipan QS. Ar-Rum: 21, dan ornamen inisial G&F di bagian bawah.
- Animasi buka amplop tetap dipertahankan; halaman dibuat lebih lebar/tinggi agar terlihat
  seperti lembar halaman undangan, bukan kartu nama kecil.

File yang diganti/ditambahkan:
1. components/Cover.tsx
2. public/img/opening-prayer.webp (aset baru, hasil crop resolusi 2x dari desain SVG terbaru)

Cara memasang:
Ekstrak isi ZIP ke folder utama project `undangan` (folder yang berisi package.json),
izinkan Cover.tsx ditimpa, dan biarkan aset baru berada di public/img/.

Patch ini hanya mengubah isi lembar yang keluar dari amplop dan ukuran geraknya.
Tidak mengubah form ucapan, koneksi Supabase, lagu, konfigurasi Netlify, atau desain halaman
undangan setelah sampul dibuka.
