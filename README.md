# Next.js Starter Kit

Fondasi siap pakai untuk memulai project web baru dengan **Next.js App Router**, **TypeScript (`strict`)**, **Tailwind CSS v4**, **shadcn/ui**, **dark mode**, dan **Biome** dikelola dengan **Bun**.

## Fitur v1

- **Stack**: Next.js 16 (App Router, Cache Components, Partial Prefetching), React 19 (React Compiler), TypeScript `strict`, Bun.
- **Tooling & DX**: Biome (lint, format, organize imports), `tsc --noEmit` untuk typecheck, dan konfigurasi `.vscode/` siap pakai.
- **Design System**: Token warna, font (`Geist`), dan radius terpusat di `src/styles/tokens.css`, plus dark mode (`next-themes`).
- **Komponen UI (shadcn/ui)**: `button`, `input`, `label`, `dialog`, `table`, `sonner`, `card`, `dropdown-menu`, `sheet`, dan `skeleton`.
- **Form & Validasi**: Contoh form **React Hook Form + Zod v4** di `/sandbox`.
- **Data Fetching & Env**: Fetch wrapper tipis (`src/lib/api.ts` dengan `ApiError`), **TanStack Query** (`src/lib/query-client.ts`), dan validasi env via Zod (`src/lib/env.ts` + `.env.example`).
- **Quality Gate**: GitHub Actions CI (`.github/workflows/ci.yml`), Husky, lint-staged (Biome), dan commitlint (Conventional Commits).
- **DataTable**: Komponen tabel reusable berbasis **TanStack Table v9** (`search` debounce, `sorting`, `rows per page`, `pagination`, loading skeleton, dan empty state) dengan fitur *tree-shakeable* di `src/components/table/features.ts`.
- **Komponen Utilitas & Hook**: `Typography` (`src/components/typography.tsx`), `NextImage` (`src/components/next-image.tsx`), dan `useIsMobile` (`src/hooks/use-mobile.ts`).
- **Layout, SEO & Sistem**: `Navbar`, `Footer`, `Sidebar` responsif, `ThemeToggle`, `siteConfig` (`src/lib/site.ts`), `robots.ts`, `sitemap.ts`, `GET /api/health`, `loading.tsx`, `error.tsx`, `global-error.tsx`, dan `not-found.tsx`.
- **Security Headers**: Konfigurasi header keamanan dasar di `next.config.ts`.
- **Sandbox**: Route `/sandbox` untuk memeriksa semua token, typography, `DataTable`, dan komponen UI di mode terang/gelap serta layar ponsel/desktop.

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
.github/workflows/      # GitHub Actions CI (lint, typecheck, build)
.husky/                # Git hooks (pre-commit lint-staged, commit-msg commitlint)
.vscode/               # Rekomendasi ekstensi & auto-format Biome
.env.example           # Template environment variable
commitlint.config.cjs  # Aturan Conventional Commits
docs/                  # PRD dan dokumentasi internal repo
src/
  app/
    api/health/        # Healthcheck endpoint (GET /api/health)
    sandbox/           # Preview token, typography, DataTable, dan komponen UI
    error.tsx          # Error boundary level route
    global-error.tsx   # Error boundary level root
    layout.tsx         # Root layout (Navbar, Footer, Providers, metadata)
    loading.tsx        # Loading fallback global
    not-found.tsx      # Halaman 404
    page.tsx           # Halaman utama
    providers.tsx      # ThemeProvider (next-themes) + Toaster (sonner)
    robots.ts          # Generator /robots.txt
    sitemap.ts         # Generator /sitemap.xml
  components/
    layout/            # Navbar, Sidebar (ringan), Footer, ThemeToggle
    table/             # DataTable (TanStack Table v9), features, pagination
    ui/                # Komponen shadcn/ui
    next-image.tsx     # Wrapper next/image dengan opsi skeleton
    typography.tsx     # Komponen typography dengan skala responsif
  hooks/
    use-mobile.ts      # Hook deteksi breakpoint mobile (768px)
  lib/
    api.ts             # Fetch wrapper + ApiError (base URL dari env)
    env.ts             # Validasi environment variable (Zod v4)
    query-client.ts    # Factory QueryClient (TanStack Query)
    site.ts            # Konfigurasi nama, deskripsi, URL, dan link situs
    utils.ts           # Utilitas cn()
  styles/
    tokens.css         # Token warna, font, radius (light & dark)
    globals.css        # Import Tailwind v4, tw-animate-css, tokens, base styles
```

## Kustomisasi Situs & Tema

- **Branding & SEO**: Ubah `src/lib/site.ts` (nama, deskripsi, URL, dan link). Perubahan otomatis terpakai di `layout.tsx` (metadata/OpenGraph/Twitter), `Navbar`, `Footer`, `robots.ts`, dan `sitemap.ts`.
- **Tema & Warna**: Semua token warna, radius, dan variabel light/dark berada di satu file: `src/styles/tokens.css`. Ubah nilai variabel di `:root` dan `.dark` untuk mengganti tema di seluruh aplikasi.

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

## Dokumentasi Tambahan

- [Panduan Setup & Arsitektur](docs/setup-guide.md) — keputusan teknis, alasan pemilihan tools, dan contoh pemakaian tiap fitur (`api.ts`, TanStack Query, DataTable v9, Form RHF + Zod).
- [PRD Next.js Starter Template](docs/PRD%20Next.js%20Starter%20Template.md) — ruang lingkup dan kriteria selesai.

## Status v1.1

Semua item utama v1.1 sudah tersedia (`.env.example` + Zod, contoh form React Hook Form + Zod, fetch wrapper `src/lib/api.ts`, TanStack Query, Husky + lint-staged + commitlint, dan GitHub Actions CI).

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE).
