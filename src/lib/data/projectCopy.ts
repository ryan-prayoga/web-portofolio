import type { ProjectSlug } from './projects';
import type { Locale } from './uiCopy';

export interface ProjectCopy {
  summary: string;
  focus: string;
}

export const projectCopy = {
  en: {
    whatsappdesk: {
      summary: 'A Rust and Tauri desktop client for WhatsApp with privacy blur, native menus and persistent sessions.',
      focus:
        'Native OS WebKit/WebView2/WebKitGTK integration, persistent session storage, privacy blur mode, permanent chat download interceptor, native Cocoa menu bar and Dock badges, signed multi-platform releases (.dmg, .exe, .deb, .AppImage).',
    },
    kasbadminton: {
      summary:
        'A badminton club app for tracking matches, splitting court fees and collecting QRIS payments. I built it with Go and SvelteKit.',
      focus:
        'Single binary deployment with SvelteKit SPA embedded in Go (chi/pgx), Server-Sent Events (SSE) for live session sync, automated goose schema migrations, and idempotent debt reconciliation (player_balances). Live in production at kasbadminton.com.',
    },
    nativedesign: {
      summary: 'An open-source CLI that checks native interface code against platform design guidelines.',
      focus:
        'Deterministic AST rule-checking for anti-AI-slop design, enforcing Apple Liquid Glass, Android 17 M3 Expressive, Windows 11 WinUI, and GNOME Libadwaita standards, strict touch targets (44pt/48dp), and semantic theme token validation.',
    },
    statuswahd: {
      summary: 'A browser app for compressing 1080p videos for WhatsApp Status.',
      focus: 'WebAssembly processes video on the device. Web Workers keep the interface responsive during compression.',
    },
    putraselamatmakmur: {
      summary: 'A forklift service catalogue with WhatsApp enquiries and internal tools for dispatch and invoicing.',
      focus:
        'Static-first SvelteKit with full prerender, curated image pipeline (127 photos → 12, WebP via sharp), JSON-LD LocalBusiness SEO, zero-trust deploy through Cloudflare Access. Lighthouse mobile: 90 / 100 / 100 / 92.',
    },
  },
  id: {
    whatsappdesk: {
      summary:
        'Aplikasi desktop WhatsApp berbasis Rust dan Tauri dengan mode privasi, menu bawaan sistem, dan sesi tersimpan.',
      focus:
        'Pemanfaatan WebKit/WebView2 bawaan OS, penyimpanan sesi persisten, mode privasi anti-intip, pencegatan unduhan chat permanen, Dock badge macOS native, rilis installer multi-platform (.dmg, .exe, .deb, .AppImage).',
    },
    kasbadminton: {
      summary:
        'Aplikasi klub badminton untuk mencatat pertandingan, membagi biaya lapangan, dan menerima pembayaran QRIS. Saya membangunnya dengan Go dan SvelteKit.',
      focus:
        'Satu binary Go (chi/pgx) dengan SvelteKit SPA ter-embed, Server-Sent Events (SSE) untuk sinkronisasi live pertandingan, migrasi schema goose terotomasi, dan rekonsiliasi saldo utang idempoten. Live di kasbadminton.com.',
    },
    nativedesign: {
      summary:
        'Alat baris perintah sumber terbuka untuk memeriksa kesesuaian kode antarmuka dengan panduan desain tiap platform.',
      focus:
        'Aturan deterministik anti-AI-slop untuk Apple Liquid Glass, Android 17 M3 Expressive, Windows 11 WinUI, dan GNOME Libadwaita, penegakan hit-target ketat (44pt/48dp), dan validasi token tema semantik.',
    },
    statuswahd: {
      summary: 'Aplikasi untuk mengompresi video 1080p bagi Status WhatsApp langsung di browser.',
      focus:
        'WebAssembly memproses video di perangkat pengguna. Web Workers menjaga antarmuka tetap responsif selama kompresi.',
    },
    putraselamatmakmur: {
      summary:
        'Katalog servis forklift dengan kontak WhatsApp dan aplikasi internal untuk mengatur penugasan dan tagihan.',
      focus:
        'SvelteKit static-first full prerender, pipeline kurasi gambar (127 foto → 12, WebP via sharp), SEO JSON-LD LocalBusiness, deploy zero-trust lewat Cloudflare Access. Lighthouse mobile: 90 / 100 / 100 / 92.',
    },
  },
} satisfies Record<Locale, Record<ProjectSlug, ProjectCopy>>;
