# Next.js Starter Kit

Fondasi siap pakai untuk memulai project web baru dengan **Next.js App Router**, **TypeScript (`strict`)**, **Tailwind CSS v4**, **shadcn/ui**, **dark mode**, dan **Biome** dikelola dengan **Bun**.

## Fitur v1

- **Stack**: Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19 (React Compiler), TypeScript `strict`, Bun.
- **Tooling**: Biome (lint, format, organize imports) dan `tsc --noEmit` untuk typecheck.
- **Design System**: Token warna, font (`Geist`), dan radius terpusat di `src/styles/tokens.css`, plus dark mode (`next-themes`).
- **Komponen UI (shadcn/ui)**: `button`, `input`, `dialog`, `table`, `sonner`, `card`, `dropdown-menu`, dan `sheet`.
- **Komponen Utilitas**: `Typography` (`src/components/typography.tsx`) dan `NextImage` (`src/components/next-image.tsx`).
- **Layout & Halaman Sistem**: `Navbar`, `Footer`, `Sidebar` responsif, `ThemeToggle`, `loading.tsx`, `error.tsx`, `global-error.tsx`, dan `not-found.tsx`.
- **Security Headers**: Konfigurasi header keamanan dasar di `next.config.ts`.
- **Sandbox**: Route `/sandbox` untuk memeriksa semua token, typography, dan komponen di mode terang/gelap serta layar ponsel/desktop.

## Mulai Cepat (< 10 Menit)

### Prasyarat

- [Bun](https://bun.sh) `>= 1.3.0` (sudah termasuk runtime dan package manager).

### Langkah Setup

1. Klik tombol **Use this template** di GitHub untuk membuat repository baru milikmu sendiri, lalu clone **repo hasil template** tersebut:

   ```bash
   git clone https://github.com/<USERNAME>/<NAMA-REPO-BARU>.git
   cd <NAMA-REPO-BARU>
   ```

   > **Jika clone repo template secara langsung**, hapus koneksi ke repo template agar tidak ikut tersambung ke `origin` lama:
   >
   > ```bash
   > rm -rf .git
   > git init -b main
   > ```
   >
   > _(Di Windows PowerShell, gunakan `Remove-Item -Recurse -Force .git`.)_

2. Install dependensi:

   ```bash
   bun install
   ```

3. Jalankan dev server:

   ```bash
   bun run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000) di browser, lalu cek [http://localhost:3000/sandbox](http://localhost:3000/sandbox) untuk preview komponen dan toggle light/dark mode.

## Script yang Tersedia

| Command               | Fungsi                                                   |
| --------------------- | -------------------------------------------------------- |
| `bun run dev`         | Menjalankan dev server Next.js                           |
| `bun run build`       | Build production                                         |
| `bun run start`       | Menjalankan hasil build production                       |
| `bun run lint`        | Menjalankan Biome check (lint + format + import sorting) |
| `bun run check:write` | Memperbaiki issue Biome yang dapat difix otomatis        |
| `bun run format`      | Memformat kode dengan Biome                              |
| `bun run typecheck`   | Menjalankan pengecekan tipe TypeScript (`tsc --noEmit`)  |

## Struktur Folder

```text
docs/                  # PRD dan dokumentasi internal repo
src/
  app/
    sandbox/           # Preview token, typography, layout, dan komponen UI
    error.tsx          # Error boundary level route
    global-error.tsx   # Error boundary level root
    layout.tsx         # Root layout (Navbar, Footer, Providers)
    loading.tsx        # Loading fallback global
    not-found.tsx      # Halaman 404
    page.tsx           # Halaman utama
    providers.tsx      # ThemeProvider (next-themes) + Toaster (sonner)
  components/
    layout/            # Navbar, Sidebar (ringan), Footer, ThemeToggle
    ui/                # Komponen shadcn/ui
    next-image.tsx     # Wrapper next/image dengan opsi skeleton
    typography.tsx     # Komponen typography dengan skala responsif
  lib/
    utils.ts           # Utilitas cn()
  styles/
    tokens.css         # Token warna, font, radius (light & dark)
    globals.css        # Import Tailwind v4, tw-animate-css, tokens, base styles
```

## Kustomisasi Tema

Semua token warna, radius, dan variabel light/dark berada di satu file: `src/styles/tokens.css`. Ubah nilai variabel di `:root` dan `.dark` untuk mengganti tema di seluruh aplikasi.

## Menambah Komponen shadcn/ui

Konfigurasi sudah tersedia di `components.json`. Untuk menambah komponen baru:

```bash
bunx shadcn@latest add <nama-komponen>
```

Folder `src/components/ui` sudah dikecualikan dari Biome di `biome.json` agar komponen hasil generate tidak memicu warning.

## Konvensi Singkat

- Gunakan path alias `@/*` untuk import dari `src/`.
- Pakai `cn()` dari `@/lib/utils` untuk menggabungkan class Tailwind.
- Hindari `console.log` di kode production (rule `noConsole: "warn"` di Biome).
- Jalankan `bun run lint`, `bun run typecheck`, dan `bun run build` sebelum membuat Pull Request.

## Rencana v1.1

- Contoh form dengan React Hook Form dan Zod.
- Fetch wrapper (dan TanStack Query bila dibutuhkan).
- `.env.example` dengan validasi Zod.
- Husky, lint-staged, commitlint, dan GitHub Actions CI.

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE).
