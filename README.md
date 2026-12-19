# ryanprayoga.dev

Portfolio personal Ryan Prayoga — Fullstack Developer.
Fully static, dwibahasa (EN/ID): portofolio utama default Inggris,
halaman freelance default Bahasa Indonesia (prerender per route).

**Live:** https://ryanprayoga.dev

## Stack

- SvelteKit 2 + Svelte 5 (runes) + TypeScript
- Tailwind CSS 4 (`@theme` tokens: paper/ink/rust, light-first + dark
  via `prefers-color-scheme`)
- `adapter-static` — full prerender, tanpa server
- Font self-hosted: Patrick Hand dan JetBrains Mono (woff2 di
  `static/fonts/`)
- Runtime dependency: `drawably` (goresan sketsa) dan `lenis` (smooth scroll)
- CSP ditulis sebagai `<meta http-equiv>` lewat `kit.csp` di
  `svelte.config.js` (hash untuk script inline)

## Struktur konten

Semua konten hidup di `src/lib/data/` dan dijaga kontrak:

| File                   | Isi                                                |
| ---------------------- | -------------------------------------------------- |
| `profile.ts`           | Identitas — WAJIB konsisten dengan CV ATS          |
| `experience.ts`        | Riwayat kerja + bullet dampak (EN/ID)              |
| `skills.ts`            | Matrix skill mengikuti struktur CV                 |
| `projects.ts`          | Lima proyek pilihan dengan studi kasus             |
| `projectCopy.ts`       | Ringkasan per project (EN/ID)                      |
| `caseStudies.ts`       | Case study penuh untuk project featured (EN/ID)    |
| `portfolioContract.ts` | Invariant: featured, case study lengkap, aset utuh |

Drift (slug hilang, thumbnail hilang, case study bolong) gagal di
`npm run test:unit`, bukan di production.

## Freelance dan pengukuran

Halaman `/freelance` menawarkan konsultasi gratis lewat WhatsApp. Konten dan kontak ada di
`freelanceCopy.ts` dan `freelanceData.ts`.

Klik tautan menambahkan event `cv_download`, `linkedin_click`, `case_study_open`
atau `whatsapp_click` ke `window.dataLayer`. Setiap event membawa `source`, `section`, dan
`destination` tanpa teks pesan atau isi formulir. Antrean hanya hidup di halaman yang dibuka.
Tidak ada pengiriman ke layanan analitik eksternal. Klik WhatsApp menunjukkan niat menghubungi,
dan status percakapan perlu dikonfirmasi di WhatsApp.

## CV

Jalankan `node scripts/render-cv-pdf.mjs` dengan Node 24.4.1 dan Chromium Playwright untuk memperbarui kedua PDF di `static/cv` dari data profil, pengalaman, dan proyek.

## Development

```bash
nvm use          # 24.4.1 (engine-strict)
npm ci
npm run dev
```

## Quality gate

```bash
npm run quality
```

= format:check → lint → svelte-check → unit+coverage → build →
artifact verify (termasuk scan sisa modul purged) → Playwright e2e.
Gate yang sama jalan di CI sebelum deploy.

## Deploy

Static artifact dirilis atomic ke `/var/www/ryanprayoga.dev/current`
lewat GitHub Actions (job quality → job deploy self-hosted), disajikan
Caddy. Runbook cutover + rollback: [docs/DEPLOY.md](docs/DEPLOY.md).
