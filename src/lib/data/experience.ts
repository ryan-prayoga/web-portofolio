import type { Locale } from './uiCopy';

export interface ExperienceRole {
  readonly title: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly duration: string;
  readonly summary: string;
  readonly bullets: readonly string[];
}

/**
 * Riwayat kerja — angka dan rentang waktu identik dengan CV ATS.
 * Bullet = dampak, bukan daftar tugas.
 */
export const experience: Record<Locale, readonly ExperienceRole[]> = {
  en: [
    {
      title: 'Team Lead & Fullstack Developer',
      company: 'PT Traspac Makmur Sejahtera',
      location: 'Jakarta, Indonesia',
      period: 'Sep 2024 — May 2026',
      duration: '1 yr 8 mos',
      summary: 'I led a five-person R&D team delivering 3–5 government projects at a time.',
      bullets: [
        'Set engineering priorities with stakeholders and ran weekly sprints across frontend and backend',
        'Introduced code reviews and mentored three engineers on development and project demos',
        'Resolved a data loading bottleneck by changing application code and adding database indexes',
      ],
    },
    {
      title: 'Fullstack Developer',
      company: 'PT Traspac Makmur Sejahtera',
      location: 'Jakarta, Indonesia',
      period: 'Apr 2022 — Sep 2024',
      duration: '2 yrs 5 mos',
      summary: 'I built web and mobile applications for government agencies and state-owned enterprises.',
      bullets: [
        'Maintained 5+ microservices for identity, learning and document processing with datasets exceeding one million records',
        'Reduced average API latency by about 40% by optimising SQL queries and caching frequently accessed data in Redis',
        'Built biometric sign-in, single sign-on and mobile features including GPS tracking and live chat',
        'Cut deployment time by 60% with GitHub Actions and GitLab CI on Linux',
      ],
    },
    {
      title: 'Freelance Fullstack Developer',
      company: 'Putra Selamat Makmur',
      location: 'Tangerang, Indonesia',
      period: 'May 2026 — Oct 2026',
      duration: '6 mos',
      summary: 'I built a public website and internal tools for a forklift service company.',
      bullets: [
        'Connected a SvelteKit service catalogue to WhatsApp and added structured data for local search',
        'Built dispatch and invoicing services in Go and deployed them on Linux with Caddy',
      ],
    },
  ],
  id: [
    {
      title: 'Team Lead & Fullstack Developer',
      company: 'PT Traspac Makmur Sejahtera',
      location: 'Jakarta, Indonesia',
      period: 'Sep 2024 — Mei 2026',
      duration: '1 thn 8 bln',
      summary:
        'Saya memimpin tim riset dan pengembangan beranggotakan lima orang untuk menangani 3–5 proyek pemerintah sekaligus.',
      bullets: [
        'Menyepakati prioritas bersama pemangku kepentingan dan mengatur sprint mingguan tim frontend dan backend',
        'Memperkenalkan tinjauan kode dan membimbing tiga engineer dalam pengembangan serta presentasi proyek',
        'Mempercepat pemuatan data dengan memperbaiki kode aplikasi dan menambahkan indeks database',
      ],
    },
    {
      title: 'Fullstack Developer',
      company: 'PT Traspac Makmur Sejahtera',
      location: 'Jakarta, Indonesia',
      period: 'Apr 2022 — Sep 2024',
      duration: '2 thn 5 bln',
      summary: 'Saya membangun aplikasi web dan mobile untuk instansi pemerintah dan BUMN.',
      bullets: [
        'Mengelola lebih dari lima layanan untuk identitas, pembelajaran, dan dokumen dengan data hingga lebih dari satu juta baris',
        'Menurunkan rata-rata latensi API sekitar 40% lewat optimasi kueri SQL dan penyimpanan sementara di Redis',
        'Membangun fitur autentikasi biometrik, SSO, pelacakan GPS, dan percakapan langsung di aplikasi mobile',
        'Mempersingkat waktu deployment hingga 60% dengan GitHub Actions dan GitLab CI di Linux',
      ],
    },
    {
      title: 'Freelance Fullstack Developer',
      company: 'Putra Selamat Makmur',
      location: 'Tangerang, Indonesia',
      period: 'Mei 2026 — Okt 2026',
      duration: '6 bln',
      summary: 'Saya membangun website dan aplikasi operasional untuk perusahaan jasa forklift.',
      bullets: [
        'Menghubungkan katalog SvelteKit ke WhatsApp dan menambahkan data terstruktur untuk pencarian lokal',
        'Membangun layanan penugasan dan tagihan dengan Go, lalu menjalankannya di Linux dengan Caddy',
      ],
    },
  ],
};
