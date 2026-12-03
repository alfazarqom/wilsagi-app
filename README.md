# WILSAGI

**Willie Salim Giveaway** — aplikasi giveaway berbasis web.

> Status: inisialisasi repository. Blueprint v1.0 telah disetujui; scaffold dan dokumentasi lanjutan sedang disiapkan pada branch fitur.

## Prinsip proyek

- Proyek independen; tidak menggunakan ulang kode maupun skema Giveaway Studio (`givways_*`).
- Database target: Supabase PostgreSQL dengan lima tabel inti `wilsagi_*`.
- Autentikasi: Supabase Auth Phone OTP.
- Akses data: Row Level Security (RLS) pada seluruh tabel yang terekspos.
- Tidak ada deployment atau perubahan database pada tahap scaffold.

## Dokumentasi

Dokumentasi arsitektur dan requirement akan tersedia di direktori [`docs/`](docs/).
