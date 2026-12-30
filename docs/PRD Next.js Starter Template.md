# PRD: Next.js Starter Template

Fikri · 30 Desember 2026 · Final v1

## Latar belakang

Setup project baru sering mengulang hal yang sama: konfigurasi, komponen dasar, dan layout. Starter ini menyediakan fondasi siap pakai dengan design system dasar.

## Tujuan

- Project baru bisa jalan secara lokal dalam kurang dari 10 menit.
- Tampilan dan struktur kode konsisten antar project.
- Tema bisa diganti dari satu tempat.

## Pengguna

Siapa pun yang memulai project web baru, karena repo ini dibuka untuk publik. Termasuk developer yang belum pernah melihat kodenya.

## Ruang lingkup v1

| Area             | Isi                                                                                                                                                                                                                                                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dasar            | Next.js App Router, React 19 (React Compiler), TypeScript (`strict`), Tailwind CSS v4, Biome (lint, format, organize imports) + `typecheck`, Bun (package manager)                                                                                                                                                   |
| Design system    | Token warna, font, spacing via CSS variables di `src/styles/tokens.css` (`@theme` + `.dark`, base `neutral`, font `Geist`); dark mode (`next-themes`); shadcn/ui (`button`, `input`, `dialog`, `table`, `sonner`, `card`, `dropdown-menu`, `sheet`); utilitas `cn()` & `providers.tsx` (`ThemeProvider` + `Toaster`) |
| Layout & halaman | Navbar, footer, dan sidebar ringan (dipakai di route group / `/sandbox` agar `/` tetap bersih); `loading.tsx`, `error.tsx` / `global-error.tsx`, `not-found.tsx`; security headers dasar di `next.config.ts`                                                                                                         |
| Sandbox          | Route `/sandbox` untuk preview & verifikasi komponen dasar, token, dan typography di mode terang/gelap serta layar ponsel/desktop                                                                                                                                                                                    |
| Dokumentasi      | README: cara setup, struktur folder, konvensi; LICENSE (MIT) dan CONTRIBUTING.md                                                                                                                                                                                                                                     |

## Di luar v1

- Autentikasi dan database, karena kebutuhan tiap project berbeda.
- Versi Vue, dibuat di repo terpisah jika jadi.
- Library spesifik domain/kebutuhan tertentu (mis. chart, animasi berat, lightbox, state management kompleks).

## Rencana v1.1

- Contoh form dengan React Hook Form dan Zod.
- Fetch wrapper, dan TanStack Query bila dibutuhkan.
- `.env.example` dengan validasi Zod.
- Husky, lint-staged, commitlint, dan GitHub Actions untuk check, typecheck, dan build.

## Struktur folder

```
docs/           # PRD dan dokumentasi internal repo
src/
  app/
    sandbox/      # preview komponen, token, dan layout (termasuk contoh sidebar)
    loading.tsx
    error.tsx
    not-found.tsx
    providers.tsx # ThemeProvider + Toaster
  components/
    ui/           # komponen shadcn
    layout/       # navbar, sidebar (ringan), footer
  lib/            # utilitas (mis. cn)
  styles/
    tokens.css    # warna, font, radius, dan variabel light/dark
    globals.css   # import Tailwind, tokens.css, base styles
```

## Kriteria selesai

- Repo diaktifkan sebagai GitHub template.
- `bun install`, `dev`, `lint` (Biome), `typecheck`, dan `build` berjalan tanpa error dengan Bun.
- Semua komponen dasar di `/sandbox` tampil benar di mode terang dan gelap.
- Layout responsif di ponsel dan desktop.
- Orang lain bisa setup hanya dengan membaca README.
- Repo publik tidak berisi secret, kredensial, atau aset internal.

## Risiko

| Risiko           | Mitigasi                                     |
| ---------------- | -------------------------------------------- |
| Over-engineering | Masukkan hanya yang dipakai di project nyata |
| Dependency usang | Cek dan perbarui secara berkala              |
