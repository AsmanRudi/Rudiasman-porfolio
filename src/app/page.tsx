import Link from 'next/link';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { services } from '@/data/services';
import { pageMetadata, siteUrl, whatsappUrl } from '@/data/site';

export const metadata = pageMetadata('Jasa Website & Aplikasi Bisnis | Rudi Asman Salim', 'Pembuatan website bisnis, aplikasi dashboard, dan integrasi AI oleh Rudi Asman Salim. Lihat proyek dan diskusikan kebutuhan Anda via WhatsApp.', '/');

export default function Home() {
  const profile = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: siteUrl,
    mainEntity: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Rudi Asman Salim', url: siteUrl, image: `${siteUrl}/images/profile.jpeg`, jobTitle: 'Full-Stack Developer', sameAs: ['https://github.com/AsmanRudi', 'https://www.linkedin.com/in/rudiasmansalim/'], knowsAbout: ['Web development', 'React', 'Next.js', 'API integration'] },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
    <HeroSection />
    <FeaturedProjectsSection />
    <section id="services" className="section surface-section"><div className="container">
      <p className="eyebrow">Layanan pengembangan</p><div className="section-heading"><h2 className="section-title">Apa yang ingin Anda bangun?</h2><p>Pilih kebutuhan yang paling dekat dengan bisnis Anda. Lingkup, waktu, dan biaya dibahas berdasarkan kebutuhan proyek.</p></div>
      <div className="project-grid">{services.map((service, index) => <article className="service-card" key={service.slug}><span className="service-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.summary}</p><Link href={`/layanan/${service.slug}`} className="text-link">Pelajari layanan →</Link></article>)}</div>
    </div></section>
    <section id="about" className="section"><div className="container about-grid">
      <div><p className="eyebrow">Tentang saya</p><h2 className="section-title">Kenali developer di balik proyeknya.</h2><p className="body-copy">Saya Rudi Asman Salim, Full-Stack Developer dari Indonesia. Proyek saya mencakup website bisnis, aplikasi pengelolaan data, serta integrasi layanan AI dan API.</p><p className="body-copy">Saya menggunakan bantuan AI dalam proses pengembangan, disertai peninjauan kode dan pengujian sesuai lingkup pekerjaan.</p><Link href="/for-recruiters" className="text-link" lang="en">View my developer profile →</Link></div>
      <div id="skills" className="stack-panel"><h3>Teknologi yang saya gunakan</h3><p className="body-copy">Pemilihan teknologi mengikuti kebutuhan aplikasi dan lingkup proyek.</p><div className="tag-list">{['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Google Gemini API', 'Git', 'Docker'].map(tech => <span key={tech}>{tech}</span>)}</div><a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className="text-link">Lihat kode di GitHub ↗</a></div>
    </div></section>
    <section id="process" className="section surface-section"><div className="container"><p className="eyebrow">Proses pengerjaan</p><div className="section-heading"><h2 className="section-title">Mulai dari percakapan.</h2><p>Alur kerja dibagi menjadi langkah yang bisa ditinjau bersama.</p></div>
      <ol className="process-list"><li><h3>Bahas kebutuhan</h3><p>Tentukan tujuan, pengguna, fitur utama, dan materi yang tersedia.</p></li><li><h3>Rancang & bangun</h3><p>Susun antarmuka, alur data, dan integrasi sesuai lingkup yang disepakati.</p></li><li><h3>Uji & tinjau</h3><p>Periksa alur utama, tampilan responsif, serta masukan sebelum deployment.</p></li></ol>
      <details className="detail-panel"><summary>Bagaimana aplikasi dan integrasi AI dibangun?</summary><div className="detail-content"><p>Antarmuka berkomunikasi dengan backend melalui API. Backend menangani validasi, akses data, dan koneksi ke layanan eksternal. Database dipilih sesuai kebutuhan data.</p><p>Untuk fitur AI, permintaan dikirim melalui backend agar kredensial provider tetap berada di server. Respons serta kegagalan layanan perlu ditangani, dan hasilnya ditinjau sesuai penggunaan.</p></div></details>
    </div></section>
    <section id="contact" className="section"><div className="container contact-panel"><p className="eyebrow">Diskusikan proyek Anda</p><h2>Punya kebutuhan website atau aplikasi?</h2><p>Ceritakan jenis bisnis, fitur yang dibutuhkan, dan waktu yang Anda rencanakan. Kita mulai dari sana.</p><div className="actions"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="action-primary">Diskusikan proyek via WhatsApp</a><a href="mailto:rudydanjer@gmail.com" className="action-secondary">Kirim email</a></div><p className="recruiter-note" lang="en">Looking for a remote developer? <Link href="/for-recruiters">View my profile and project work →</Link></p></div></section>
  </>;
}
