# DAYMARK

Aplikasi produktivitas pribadi. Data disimpan di Supabase dan dilindungi Row Level Security, sehingga hanya akun pemilik yang bisa membacanya.

## 1. Siapkan Supabase

1. Buat proyek baru di https://supabase.com.
2. Buka **SQL Editor**, lalu jalankan isi file `supabase/schema.sql`.
3. Buka **Authentication > Providers**, pastikan **Email** aktif.
4. Buka **Authentication > Sign In / Providers** (atau Settings), lalu **matikan "Allow new users to sign up"** agar tidak ada yang bisa mendaftar sendiri.
5. Buka **Authentication > Users > Add user**, isi email dan kata sandi kamu, lalu centang **Auto Confirm User**. Akun ini yang dipakai untuk masuk.
6. Buka **Project Settings > API**, salin **Project URL** dan **anon public key**.

## 2. Jalankan di komputer

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya
npm run dev
```

## 3. Upload ke GitHub

```bash
git init
git add .
git commit -m "DAYMARK awal"
git branch -M main
git remote add origin https://github.com/USERNAME/daymark.git
git push -u origin main
```

## 4. Deploy ke Vercel

1. Di Vercel pilih **Add New > Project**, lalu import repositori GitHub tadi.
2. Framework akan terdeteksi sebagai **Vite**. Biarkan pengaturan build default.
3. Di **Environment Variables** tambahkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
4. Klik **Deploy**.
5. Setelah domain Vercel jadi, kembali ke Supabase: **Authentication > URL Configuration**, isi **Site URL** dengan domain Vercel kamu.

## Catatan

- Anon key memang boleh ada di browser, karena keamanannya dijaga oleh RLS. Service role key jangan pernah dimasukkan ke proyek ini.
- Data di browser lama (localStorage) akan ditawarkan untuk dipindahkan saat pertama kali masuk.
- Perubahan dari perangkat lain muncul setelah halaman dimuat ulang. Sinkronisasi real-time belum ada.
