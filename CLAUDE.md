# Project Context - Cloudflare Worker dengan SvelteKit

Proyek ini membangun aplikasi web modern menggunakan:

- SvelteKit dengan TypeScript
- Shadcn untuk komponen UI
- Cloudflare Workers untuk deployment edge

## Memory Imports

@reference/ROADMAP.md
@reference/AD_HOC_TASKS.md
@reference/REFACTORS.md

## Konvensi Proyek

- Gunakan TypeScript strict mode
- Ikuti konvensi SvelteKit terbaru
- Komponen Shadcn harus di-import dari `$lib/components/ui`
- File styling menggunakan Tailwind CSS
- Deployment target: Cloudflare Workers

## Struktur Folder yang Diharapkan

```
src/
├── lib/
│   ├── components/
│   │   └── ui/        # Komponen Shadcn
│   └── utils/         # Utilities
├── routes/            # Halaman SvelteKit
└── app.html
```

# Development Standards & Tooling

Pastikan semua interaksi kode dan eksekusi terminal mengikuti standar berikut:

## Package Manager

- **Selalu gunakan `pnpm`**.
- Jangan pernah menyarankan atau menggunakan `npm` atau `yarn`.
- Gunakan perintah seperti `pnpm add`, `pnpm install`, dan `pnpm run`.

## TypeScript & Execution

- **Bahasa Utama:** Selalu gunakan TypeScript (.ts atau .tsx) untuk semua file logika baru.
- **Runtime Execution:** Untuk menjalankan file TypeScript secara langsung, gunakan `npx tsx`.
- **Never use `cd`** alway use relative path from current directory
- Contoh: `npx tsx path/to/file.ts`.

## Coding Language

- Prioritaskan penulisan kode dalam TypeScript dengan tipe data yang eksplisit (strong typing).
- Hindari penggunaan file JavaScript (.js) kecuali ada batasan teknis yang sangat spesifik.
