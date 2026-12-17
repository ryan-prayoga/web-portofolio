export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];

export interface UiCopy {
  nav: { experience: string; work: string; skills: string; contact: string };
  status: string;
  /** Singkatan label gambar bernomor, mis. "fig. 01" */
  fig: string;
  hero: {
    positioning: string;
    downloadCv: string;
    contact: string;
    photoAlt: string;
    sketchHintHover: string;
    sketchHintTap: string;
    sketchHintReset: string;
    proofsLabel: string;
    resketchHint: string;
    resketchTitle: string;
  };
  facts: { years: string; apps: string; shipped: string; based: string };
  experience: { label: string; heading: string };
  work: {
    label: string;
    heading: string;
    intro: string;
    caseStudy: string;
    visit: string;
    source: string;
    npm: string;
    clientTag: string;
    moreLabel: string;
    moreNote: string;
  };
  skills: { label: string; heading: string };
  education: { label: string; heading: string; languages: string };
  contact: { label: string; heading: string; body: string; emailCta: string; emailNote: string };
  footer: { note: string; backToTop: string };
  a11y: { home: string; toggleMenu: string; mobileNav: string; language: string; sectionNav: string };
  caseStudy: {
    back: string;
    problem: string;
    role: string;
    architecture: string;
    decisions: string;
    results: string;
    stack: string;
    visit: string;
    source: string;
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  en: {
    nav: { experience: 'Experience', work: 'Work', skills: 'Skills', contact: 'Contact' },
    status: 'Open to work',
    fig: 'fig.',
    hero: {
      positioning:
        'I’ve spent 4+ years building web and mobile apps for government and business clients. At Traspac, I led a team of five across 3–5 concurrent projects.',
      downloadCv: 'Download CV',
      contact: 'Email me',
      photoAlt: 'Ryan Prayoga',
      sketchHintHover: 'hover to erase ✎',
      sketchHintTap: 'tap to erase ✎',
      sketchHintReset: 'tap to re-sketch ↺',
      proofsLabel: 'Key production proofs',
      resketchHint: 'hover card to re-sketch ✎',
      resketchTitle: 'Hover to re-sketch frame',
    },
    facts: { years: 'Years experience', apps: 'Production apps', shipped: 'Systems shipped', based: 'Based in' },
    experience: { label: 'Experience', heading: 'Where I have worked' },
    work: {
      label: 'Selected work',
      heading: 'Featured projects, in depth',
      intro: 'Every claim below is backed by code, tests, or a live deployment — not slideware.',
      caseStudy: 'Read case study',
      visit: 'Visit live',
      source: 'Source',
      npm: 'View on npm',
      clientTag: 'Client work',
      moreLabel: 'More projects',
      moreNote: 'client delivery, desktop & civic platforms',
    },
    skills: { label: 'Skills', heading: 'What I work with' },
    education: { label: 'Education', heading: 'Education & languages', languages: 'Languages' },
    contact: {
      label: 'Contact',
      heading: 'Let’s talk.',
      body: 'Open for fullstack and backend roles.',
      emailCta: 'Send email',
      emailNote: 'Fastest response time · Open for direct conversation',
    },
    footer: { note: '', backToTop: 'Back to top' },
    a11y: {
      home: 'Ryan Prayoga, home',
      toggleMenu: 'Toggle menu',
      mobileNav: 'Mobile navigation',
      language: 'Language',
      sectionNav: 'Section navigation',
    },
    caseStudy: {
      back: 'All work',
      problem: 'Problem',
      role: 'My role',
      architecture: 'How it fits together',
      decisions: 'Technical decisions',
      results: 'Results',
      stack: 'Stack',
      visit: 'Visit live',
      source: 'Source',
    },
  },
  id: {
    nav: { experience: 'Pengalaman', work: 'Karya', skills: 'Skill', contact: 'Kontak' },
    status: 'Terbuka untuk peluang',
    fig: 'gbr.',
    hero: {
      positioning:
        'Selama 4+ tahun saya membangun aplikasi web dan mobile untuk instansi pemerintah dan perusahaan. Di Traspac, saya memimpin tim beranggotakan lima orang yang menangani 3–5 proyek sekaligus.',
      downloadCv: 'Unduh CV',
      contact: 'Kirim email',
      photoAlt: 'Ryan Prayoga',
      sketchHintHover: 'sorot untuk hapus ✎',
      sketchHintTap: 'ketuk untuk hapus ✎',
      sketchHintReset: 'ketuk untuk sketsa ulang ↺',
      proofsLabel: 'Bukti kerja production',
      resketchHint: 'sorot kartu untuk sketsa ulang ✎',
      resketchTitle: 'Sorot untuk sketsa ulang bingkai',
    },
    facts: { years: 'Tahun pengalaman', apps: 'Aplikasi production', shipped: 'Sistem dirilis', based: 'Berbasis di' },
    experience: { label: 'Pengalaman', heading: 'Tempat saya bekerja' },
    work: {
      label: 'Karya pilihan',
      heading: 'Proyek unggulan, mendalam',
      intro: 'Semua klaim di bawah didukung kode, test, atau deployment live — bukan sekadar slide.',
      caseStudy: 'Baca case study',
      visit: 'Lihat live',
      source: 'Source',
      npm: 'Lihat di npm',
      clientTag: 'Kerja klien',
      moreLabel: 'Proyek lainnya',
      moreNote: 'proyek klien, desktop & platform civic',
    },
    skills: { label: 'Skill', heading: 'Yang saya pakai bekerja' },
    education: { label: 'Pendidikan', heading: 'Pendidikan & bahasa', languages: 'Bahasa' },
    contact: {
      label: 'Kontak',
      heading: 'Ngobrol, yuk.',
      body: 'Terbuka untuk peran fullstack dan backend.',
      emailCta: 'Kirim email',
      emailNote: 'Respons paling cepat · Terbuka untuk ngobrol langsung',
    },
    footer: { note: '', backToTop: 'Ke atas' },
    a11y: {
      home: 'Ryan Prayoga, beranda',
      toggleMenu: 'Buka/tutup menu',
      mobileNav: 'Navigasi mobile',
      language: 'Bahasa',
      sectionNav: 'Navigasi bagian',
    },
    caseStudy: {
      back: 'Semua karya',
      problem: 'Masalah',
      role: 'Peran saya',
      architecture: 'Cara kerjanya',
      decisions: 'Keputusan teknis',
      results: 'Hasil',
      stack: 'Stack',
      visit: 'Lihat live',
      source: 'Source',
    },
  },
};
