import aboutBackdrop from '../assets/hero-about-layered-backdrop.webp';
import aboutCutout from '../assets/hero-about-layered-cutout-v4.webp';
import insightsBackdrop from '../assets/hero-insights-layered-backdrop.webp';
import insightsCutout from '../assets/hero-insights-layered-cutout.webp';
import servicesBackdrop from '../assets/hero-services-layered-backdrop-v3.webp';
import servicesCutout from '../assets/hero-services-layered-cutout-v4.webp';
import industriesBackdrop from '../assets/hero-industries-layered-backdrop.webp';
import industriesCutout from '../assets/hero-industries-layered-cutout.webp';
import experiencesBackdrop from '../assets/hero-experiences-layered-backdrop.webp';
import experiencesCutout from '../assets/hero-experiences-layered-cutout-v4.webp';

// Source-space framing excludes transparent top padding, with an 8px visible-pixel reserve.
export const layeredHeroes = {
 services: {
  backdrop: servicesBackdrop, cutout: servicesCutout, photoTop: 297, destination: 'contact',
  content: {
   id: {titleStart:'Layanan', titleLines:[], lead:'Kami bantu urus izin usaha, menyiapkan dokumen, dan menjelaskan langkah yang perlu dijalani.', cta:'Mulai Konsultasi', alt:'Empat profesional menelaah dokumen perizinan bersama di meja konsultasi.', left:'Dari perencanaan hingga izin berjalan', right:'Solusi perizinan untuk pertumbuhan bisnis'},
   en: {titleStart:'Services', titleLines:[], lead:'We help with business permits, prepare the paperwork, and explain what needs to happen next.', cta:'Start a Consultation', alt:'Four professionals reviewing permit documents together at a consultation desk.', left:'From planning to permits in place', right:'Permit support for business growth'}
  }
 },
 industries: {
  backdrop: industriesBackdrop, cutout: industriesCutout, photoTop: 27, destination: 'contact',
  content: {
   id: {titleStart:'Industri', titleLines:[], lead:'Ceritakan kegiatan usaha Anda, lalu kami bantu cek izin yang perlu disiapkan dan langkah berikutnya.', cta:'Jadwalkan Konsultasi', alt:'Seorang insinyur menjelaskan lokasi kepada dua profesional yang membawa dokumen.', left:'Sektor yang berkembang membutuhkan kepastian perizinan', right:'Dari industri untuk pertumbuhan berkelanjutan'},
   en: {titleStart:'Industries', titleLines:[], lead:'Tell us about your business, and we’ll help check which permits you need and what to do next.', cta:'Schedule a Consultation', alt:'An engineer explaining a site to two professionals carrying documents.', left:'Growing sectors need clarity on permits', right:'From industry to sustainable growth'}
  }
 },
 experiences: {
  backdrop: experiencesBackdrop, cutout: experiencesCutout, photoTop: 273, destination: '#experiences',
  content: {
   id: {titleStart:'Our Experiences', titleLines:[], lead:'Lihat proyek yang pernah kami dampingi dan bagaimana kami membantu klien melewati prosesnya.', cta:'Jelajahi Pendekatan Kami', alt:'Empat profesional memeriksa gambar teknis dan rencana proyek bersama.', left:'Pemahaman konteks yang lebih mendalam', right:'Arahan proses yang terukur dan realistis'},
   en: {titleStart:'Our Experiences', titleLines:[], lead:'See projects we’ve supported and how we helped our clients move through each process.', cta:'Explore Our Approach', alt:'Four professionals reviewing technical drawings and project plans together.', left:'A deeper understanding of context', right:'Measured and realistic process guidance'}
  }
 },
 insights: {
  backdrop: insightsBackdrop, cutout: insightsCutout, photoTop: 56, destination: '#latest-insights',
  content: {
   id: {titleStart:'Insight', titleLines:[], lead:'Baca panduan soal izin dan aturan usaha, lalu cari tahu langkah yang bisa Anda ambil selanjutnya.', cta:'Baca Insight Kami', alt:'Dua profesional mendiskusikan buku panduan, dokumen dan tablet.', left:'Analisis praktis untuk keputusan lebih tepat', right:'Perspektif hukum untuk pertumbuhan bisnis'},
   en: {titleStart:'Insights', titleLines:[], lead:'Read our guides to business permits and rules, and find out what you can do next.', cta:'Read Our Insights', alt:'Two professionals discussing a reference book, documents and a tablet.', left:'Practical analysis for better decisions', right:'Legal perspectives for business growth'}
  }
 },
 about: {
  backdrop: aboutBackdrop, cutout: aboutCutout, photoTop: 273, destination: '#team',
  content: {
   id: {titleStart:'Tim Kami', titleLines:['Untuk Perizinan Anda'], lead:'Kami membantu Anda memahami izin usaha dan menyiapkan langkah yang perlu dijalani.', cta:'Kenali Tim Kami', alt:'Lima anggota tim berdiskusi bersama di sekitar laptop dan dokumen.', left:'Tim di balik pertumbuhan bisnis Anda', right:'Manusia, pengalaman, solusi berdampak'},
   en: {titleStart:'Our Team', titleLines:['For Your Permits'], lead:'We help you understand business permits and prepare for the steps ahead.', cta:'Meet Our Team', alt:'Five team members discussing documents around a laptop.', left:'The team behind your business growth', right:'People, experience and meaningful solutions'}
  }
 }
} as const;
export type LayeredHeroPage = keyof typeof layeredHeroes;
