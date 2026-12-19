import { projects } from './projects';

/**
 * Konfigurasi kontak layanan freelance pembuatan web portofolio & bisnis.
 * whatsappNumber WAJIB format internasional tanpa '+' (62...), bukan angka
 * placeholder — seluruh CTA halaman freelance bergantung pada nilai ini dan
 * dijaga oleh tests/unit/freelance-copy.test.ts.
 */
export const FREELANCE_CONFIG = {
  whatsappNumber: '6283878727519',
  email: 'developer@ryanprayoga.dev',
  github: 'https://github.com/ryan-prayoga',
  linkedin: 'https://www.linkedin.com/in/ryanprayogaaa',
  mainPortfolioUrl: 'https://ryanprayoga.dev',
  freelanceUrl: 'https://freelance.ryanprayoga.dev',
} as const;

export function getWhatsAppUrl(text: string): string {
  return `https://wa.me/${FREELANCE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const businessShowcases = [
  {
    project: projects.find((p) => p.slug === 'kasbadminton')!,
    detail: { id: 'Kas dan turnamen', en: 'Finances and tournaments' },
    client: false,
    type: { id: 'Aplikasi komunitas olahraga', en: 'Sports club app' },
    body: {
      id: 'Pengurus bisa mencatat iuran, membagi biaya lapangan dan mengatur pertandingan. Anggota bisa mengecek saldo dan membayar lewat QRIS dari HP.',
      en: 'Organisers track dues, split court fees and manage matches. Members can check their balance and pay via QRIS on their phones.',
    },
  },
  {
    project: projects.find((p) => p.slug === 'putraselamatmakmur')!,
    detail: { id: 'Katalog layanan', en: 'Service catalogue' },
    client: true,
    type: { id: 'Website jasa forklift', en: 'Forklift services' },
    body: {
      id: 'Pelanggan bisa mengecek layanan dan wilayah servis sebelum menghubungi teknisi lewat WhatsApp. Tim internal punya aplikasi sendiri untuk mengatur penugasan dan tagihan.',
      en: 'Customers can check service coverage and reach a technician on WhatsApp. Staff manage dispatch and invoices in a separate internal app.',
    },
  },
  {
    project: projects.find((p) => p.slug === 'statuswahd')!,
    detail: { id: 'Perbandingan hasil', en: 'Quality comparison' },
    client: false,
    type: { id: 'Aplikasi foto dan video', en: 'Photo and video app' },
    body: {
      id: 'Pemilik usaha bisa menyiapkan foto produk dan video promosi untuk Status WhatsApp langsung dari browser HP. Pilih file, lalu kirim hasil Full HD ke WhatsApp tanpa perlu membuat akun.',
      en: 'Business owners can prepare product photos and promotional videos for WhatsApp Status in their phone browser. They can send the Full HD result to WhatsApp without creating an account.',
    },
  },
];
export const faqItems = [
  {
    question: { id: 'Apa yang perlu saya siapkan untuk konsultasi?', en: 'What should I bring to the first chat?' },
    answer: {
      id: 'Cukup ceritakan usaha Anda dan apa yang ingin pelanggan lakukan di website. Kalau ada, kirim juga foto, tautan media sosial, atau contoh website yang Anda suka. Konsultasi awal gratis.',
      en: 'Tell me about your business and what visitors should be able to do. Photos, social links and reference sites are helpful if you have them. The initial consultation is free.',
    },
  },
  {
    question: { id: 'Bagaimana kalau anggaran saya terbatas?', en: 'Can we work within a budget?' },
    answer: {
      id: 'Saya bantu pilih fitur yang perlu ada saat peluncuran dan yang bisa menyusul. Anda akan menerima usulan pekerjaan dan estimasi untuk disetujui sebelum saya mulai.',
      en: 'I’ll help you decide what to launch first and what can wait. You’ll get a scope and estimate to approve before work begins.',
    },
  },
  {
    question: { id: 'Berapa lama pengerjaannya?', en: 'How long does it take?' },
    answer: {
      id: 'Waktunya bergantung pada jumlah halaman, kesiapan materi, dan fitur. Saya akan mengusulkan jadwal demo dan peluncuran setelah kita menyepakati kebutuhan.',
      en: 'Timing depends on the pages, features and available content. Once we agree on the scope, I’ll propose dates for a demo and launch.',
    },
  },
  {
    question: { id: 'Bagaimana dengan domain dan hosting?', en: 'What about the domain and hosting?' },
    answer: {
      id: 'Anda bisa memakai domain yang sudah ada atau mendaftarkan domain baru atas nama Anda. Sebelum mulai, saya jelaskan pilihan hosting, jadwal perpanjangan, dan akses yang Anda terima.',
      en: 'Use an existing domain or register a new one in your name. I’ll explain hosting options, renewals and account access before we start.',
    },
  },
  {
    question: { id: 'Bisa minta perubahan setelah website online?', en: 'Can I request changes after launch?' },
    answer: {
      id: 'Bisa. Kita sepakati batas revisi, masa dukungan, dan cara memperbarui konten di awal. Untuk fitur baru, saya jelaskan dulu dampaknya pada pekerjaan dan jadwal sebelum Anda memutuskan.',
      en: 'Yes. We’ll agree on revisions, support and content updates upfront. For new features, I’ll explain the scope and timing before you decide.',
    },
  },
];
