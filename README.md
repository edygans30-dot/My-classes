# My Classes

Website informasi publik untuk kelas V SDS Muhammadiyah 2 Tanjungpandan. Situs ini statis, tanpa login admin, database, atau sinkronisasi cloud.

## Mengubah konten

Edit objek `PUBLIC_CONTENT` di bagian atas script dalam `index.html`:

- `profile`: identitas sekolah, kelas, tahun pelajaran, dan semester.
- `announcements`: daftar pengumuman dengan `judul`, `tanggal`, dan `isi`.
- `schedule`: jadwal dengan `hari`, `jam`, dan `mapel`.
- `gallery`: daftar kegiatan dengan `judul` dan link HTTPS.

Jangan masukkan NIS, nilai, absensi, atau data pribadi siswa ke situs publik. Setelah mengubah file, commit dan push ke `main`; GitHub Pages akan menerbitkan versi baru.

## Menjalankan lokal

```bash
python3 -m http.server 4173
```

Buka `http://localhost:4173`.

## GitHub Pages

Workflow `.github/workflows/static.yml` memublikasikan isi repository setiap ada push ke `main`.
