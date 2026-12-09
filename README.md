# Undangan Pernikahan Gea & Fitrah

Next.js (App Router) · React · TypeScript · Tailwind CSS · Motion for React · Supabase (khusus ucapan) · Vercel.
Tidak ada halaman admin. Ucapan dikelola lewat dashboard Supabase.

> **Versi sementara.** Cover (segel), bingkai Our Story, serta bagian Wedding Gift (alamat dan dua kartu rekening) masih memakai
> desain lama. Desain Canva sudah direvisi, jadi bagian itu menunggu ekspor SVG dan PNG terbaru. Angka rekening pada gambar
> kartu juga masih versi lama. Jangan dipakai sebagai versi final.

## Menjalankan di komputer

Butuh Node.js versi LTS (nodejs.org). Di folder proyek:

```bash
npm install
cp .env.example .env.local   # isi kunci Supabase (boleh kosong dulu untuk melihat tampilan)
npm run dev                  # http://localhost:3000
```

Pemeriksaan sebelum deploy: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Pratinjau di Netlify

Untuk Deploy Preview yang terhubung ke pull request, push branch ke GitHub dan buka pull request ke `main`. Netlify membangun pratinjaunya dari GitHub.

Untuk draf tanpa pull request, push commit yang ingin diuji ke repositori GitHub yang terhubung. Dari checkout commit tersebut, jalankan perintah ini dengan Netlify CLI yang sudah login dan mendukung `--remote`:

```bash
npm run deploy:preview -- --site weddding-gea-fitrah
```

Perintah ini membangun commit di Netlify, bukan file lokal yang belum di-commit atau di-push, dan tidak memublikasikannya ke situs produksi. Gunakan alur ini jika `netlify deploy` lokal gagal pada tahap `Uploading blobs` dengan `MissingBlobsEnvironmentError`: hasil build Next.js sudah dibuat, tetapi pengunggah lokal tidak memiliki konteks Netlify Blobs yang diperlukan.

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

## Panduan GitHub dan Vercel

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
9. Setiap perubahan berikutnya: `git add .`, `git commit -m "..."`, `git push`. Vercel otomatis membangun ulang.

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

## Lagu

Lagu sudah dipotong: mulai dari jeda sebelum reff (reff masuk pada detik ke-8 berkas) sampai akhir lagu, dengan kemunculan awal dan akhir yang halus.
Untuk memotong ulang dari berkas asli (reff asli masuk di menit 0:42, jeda sebelum reff di 0:40):

```bash
ffmpeg -ss 34.20 -to 355.25 -i asli.mp3 -af "afade=t=in:st=0:d=0.08,afade=t=out:st=320.8:d=0.25" -c:a libmp3lame -b:a 128k public/audio/satu-shaf-di-belakangku.mp3
```

Ubah angka setelah `-ss` untuk menggeser titik awal. Ukuran berkas ±5 MB dan baru diunduh setelah amplop dibuka.

## Cara desain Canva dipakai

Bingkai, ornamen, renda, dan teks desain diambil langsung dari file SVG Canva (`public/img/v`, resolusi 4x), lengkap dengan posisi,
ukuran, dan urutan tumpukannya, sehingga font dan bentuknya sama dengan Canva. Koordinatnya ada di `lib/layout.ts` (dibuat otomatis,
satuan piksel desain lebar 360). Teks desain berupa gambar, tetapi tetap tersedia untuk pembaca layar lewat teks tersembunyi.
Mengubah kata-kata pada teks desain berarti mengekspor ulang dari Canva.

Teks hidup (Cormorant Garamond): angka dan label hitung mundur, kolom ucapan, daftar ucapan, dan tombol salin rekening.
Kalender adalah gambar asli dari desain.

## Mengubah data

`lib/config.ts` berisi: tanggal dan jam mulai (hitung mundur ke 24 Desember 2026, 08.00 WIB), nomor rekening (untuk tombol salin),
tautan Google Maps, dan lagu.

## Struktur

- `components/Cover.tsx`: amplop dan animasi pembukaan. `components/Invitation.tsx`: alur buka amplop, musik, urutan bagian.
- `components/sections/*`: Opening, Hero, Countdown, CalendarSection, Story, Location, Gift, Wishes.
- `components/ui/stage.tsx`: penempatan lapisan memakai koordinat desain agar skalanya mengikuti lebar layar.
- `lib/config.ts`, `lib/layout.ts`, `lib/supabase.ts`, `supabase/schema.sql`.

Peringatan hydration di console dev yang menyebut `bis_skin_checked` atau `bis_register` berasal dari ekstensi browser (misalnya Bitdefender), bukan dari kode.
