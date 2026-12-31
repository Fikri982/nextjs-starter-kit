# Panduan Setup & Arsitektur

Dokumentasi ini merangkum **apa saja yang sudah di-setup**, **alasan di balik keputusan teknisnya**, dan **cara pakai tiap bagian** di **Next.js Starter Kit**. Untuk langkah setup cepat (< 10 menit), lihat [README.md](../README.md).

---

## 1. Keputusan Teknis Utama

| Topik | Pilihan | Alasan |
| --- | --- | --- |
| Package manager | **Bun** | Cepat untuk `install`, `dev`, `lint`, `build` dengan satu runtime. |
| Linter & formatter | **Biome** | Menggantikan ESLint + Prettier dalam satu tool & satu konfigurasi (`biome.json`), jauh lebih cepat dan tanpa konflik rule. |
| Styling & UI | **Tailwind CSS v4 + shadcn/ui** | Token terpusat via CSS variables (`@theme inline` + `.dark`); komponen `src/components/ui/` bebas dimodifikasi dan memakai `radix-ui` sebagai primitive aksesibilitas. |
| HTTP client | **Native `fetch` (`src/lib/api.ts`)** | Tanpa dependensi tambahan dan terintegrasi langsung dengan fitur caching/revalidation Next.js 16 (`cache`, `next: { revalidate }`). Tambahkan `axios` hanya di project yang butuh *upload progress* atau *interceptor refresh token* kompleks. |
| Server state | **TanStack Query v5** | Mengurus caching, deduplikasi request, retry, dan invalidasi cache di Client Component tanpa boilerplate `useEffect`. |
| Table | **TanStack Table v9** | Modular & *tree-shakeable* lewat `tableFeatures` + fungsi `filterFn_*` / `sortFn_*` individual (registry penuh `filterFns`/`sortFns` sudah deprecated). |
| Validasi | **Zod v4** | Satu library untuk validasi environment variable (`src/lib/env.ts`) dan validasi form (`react-hook-form` + `@hookform/resolvers`). |
| Otomasi GitHub | **CI saja** | CI (`install`, `lint`, `typecheck`, `build`) universal untuk semua project. CD (deploy) sengaja tidak disertakan karena tiap project bisa memakai Vercel, Cloudflare, VPS/Docker, dll. |

---

## 2. Design System & Tema

- **File utama**:
  - `src/styles/tokens.css`: seluruh variabel warna, radius, font (`Geist`), dan tema `:root` (light) / `.dark`.
  - `src/styles/globals.css`: import Tailwind v4, `tw-animate-css`, `tokens.css`, dan base styles.
  - `components.json`: mengarah ke `src/styles/globals.css`, style `new-york`, `baseColor: "neutral"`, `iconLibrary: "lucide"`.
- **Dark mode**: dikelola `next-themes` di `src/app/providers.tsx` dengan toggle `Light` / `Dark` / `System` (`src/components/layout/theme-toggle.tsx`).
- **Menambah komponen shadcn/ui**:

  ```bash
  bunx shadcn@latest add <nama-komponen>
  ```

  Folder `src/components/ui` sudah dikecualikan di `biome.json` agar file hasil generate tidak memicu warning.

---

## 3. Konfigurasi Situs, SEO & Environment

- **`src/lib/site.ts`**: satu tempat untuk mengubah `name`, `shortName`, `description`, `url`, dan `links`. Otomatis terpakai di:
  - `src/app/layout.tsx` (title template, `metadataBase`, OpenGraph, Twitter)
  - `src/components/layout/navbar.tsx` & `footer.tsx`
  - `src/app/robots.ts` (`/robots.txt`)
  - `src/app/sitemap.ts` (`/sitemap.xml`)
- **`.env.example` & `src/lib/env.ts`**: salin `.env.example` menjadi `.env.local` jika ingin mengganti nilai default. Semua variabel divalidasi dengan Zod v4 (`z.url()`). File `.gitignore` sudah diberi pengecualian `!.env.example` agar template env ikut ter-commit.
- **Security headers**: dikonfigurasi di `next.config.ts` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`).
- **Healthcheck**: `GET /api/health` (`src/app/api/health/route.ts`) mengembalikan `{ "status": "ok" }`.

---

## 4. Layout, Halaman Sistem & Utilitas

- **Layout** (`src/components/layout/`):
  - `navbar.tsx` & `footer.tsx` dipasang di `src/app/layout.tsx`.
  - `sidebar.tsx` bersifat ringan (sticky di desktop, otomatis menjadi drawer `Sheet` di mobile) dipakai di `src/app/sandbox/layout.tsx` dan mudah digunakan ulang di route group seperti `(dashboard)/`.
- **Halaman sistem** (`src/app/`): `loading.tsx`, `error.tsx`, `global-error.tsx`, dan `not-found.tsx`.
- **Utilitas & hook**:
  - `src/lib/utils.ts`: `cn()` untuk menggabungkan class Tailwind.
  - `src/components/typography.tsx`: komponen `Typography` responsif (`h1`–`h6`, `t`, `p`, `b`, `bs`, `c`, font `sans`/`mono`).
  - `src/components/next-image.tsx`: wrapper `next/image` dengan opsi `useSkeleton`.
  - `src/hooks/use-mobile.ts`: `useIsMobile()` (breakpoint `768px`).

---

## 5. Cara Pakai Fitur Utama

### Fetch Wrapper (`src/lib/api.ts`) + TanStack Query (`src/lib/query-client.ts`)

`QueryClientProvider` sudah terpasang di `src/app/providers.tsx` dengan `useState(() => makeQueryClient())` (aman untuk Next.js App Router). Default query: `staleTime: 60s`, `retry: 1`, `refetchOnWindowFocus: false`.

```tsx
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type User = { id: number; name: string };

// GET data
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => api.get<User[]>("/users"),
});

// POST + refresh cache
const queryClient = useQueryClient();
const mutation = useMutation({
  mutationFn: (payload: { name: string }) => api.post("/users", payload),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
  },
});
```

- Di **Server Component**, panggil `api.get(...)` langsung tanpa `useQuery`.
- Error non-2xx otomatis melempar `ApiError` (`status`, `message`, `data`).

### DataTable (TanStack Table v9)

- Konfigurasi fitur ada di `src/components/table/features.ts` (`dataTableFeatures`).
- Komponen utama: `src/components/table/data-table.tsx` dan `src/components/table/pagination.tsx`.
- Fitur bawaan: debounced search (`250ms`), sorting per kolom, rows per page, pagination dengan ellipsis, skeleton loading, dan empty state.
- Contoh pemakaian: `src/app/sandbox/_components/data-table-demo.tsx` (pakai `createColumnHelper<DataTableFeatures, RowType>()`).
- Catatan tipe: `TData extends RowData` berarti setiap baris wajib berupa object atau array (bukan primitif).

### Form (React Hook Form + Zod v4)

- Contoh lengkap ada di `src/app/sandbox/_components/form-demo.tsx`.
- Memakai `zodResolver`, `aria-invalid` untuk state error visual, `Label`, `Input`, `Button`, dan feedback submit via `sonner`.

---

## 6. Quality Gate & Konvensi

- **VS Code** (`.vscode/`): rekomendasi ekstensi Biome & Tailwind CSS IntelliSense, plus auto-format & organize imports on save.
- **Pre-commit** (`.husky/pre-commit`): menjalankan `bunx lint-staged` (`biome check --write --no-errors-on-unmatched`).
- **Commit message** (`.husky/commit-msg` + `commitlint.config.cjs`): mewajibkan format Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `ci:`, dll.).
- **CI** (`.github/workflows/ci.yml`): berjalan pada setiap push/PR ke `main` untuk `bun install --frozen-lockfile`, `bun run lint`, `bun run typecheck`, dan `bun run build`.
- **Typecheck** (`package.json`): menjalankan `next typegen && tsc --noEmit` agar tipe global Next.js 16 (seperti `LayoutProps<"/">`) selalu ter-generate dulu di runner CI atau clone baru yang belum punya folder `.next/`.
- **Sandbox** (`/sandbox`): selalu cek halaman ini pada mode terang/gelap dan layar ponsel/desktop setelah mengubah token atau komponen UI.

---

## 7. Panduan Pengembangan (Kalau Mau Tambah X Lakukan Y)

Gunakan daftar ini saat starter kit sudah di-clone menjadi project nyata dan kebutuhannya mulai bertambah:

| Kebutuhan | Yang dilakukan |
| --- | --- |
| **Autentikasi (Auth di Backend terpisah)** | **Opsi cookie HttpOnly (disarankan)**: tambahkan `credentials: "include"` di `fetch(...)` dalam `src/lib/api.ts` dan pastikan CORS backend mengizinkan `credentials`. **Opsi Bearer token**: sisipkan header `Authorization: Bearer <token>` di `src/lib/api.ts` (ambil dari cookie/store/server). Jika perlu auto-refresh token saat `401` dengan antrean request, pertimbangkan `axios` interceptor. |
| **API dev & API prod terpisah** | **Cara paling bersih**: tetap pakai 1 variabel `NEXT_PUBLIC_API_URL`, lalu bedakan nilainya per environment: `.env.local` untuk dev (`http://localhost:8080/api`) dan Environment Variables di hosting/CI untuk staging/prod (`https://api.domain.com`). **Jika butuh switch lewat satu config**: tambahkan `NEXT_PUBLIC_API_URL_DEV` & `NEXT_PUBLIC_API_URL_PROD` di `src/lib/env.ts` lalu pilih di `src/lib/api.ts`. |
| **Autentikasi fullstack (tanpa BE terpisah)** | Pasang Better Auth, Auth.js, Clerk, atau Supabase Auth. Simpan secret di `.env.local` dan validasi dengan schema server-only di `src/lib/env.ts`. |
| **Database / ORM** | Pasang Drizzle atau Prisma, tambahkan `DATABASE_URL` di `.env.local` (jangan pakai prefix `NEXT_PUBLIC_`). |
| **State management client** | Pasang **Zustand** khusus untuk state UI/global (modal, filter lintas halaman, dsb.). Data dari server/API tetap dikelola dengan **TanStack Query**. |
| **Upload progress / interceptor kompleks** | Jalankan `bun add axios` dan ganti implementasi internal `src/lib/api.ts`. Pemakaian `useQuery` / `useMutation` di komponen tidak perlu berubah. |
| **Layout dashboard / admin** | Buat route group `src/app/(dashboard)/layout.tsx` dan gunakan ulang `<Sidebar />` dari `src/components/layout/sidebar.tsx` agar halaman publik (`/`) tetap ringan. |
| **Fitur tambahan `DataTable` v9** | Daftarkan feature yang dibutuhkan (mis. `columnVisibilityFeature`, `rowSelectionFeature`) di `src/components/table/features.ts` agar bundle tetap *tree-shakeable*. |
| **Deploy ke VPS / Docker (CD)** | Tambahkan `Dockerfile` dan workflow `.github/workflows/deploy.yml` di repo project turunan. Untuk Vercel/Cloudflare, auto-deploy sudah berjalan tanpa workflow tambahan. |
| **Testing** | Pasang **Vitest** (unit/komponen) atau **Playwright** (E2E), lalu tambahkan step-nya ke `.github/workflows/ci.yml`. |
