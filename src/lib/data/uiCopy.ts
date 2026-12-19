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
  facts: { years: string; apps: string; teamSize: string; latency: string };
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
        'I’ve spent 4+ years building web and mobile apps for government and business clients. At Traspac, I was promoted to lead a team of five across 3–5 concurrent projects.',
      downloadCv: 'Download CV',
      contact: 'Email me',
      photoAlt: 'Ryan Prayoga',
      sketchHintHover: 'hover to erase ✎',
      sketchHintTap: 'tap to erase ✎',
      sketchHintReset: 'tap to re-sketch ↺',
      proofsLabel: 'Career highlights',
      resketchHint: 'hover card to re-sketch ✎',
      resketchTitle: 'Hover to re-sketch frame',
    },
    facts: {
      years: 'Years of experience',
      apps: 'Production apps',
      teamSize: 'Team size',
      latency: 'Lower API latency',
    },
    experience: { label: 'Experience', heading: 'Where I have worked' },
    work: {
      label: 'Selected work',
      heading: 'Selected case studies',
      intro: 'Explore the problems I tackled, the decisions I made and the software I shipped.',
      caseStudy: 'Read case study',
      visit: 'Visit live',
      source: 'Source',
      npm: 'View on npm',
      clientTag: 'Client work',
    },
    skills: { label: 'Skills', heading: 'What I work with' },
    education: { label: 'Education', heading: 'Education & languages', languages: 'Languages' },
    contact: {
      label: 'Contact',
      heading: 'Let’s talk.',
      body: 'I’m open to full-time roles as a Full Stack Developer, Backend Engineer or Technical Lead.',
      emailCta: 'Send email',
      emailNote: 'Onsite, hybrid or remote · Based in Tangerang',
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
        'Selama 4+ tahun saya membangun aplikasi web dan mobile untuk instansi pemerintah dan perusahaan. Di Traspac, saya dipromosikan untuk memimpin tim beranggotakan lima orang yang menangani 3–5 proyek sekaligus.',
      downloadCv: 'Unduh CV',
      contact: 'Kirim email',
      photoAlt: 'Ryan Prayoga',
      sketchHintHover: 'sorot untuk hapus ✎',
      sketchHintTap: 'ketuk untuk hapus ✎',
      sketchHintReset: 'ketuk untuk sketsa ulang ↺',
      proofsLabel: 'Ringkasan pengalaman',
      resketchHint: 'sorot kartu untuk sketsa ulang ✎',
      resketchTitle: 'Sorot untuk sketsa ulang bingkai',
    },
    facts: {
      years: 'Tahun pengalaman',
      apps: 'Aplikasi dirilis',
      teamSize: 'Anggota tim',
      latency: 'Latensi API turun',
    },
    experience: { label: 'Pengalaman', heading: 'Tempat saya bekerja' },
    work: {
      label: 'Karya pilihan',
      heading: 'Studi kasus proyek pilihan',
      intro: 'Lihat masalah yang saya tangani, pilihan teknis saya, dan hasilnya.',
      caseStudy: 'Baca studi kasus',
      visit: 'Buka situs',
      source: 'Source',
      npm: 'Lihat di npm',
      clientTag: 'Kerja klien',
    },
    skills: { label: 'Skill', heading: 'Yang saya pakai bekerja' },
    education: { label: 'Pendidikan', heading: 'Pendidikan & bahasa', languages: 'Bahasa' },
    contact: {
      label: 'Kontak',
      heading: 'Ngobrol, yuk.',
      body: 'Saya terbuka untuk posisi penuh waktu sebagai Full Stack Developer, Backend Engineer, atau Technical Lead.',
      emailCta: 'Kirim email',
      emailNote: 'Di kantor, hybrid, atau remote · Domisili Tangerang',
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
      visit: 'Buka situs',
      source: 'Source',
    },
  },
};
