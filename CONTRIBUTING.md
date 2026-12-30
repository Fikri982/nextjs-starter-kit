# Contributing

Terima kasih sudah tertarik berkontribusi pada **Next.js Starter Kit**.

## Prinsip Kontribusi

- **Tetap ringan**: hindari over-engineering. Tambahkan hanya hal yang benar-benar umum dipakai lintas project.
- **Tanpa secret/aset internal**: pastikan tidak ada kredensial, file `.env`, atau aset spesifik project tertentu.
- **Konsisten dengan stack**: gunakan Bun sebagai package manager dan Biome untuk lint/format (jangan menambahkan ESLint/Prettier).

## Alur Kerja Lokal

1. Fork repo dan buat branch baru dari `main`:

   ```bash
   git checkout -b feat/nama-fitur
   ```

2. Install dependensi dan jalankan dev server:

   ```bash
   bun install
   bun run dev
   ```

3. Sebelum membuka Pull Request, pastikan semua pengecekan lolos:

   ```bash
   bun run lint
   bun run typecheck
   bun run build
   ```

4. Jika mengubah atau menambah komponen UI, periksa tampilannya di `/sandbox` pada mode terang dan gelap serta ukuran layar ponsel dan desktop.

## Format Commit

Disarankan menggunakan Conventional Commits:

- `feat:` fitur atau komponen baru
- `fix:` perbaikan bug
- `docs:` perubahan dokumentasi
- `chore:` konfigurasi, dependensi, atau pemeliharaan
- `refactor:` perbaikan kode tanpa mengubah perilaku
