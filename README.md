# My Classes

Website informasi dan administrasi untuk kelas V SDS Muhammadiyah 2 Tanjungpandan. Halaman publik membaca data terbatas dari Supabase; data siswa, absensi, dan nilai hanya dapat dibaca/diubah admin yang diizinkan melalui Row Level Security (RLS).

## Setup Supabase

1. Buat proyek di [Supabase](https://supabase.com/) dan aktifkan provider **Email** di Authentication.
2. Buat akun admin sekolah di **Authentication → Users**. Nonaktifkan pendaftaran publik jika admin dibuat manual.
3. Buka **SQL Editor**, jalankan isi [`supabase/schema.sql`](supabase/schema.sql).
4. Salin UUID akun admin dari Authentication → Users, lalu daftarkan di SQL Editor:

   ```sql
   insert into public.class_admins (user_id)
   values ('UUID-AKUN-ADMIN');
   ```

5. Salin Project URL dan **publishable key** (atau legacy `anon` key) dari **Project Settings → API**. Isi nilai `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di bagian atas `index.html`.

   **Jangan pernah** memasukkan `service_role` key atau secret key ke `index.html` atau repository.

6. Jalankan lokal dengan:

   ```bash
   python3 -m http.server 4173
   ```

   Buka `http://localhost:4173`, lalu masuk menggunakan email dan kata sandi admin. Saat pertama kali masuk, data lokal di browser tersebut diunggah jika tabel cloud belum berisi data.

## GitHub Pages

Workflow GitHub Actions di `.github/workflows/pages.yml` memublikasikan isi repository setiap ada push ke `main`. Jika deployment pertama meminta sumber Pages, buka **Repository Settings → Pages → Build and deployment** dan pilih **GitHub Actions**. URL situs akan muncul di deployment workflow saat selesai.

Setelah konfigurasi Supabase di-commit, halaman publik dapat dibuka tanpa login; menu admin memerlukan akun yang tercantum di `class_admins`.

## Data dan akses

- `class_public` hanya berisi pengumuman, jadwal, galeri, profil publik, dan hitungan siswa.
- `class_private` berisi data administrasi; RLS membatasi seluruh akses ke admin terdaftar.
- Browser menyimpan salinan lokal untuk mendukung pemulihan data dan migrasi pertama. Supabase Auth mengelola sesi login admin.
- Jangan mengunggah data siswa ke proyek sebelum mengaktifkan RLS dan mendaftarkan admin sesuai langkah di atas.
