# WILSAGI

**Willie Salim Giveaway** — aplikasi giveaway berbasis web.

> Status: blueprint v1.0 dan scaffold awal tersedia pada branch fitur; browser client telah dikonfigurasi ke Supabase project yang dipilih.

## Prinsip proyek

- Proyek independen; tidak menggunakan ulang kode maupun skema Giveaway Studio (givways_*).
- Database target: Supabase PostgreSQL, project ref mvwflakurihhakdrlteg, dengan lima tabel inti wilsagi_* yang direncanakan.
- Browser client menggunakan project URL dan publishable key publik yang di-hardcode di src/lib/supabase.ts.
- Autentikasi: Supabase Auth Phone OTP.
- Akses data: Row Level Security (RLS) pada seluruh tabel yang terekspos.
- Perubahan ini hanya mengonfigurasi client aplikasi; tidak membuat atau mengubah tabel, menjalankan migrasi, deploy Edge Functions, maupun melakukan deployment aplikasi.

## Dokumentasi

Dokumentasi arsitektur dan requirement tersedia di direktori docs/.
