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

Data halaman layanan ada di `src/lib/data/services.ts`. Angka pemakaian proyek adalah
potret statistik publik bertanggal di `src/lib/components/sections/Usage.svelte`.
Perbarui angka dan tanggal bersamaan setelah memeriksa tautan sumber.

### Statistik mandiri

Secara bawaan, event hanya masuk ke `window.dataLayer`. Untuk pengujian di komputer sendiri,
gunakan Node 24.4.1 dan jalankan kedua perintah ini pada terminal terpisah dari root repo.

```sh
node scripts/stats.mjs serve
VITE_PORTFOLIO_STATS=1 npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Buka `http://127.0.0.1:5173`. Proxy Vite meneruskan POST `/_stats` ke loopback port 8196.
SQLite menyimpan jumlah harian menurut WIB di `.stats/counts.sqlite`. Data mencakup
kategori asal kunjungan, halaman, lokasi tindakan, dan tujuan yang terdaftar.
Aplikasi menghormati Do Not Track dan Global Privacy Control. Aplikasi tidak mengirim teks
pesan, parameter URL, cookie, atau pengenal pengunjung ke penyimpanan statistik.
Laporan menghitung pembukaan halaman dan klik, termasuk kunjungan berulang. Angka ini
tidak mengukur pengunjung unik, keberhasilan unduhan, atau pesan terkirim.

```sh
node scripts/stats.mjs report 30
```

Setelah ada percakapan nyata, catat setiap tahap sekali melalui CLI. Ganti `company-profile`
dengan slug layanan atau kosongkan untuk permintaan umum. Setiap pemanggilan menambah satu
hitungan tanpa menyimpan identitas klien.

```sh
node scripts/stats.mjs lead chat company-profile
node scripts/stats.mjs lead proposal company-profile
node scripts/stats.mjs lead won company-profile
```

Untuk aktivasi server di kemudian hari, jalankan kolektor terpisah dari rilis situs statis.
Gunakan `STATS_DB` berupa path absolut di luar direktori publik yang persisten, termasuk
saat memakai CLI. Atur `STATS_ORIGINS=https://ryanprayoga.dev,https://freelance.ryanprayoga.dev`
dan arahkan hanya `/_stats` di kedua host ke `127.0.0.1:8196` sebelum aturan file statis.
Batasi laju permintaan dan matikan log akses untuk rute itu. Endpoint hanya menerima event
publik dari daftar tetap. Laporan dan tahap penjualan hanya tersedia lewat CLI.
Set `VITE_PORTFOLIO_STATS=1` saat build setelah kolektor siap. Workflow deploy saat ini
hanya mengirim berkas statis dan tidak mengaktifkan kolektor.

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
