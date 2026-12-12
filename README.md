# Undangan Pernikahan Gea & Fitrah

Next.js (App Router) · React · TypeScript · Tailwind CSS · Motion for React · Supabase (khusus ucapan) · Vercel.
Tidak ada halaman admin. Ucapan dikelola lewat dashboard Supabase.

## Memperbarui situs yang sudah online (GitHub + Vercel)

1. Di komputer, buka folder proyek lama. Hapus isinya **kecuali** `.git`, `.env.local`, dan `node_modules`.
2. Salin seluruh isi folder `undangan` dari zip ke folder proyek itu.
3. Jalankan:
   ```bash
   npm install
   npm run build          # opsional: memastikan tidak ada error sebelum diunggah
   git add -A
   git commit -m "Update undangan: desain terbaru, detik hitung mundur, lagu penuh dari awal"
   git push origin main
   ```
4. Vercel otomatis membangun ulang setelah `git push`. Pantau di vercel.com → proyek → **Deployments**.

Hanya mengganti lagu:

```bash
git add public/audio/satu-shaf-di-belakangku.mp3
git commit -m "Ganti lagu undangan dengan versi penuh"
git push origin main
```

Variabel environment di Vercel tidak perlu diubah. Kunci Supabase boleh tetap memakai nama lama `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
atau diganti ke nama baru `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dengan nilai yang sama (jika diganti, redeploy).

## Menjalankan di komputer

Butuh Node.js versi LTS (nodejs.org). Di folder proyek:

```bash
npm install
cp .env.example .env.local   # isi kunci Supabase (boleh kosong dulu untuk melihat tampilan)
npm run dev                  # http://localhost:3000
```

Pemeriksaan sebelum deploy: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Panduan Supabase (khusus ucapan)

Nama menu bisa sedikit berbeda karena Supabase sering memperbarui dashboard-nya.

1. Buka supabase.com, klik **Start your project**, lalu masuk dengan GitHub atau email.
2. Jika belum punya Organization, Supabase meminta Anda membuatnya: beri nama (bebas), tipe **Personal**, paket **Free**.
3. Klik **New project**, lalu isi:
   - **Project name**: misalnya `undangan-gea-fitrah`.
   - **Database password**: klik **Generate a password**, lalu simpan di tempat aman.
   - **Region**: pilih yang terdekat dengan tamu, misalnya **Southeast Asia (Singapore)**.
   - Klik **Create new project** dan tunggu 1 sampai 2 menit sampai project siap.
4. Buat tabel ucapan: menu **SQL Editor** → **New query** → tempel seluruh isi file `supabase/schema.sql` → **Run**.
   Hasilnya "Success". Cek di **Table Editor**: tabel `wishes` muncul dengan label RLS aktif.
5. Ambil dua nilai yang dibutuhkan situs:
   - Klik tombol **Connect** di bagian atas halaman project. Di sana ada **Project URL** (`https://xxxx.supabase.co`) dan **publishable key** (diawali `sb_publishable_`).
   - Atau lewat **Project Settings → API Keys**: salin **Publishable key**. Jangan pernah memakai **secret key**.
6. Di folder proyek, salin `.env.example` menjadi `.env.local`, lalu isi:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   Jalankan ulang `npm run dev` supaya nilai baru terbaca.
7. Uji: kirim satu ucapan dari situs. Ucapan muncul di daftar bawah formulir dan di **Table Editor → wishes**.
8. Menghapus ucapan yang tidak pantas: **Table Editor → wishes**, pilih barisnya, lalu hapus.

Keamanan: kunci publishable memang boleh publik. Pengunjung hanya bisa membaca dan menambah ucapan, tidak bisa mengubah atau menghapus (diatur Row Level Security di `schema.sql`).

Catatan paket Free: project dijeda otomatis jika tidak ada aktivitas sekitar satu minggu. Kalau dijeda, ucapan gagal terkirim sampai project dipulihkan lewat tombol **Restore project** di dashboard. Sebelum hari-H, buka dashboard atau kirim satu ucapan uji untuk memastikan project aktif.

## Panduan GitHub dan Vercel (pertama kali)

Vercel paket Hobby gratis untuk pemakaian pribadi dan non-komersial.

### A. Unggah proyek ke GitHub

1. Buat akun di github.com (jika belum), lalu **New repository**. Nama misalnya `undangan-gea-fitrah`, boleh Private. Jangan centang "Add a README".
2. Pasang Git (git-scm.com). Di folder proyek, jalankan:
   ```bash
   git init
   git add .
   git commit -m "undangan pernikahan"
   git branch -M main
   git remote add origin https://github.com/USERNAME/undangan-gea-fitrah.git
   git push -u origin main
   ```
   Ganti `USERNAME` dengan nama akun GitHub Anda. File `.env.local` tidak ikut terunggah karena sudah masuk `.gitignore`.

### B. Deploy di Vercel

1. Buka vercel.com, pilih **Sign Up**, lalu **Continue with GitHub** dan izinkan aksesnya.
2. Klik **Add New… → Project**. Di **Import Git Repository**, pilih repo `undangan-gea-fitrah`.
   Untuk repo Private, klik pengaturan akses GitHub dan izinkan Vercel membaca repo itu.
3. Framework Preset terisi **Next.js** otomatis. Biarkan pengaturan build apa adanya.
4. Buka bagian **Environment Variables**, lalu tambahkan tiga variabel (nilainya sama dengan `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (isi sementara `https://example.com`, diganti di langkah 6)
5. Klik **Deploy** dan tunggu build selesai. Vercel memberi alamat seperti `undangan-gea-fitrah.vercel.app`.
6. Isi alamat sebenarnya: **Settings → Environment Variables**, ubah `NEXT_PUBLIC_SITE_URL` menjadi alamat itu.
   Variabel `NEXT_PUBLIC_*` ikut tertanam saat build, jadi lanjutkan ke **Deployments**, klik menu titik tiga pada deploy terbaru, lalu **Redeploy**.
7. Buka alamatnya di HP, buka amplop, dan kirim satu ucapan uji.
8. Domain sendiri (opsional): **Settings → Domains → Add**, lalu ikuti petunjuk DNS yang ditampilkan.
9. Setiap perubahan berikutnya: lihat bagian "Memperbarui situs yang sudah online" di atas.

### C. Alternatif tanpa GitHub (Vercel CLI)

```bash
npm i -g vercel
vercel login
vercel                          # jawab pertanyaan, pilih proyek baru
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
vercel env add NEXT_PUBLIC_SITE_URL
vercel --prod
```

### Jika ada masalah

- Formulir menampilkan "Fitur ucapan belum aktif": variabel Supabase belum terisi atau deploy belum diulang setelah mengisinya.
- "Ucapan gagal dikirim": `supabase/schema.sql` belum dijalankan, kunci salah, atau project Supabase sedang dijeda.
- Build gagal di Vercel: buka log di halaman deploy, lalu jalankan `npm run build` di komputer untuk melihat pesan yang sama.
- Pratinjau tautan di WhatsApp masih menampilkan localhost: `NEXT_PUBLIC_SITE_URL` belum diganti atau belum di-redeploy.
- Peringatan hydration di console dev yang menyebut `bis_skin_checked` atau `bis_register` berasal dari ekstensi browser (misalnya Bitdefender), bukan dari kode.

## Lagu

Lagu adalah versi penuh dari awal sampai akhir (±5 menit 55 detik, 5,7 MB), dengan sisa hening di ujung akhir dipotong supaya pengulangannya mulus.
Berkas ini baru diunduh setelah amplop dibuka. Untuk membuat ulang dari berkas asli:

```bash
ffmpeg -i asli.mp3 -to 355.25 -af "afade=t=in:st=0:d=0.05,afade=t=out:st=355:d=0.25" -c:a libmp3lame -b:a 128k public/audio/satu-shaf-di-belakangku.mp3
```

Untuk memulai dari bagian sebelum reff saja, tambahkan `-ss 34.20` sebelum `-i` (reff masuk di menit 0:42).

## Cara desain Canva dipakai

Seluruh halaman dibangun dari satu kanvas desain (lebar 360) berisi semua lapisan Canva pada urutan tumpukan aslinya: latar polos,
gambar (bunga, amplop, kalender, foto, kartu), dan bagian vektor (bingkai, renda, teks) yang diambil langsung dari SVG Canva
pada resolusi 4x, sehingga font dan bentuknya sama dengan Canva. Koordinatnya ada di `lib/layout.ts` (dibuat otomatis).
Teks desain berupa gambar, tetapi tetap tersedia untuk pembaca layar dan mesin pencari lewat teks tersembunyi di `components/Page.tsx`.
Mengubah desain atau kata-katanya berarti mengekspor ulang SVG dan PNG dari Canva, lalu aset dibuat ulang.

Teks hidup (Cormorant Garamond): angka hitung mundur, kolom ucapan, daftar ucapan, tombol "Salin no. rekening", dan tombol salin alamat.

## Mengubah data

`lib/config.ts` berisi: waktu hitung mundur (24 Desember 2026, 08.00 WIB), jadwal, nomor rekening (untuk tombol salin),
teks alamat rumah (untuk tombol salin), tautan Google Maps, dan lagu. Tampilan teks tetap berasal dari gambar desain,
jadi kalau angka rekening atau alamat berubah, ubah di Canva dan di `lib/config.ts`.

Yang perlu dicek:

1. **Rekening dan alamat** di `lib/config.ts` dibaca dari desain Canva. Pastikan sama persis dengan yang tampil di kartu.
2. **Label alamat.** Pada desain, "Gea house" berisi alamat Majalengka dan "Fitrah house" berisi alamat Depok. Pastikan tidak tertukar.

## Struktur

- `components/Cover.tsx`: amplop dan animasi pembukaan. `components/Invitation.tsx`: alur buka amplop dan musik.
- `components/Page.tsx`: seluruh halaman. `components/page/*`: kartu nama yang naik dari amplop, hitung mundur, tombol salin dan Maps, formulir ucapan, daftar ucapan.
- `components/ui/stage.tsx`: penempatan lapisan memakai koordinat desain agar skalanya mengikuti lebar layar.
- `lib/config.ts`, `lib/layout.ts`, `lib/supabase.ts`, `lib/wishes.ts`, `supabase/schema.sql`.
