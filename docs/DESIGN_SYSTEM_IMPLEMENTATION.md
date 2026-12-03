# WILSAGI Design System — Implementasi Frontend

**Baseline:** WILSAGI Design System v1.0.0  
**Sumber token:** `/wilsagi.design-system.json`  
**Implementasi:** Vanilla HTML, CSS, dan JavaScript.

## Pemetaan

- `style.css`: CSS custom properties untuk warna, typography, spacing, radius, shadows, layout, motion, dan z-index.
- `index.html`: metadata tema dan semantic HTML.
- `script.js`: entry point Vanilla JavaScript; tidak memperkenalkan framework.
- `wilsagi.design-system.schema.json`: struktur validasi dokumen design system.

## Aturan implementasi

1. Gunakan CSS custom properties dari blok `:root`; hindari hardcoded design tokens baru.
2. Gunakan warna emerald untuk primary action. Teks pada tombol primary menggunakan warna gelap agar kontras tetap terbaca.
3. Pertahankan pendekatan mobile-first dan breakpoint yang didefinisikan dalam JSON.
4. Sediakan `:focus-visible`, label form, semantic HTML, alt text, serta dukungan `prefers-reduced-motion`.
5. Jangan menyimpan secret, password, atau token autentikasi di frontend.
6. Perubahan token harus dimulai dari JSON, lalu diselaraskan pada CSS.

## Batas verifikasi

Dokumen ini mencatat pemetaan token dan implementasi CSS. Kepatuhan WCAG 2.2 AA tetap memerlukan pengukuran kontras aktual dan pengujian aksesibilitas pada halaman lengkap.
