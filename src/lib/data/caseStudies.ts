import type { FeaturedSlug } from './projects';
import type { Locale } from './uiCopy';

export interface CaseStudy {
  readonly problem: string;
  readonly role: string;
  readonly decisions: readonly { readonly title: string; readonly body: string }[];
  readonly results: readonly string[];
}

/**
 * Case study penuh untuk 5 project featured. Semua klaim bersumber dari
 * kode, CI, README, dan metrik produksi nyata.
 */
export const caseStudies: Record<Locale, Record<FeaturedSlug, CaseStudy>> = {
  en: {
    putraselamatmakmur: {
      problem:
        'Customers needed to find the right forklift service and contact the team. Staff also needed to manage dispatch and invoices.',
      role: 'I scoped the project with the client and built the public site, internal tools and production deployment.',
      decisions: [
        {
          title: 'Start with the service',
          body: 'I grouped the service catalogue around customer needs and linked enquiries directly to WhatsApp.',
        },
        {
          title: 'Separate customer and staff workflows',
          body: 'I used SvelteKit for the public pages and Go for internal dispatch and invoicing. Caddy routes requests on a Linux VPS.',
        },
        {
          title: 'Make the business discoverable',
          body: 'I added structured business data and local service information to the public pages.',
        },
      ],
      results: ['A live service catalogue with WhatsApp enquiries', 'Internal tools for dispatch and invoicing'],
    },
    whatsappdesk: {
      problem: 'I wanted desktop shortcuts and a way to hide chat content while sharing my screen.',
      role: 'Creator & Systems Engineer: Rust backend, Tauri v2 configuration, native OS integration, and cross-platform release pipeline.',
      decisions: [
        {
          title: 'Rust & Tauri v2',
          body: 'Leveraged native operating system WebViews (Apple WebKit on macOS, Edge WebView2 on Windows, WebKitGTK on Linux) instead of bundling an entire browser.',
        },
        {
          title: 'Encrypted blob stream interception',
          body: 'Intercepted encrypted media and document download blobs directly within the webview stream, solving stuck document viewer bugs and routing files straight into a persistent user downloads directory.',
        },
        {
          title: 'Deep desktop OS integration',
          body: 'Implemented native macOS Cocoa menus (Cmd+C/V/Z), dynamic unread badge count on the macOS Dock, system tray integration across platforms, and single-instance process mutex.',
        },
        {
          title: 'Workplace privacy & power controls',
          body: 'Built hotkey-toggled privacy blur (Cmd+Shift+P) for sensitive chats in open-office environments, window pinning (Always on Top), and instant mute hotkeys.',
        },
      ],
      results: [
        'Signed multi-platform releases on GitHub (v0.2.8): macOS universal/arm64 (.dmg), Windows (.exe/.msi), Linux (.deb/.AppImage/.rpm)',
      ],
    },
    kasbadminton: {
      problem:
        'Tracking badminton shuttlecock usage per pair and splitting court fees manually across club members is chaotic, prone to missed debts, and creates ledger friction during sessions.',
      role: 'Solo Architect & Fullstack Engineer: end-to-end rewrite from v2 (Next.js/Prisma) to v4 (Go + SvelteKit static embedded), data migration, and live operations.',
      decisions: [
        {
          title: 'Single binary delivery with go:embed',
          body: 'Compiled SvelteKit static SPA directly into the Go binary using go:embed. The VPS runs one executable without a separate Node.js runtime.',
        },
        {
          title: 'Realtime session sync via Server-Sent Events (SSE)',
          body: 'Chose unidirectional SSE over WebSockets for live match, debt, and balance updates across active courts — eliminating ping/pong connection overhead and saving mobile battery.',
        },
        {
          title: 'Dynamic QRIS & offline court-ready PWA',
          body: 'Generated exact-amount dynamic QRIS images on the client side with text-sharing fallbacks, paired with service worker caching for reliable operation in indoor courts with weak cellular signal.',
        },
        {
          title: 'Domain-driven idempotent debt reconciliation',
          body: 'Structured transactional balance state machines (player_balances) with goose migrations, so that running the same reconciliation twice does not duplicate a charge.',
        },
      ],
      results: [
        'Live and actively used in weekly production at kasbadminton.com',
        'Native arm64 automated CI/CD deployment with /healthz verification',
        '99+ domain tests covering business rules and balance calculations',
      ],
    },
    nativedesign: {
      problem:
        'AI coding agents (Claude, Cursor, Copilot) frequently generate mobile and desktop UIs that feel like 2017 web wrappers — hardcoded hex colors, hamburger drawers on iOS, and non-standard layouts.',
      role: 'Author & Systems Designer: engineered the deterministic multi-platform rule engine, CLI auditor, and design guidelines.',
      decisions: [
        {
          title: 'Deterministic AST anti-slop rules',
          body: 'Built strict parsing rules for SwiftUI, Jetpack Compose, WinUI, and Libadwaita code to detect and reject web-wrapper patterns, raw hex color literals, and non-platform idioms.',
        },
        {
          title: 'Authentic 2026 platform sub-engines',
          body: 'Formulated precise specifications for Apple Liquid Glass (floating translucent capsules, spring physics), Android 17 M3 Expressive (dynamic color, predictive back), and GNOME Libadwaita AdwHeaderBar.',
        },
        {
          title: 'Strict hit-target & ergonomics enforcement',
          body: 'Enforced 44×44pt minimum touch targets for Apple and 48×48dp for Android with 8dp separation grids, eliminating thumb-frustrating micro-buttons.',
        },
        {
          title: 'Semantic theme token mapping',
          body: 'Mandated semantic system tokens (systemBackground, colorScheme.surface) over static colors to guarantee resilience across system Dark Mode and high-contrast accessibility modes.',
        },
      ],
      results: [
        'Open-source CLI tool and AI agent skill with MIT license',
        'Comprehensive Rosetta Stone matrix bridging design tokens across 4 OS ecosystems',
        'Deterministic scorecard auditing native UI codebases automatically',
      ],
    },
    statuswahd: {
      problem:
        'WhatsApp can blur fine details when compressing a video for Status. I wanted a way to prepare the video on a phone without installing a separate editor.',
      role: 'I built the React and TypeScript PWA, the video processing pipeline, and the WhatsApp delivery flow.',
      decisions: [
        {
          title: 'Local processing',
          body: 'FFmpeg runs in the browser via WebAssembly. Users can prepare videos without uploading the original file.',
        },
        {
          title: 'A separate worker',
          body: 'A Web Worker handles encoding so the main thread can respond to user input.',
        },
        {
          title: 'Consistent output',
          body: 'The encoder produces H.264 video at 29.97 fps with BT.709 color metadata.',
        },
        {
          title: 'Optional delivery',
          body: 'In the local workflow, tapping Send uploads the compressed file for delivery to the user’s WhatsApp chat. Server-side processing uses a separate upload.',
        },
      ],
      results: [
        '1080p video compression on the device',
        'Optional delivery to a personal WhatsApp chat',
        'statuswahd.ryanprayoga.dev',
      ],
    },
  },
  id: {
    putraselamatmakmur: {
      problem:
        'Pelanggan perlu menemukan layanan forklift yang cocok dan menghubungi teknisi. Tim operasional juga perlu mengatur penugasan dan tagihan.',
      role: 'Saya menyusun kebutuhan bersama klien, membangun situs dan aplikasi internal, lalu menjalankannya di server.',
      decisions: [
        {
          title: 'Mulai dari kebutuhan pelanggan',
          body: 'Saya menyusun katalog berdasarkan layanan dan menghubungkan setiap permintaan ke WhatsApp.',
        },
        {
          title: 'Pisahkan alur pelanggan dan staf',
          body: 'Saya memakai SvelteKit untuk halaman publik dan Go untuk penugasan serta tagihan. Caddy mengarahkan permintaan di VPS Linux.',
        },
        {
          title: 'Permudah pencarian lokal',
          body: 'Saya menambahkan data terstruktur dan informasi wilayah layanan di halaman publik.',
        },
      ],
      results: ['Katalog layanan aktif dengan kontak WhatsApp', 'Aplikasi internal untuk penugasan dan tagihan'],
    },
    whatsappdesk: {
      problem: 'Saya ingin memakai pintasan desktop dan menyamarkan isi percakapan saat berbagi layar.',
      role: 'Creator & Systems Engineer: backend Rust, konfigurasi Tauri v2, integrasi native OS, dan pipeline rilis multi-platform.',
      decisions: [
        {
          title: 'Rust & Tauri v2',
          body: 'Memanfaatkan engine WebView bawaan OS (WebKit di macOS, WebView2 di Windows, WebKitGTK di Linux) tanpa menyertakan seluruh browser.',
        },
        {
          title: 'Pencegatan stream unduhan berkas terenkripsi',
          body: 'Mencegat blob unduhan media dan dokumen terenkripsi langsung di stream webview, menyelesaikan masalah viewer macet dan menyimpan berkas otomatis ke direktori unduhan persisten.',
        },
        {
          title: 'Integrasi platform desktop mendalam',
          body: 'Mengimplementasikan menu Cocoa native di macOS (Cmd+C/V/Z), sinkronisasi badge jumlah pesan belum dibaca di Dock macOS, system tray lintas platform, dan mutex single-instance.',
        },
        {
          title: 'Kontrol privasi & produktivitas kerja',
          body: 'Membangun fitur blur privasi cepat (Cmd+Shift+P) untuk menyamarkan pesan di tempat umum, fitur pin jendela (Always on Top), dan tombol mute audio seketika.',
        },
      ],
      results: [
        'Rilis resmi multi-platform di GitHub (v0.2.8): macOS universal (.dmg), Windows (.exe/.msi), Linux (.deb/.AppImage/.rpm)',
      ],
    },
    kasbadminton: {
      problem:
        'Pencatatan konsumsi kok per pair dan pembagian iuran sewa lapangan badminton secara manual sangat rawan selisih, utang terlewat, dan memicu ketidaknyamanan antarpemain.',
      role: 'Solo Architect & Fullstack Engineer: rewrite total dari v2 (Next.js/Prisma) ke v4 (Go + SvelteKit static embedded), migrasi data, dan operasional live.',
      decisions: [
        {
          title: 'Distribusi single binary lewat go:embed',
          body: 'Mengompilasi SPA SvelteKit static langsung ke dalam binary Go menggunakan go:embed. Di VPS, saya cukup menjalankan satu berkas tanpa perlu memasang Node.js.',
        },
        {
          title: 'Sinkronisasi realtime via Server-Sent Events (SSE)',
          body: 'Memilih SSE satu arah dibanding WebSocket untuk pembaruan sesi live, utang, dan saldo pemain di lapangan — memangkas overhead koneksi ping/pong dan sangat hemat baterai HP.',
        },
        {
          title: 'QRIS dinamis & PWA offline-first untuk GOR',
          body: 'Membuat QRIS dinamis dengan nominal pas di sisi klien beserta fallback share teks, dipadu caching service worker agar aplikasi tetap lancar di dalam GOR dengan sinyal lemah.',
        },
        {
          title: 'Rekonsiliasi saldo utang idempoten berbasis domain',
          body: 'Menyusun state machine saldo pemain (player_balances) dengan migrasi goose, agar rekonsiliasi berulang tidak menggandakan tagihan.',
        },
      ],
      results: [
        'Live dan aktif digunakan setiap pekan di kasbadminton.com',
        'Auto-deploy CI/CD arm64 native dengan verifikasi /healthz',
        'Lebih dari 99 pengujian logika bisnis, termasuk perhitungan kas',
      ],
    },
    nativedesign: {
      problem:
        'AI coding agents (Claude, Cursor, Copilot) sering menghasilkan UI mobile dan desktop yang terasa seperti web wrapper era 2017 — warna hex hardcoded, tombol hamburger di iOS, dan layout non-standar.',
      role: 'Author & Systems Designer: merancang engine aturan deterministik multi-platform, CLI auditor, dan panduan desain platform.',
      decisions: [
        {
          title: 'Aturan deterministik AST anti-slop',
          body: 'Membangun aturan parsing ketat untuk kode SwiftUI, Jetpack Compose, WinUI, dan Libadwaita guna mendeteksi dan menolak pola web-wrapper, warna hex mentah, dan idiom non-native.',
        },
        {
          title: 'Sub-engine platform resmi standar 2026',
          body: 'Merumuskan spesifikasi autentik untuk Apple Liquid Glass (kapsul mengambang, spring physics), Android 17 M3 Expressive (dynamic color, predictive back), dan GNOME AdwHeaderBar.',
        },
        {
          title: 'Penegakan hit-target & ergonomi ketat',
          body: 'Menegakkan target sentuh minimum 44×44pt di Apple dan 48×48dp di Android dengan grid spasi 8dp, melenyapkan tombol-tombol mikro yang menyulitkan jempol.',
        },
        {
          title: 'Pemetaan token tema semantik',
          body: 'Mewajibkan penggunaan token sistem semantik (systemBackground, colorScheme.surface) dibanding warna statis agar tampilan tetap adaptif di Dark Mode dan mode kontras tinggi.',
        },
      ],
      results: [
        'Tool CLI dan skill AI agent open-source dengan lisensi MIT',
        'Dokumentasi matriks Rosetta Stone perbandingan token di 4 ekosistem OS',
        'Scorecard deterministik untuk mengaudit codebase UI native secara otomatis',
      ],
    },
    statuswahd: {
      problem:
        'Kompresi Status WhatsApp bisa membuat detail video tampak buram. Saya ingin pengguna bisa menyiapkan video di ponsel tanpa memasang aplikasi penyunting tambahan.',
      role: 'Saya membangun PWA dengan React dan TypeScript, pemrosesan video, serta alur pengiriman ke WhatsApp.',
      decisions: [
        {
          title: 'Pemrosesan lokal',
          body: 'FFmpeg berjalan di browser melalui WebAssembly. Pengguna bisa menyiapkan video tanpa mengunggah berkas asli.',
        },
        {
          title: 'Proses latar belakang',
          body: 'Web Worker menangani kompresi agar antarmuka tetap merespons input pengguna.',
        },
        {
          title: 'Format keluaran',
          body: 'Encoder menghasilkan video H.264 pada 29,97 fps dengan metadata warna BT.709.',
        },
        {
          title: 'Pengiriman opsional',
          body: 'Pada alur lokal, tombol Kirim mengunggah hasil kompresi untuk diteruskan ke WhatsApp. Pemrosesan di server menggunakan unggahan terpisah.',
        },
      ],
      results: [
        'Kompresi video 1080p di perangkat pengguna',
        'Pilihan pengiriman ke chat WhatsApp pribadi',
        'statuswahd.ryanprayoga.dev',
      ],
    },
  },
};
