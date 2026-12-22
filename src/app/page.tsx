import Link from 'next/link';
import { servicesEn } from '@/data/translations';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection';
import { services } from '@/data/services';
import { pageMetadata, siteUrl, whatsappUrl } from '@/data/site';
import { homeCopy } from '@/data/translations';

export const metadata = pageMetadata('Jasa Website & Aplikasi Bisnis | Rudi Asman Salim', 'Pembuatan website bisnis, aplikasi dashboard, dan integrasi AI oleh Rudi Asman Salim.', '/');

export default function Home({ english = false }: { english?: boolean }) {
  const copy = english ? homeCopy.en : homeCopy.id;
  const profile = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: siteUrl,
    mainEntity: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Rudi Asman Salim', url: siteUrl, image: `${siteUrl}/images/profile.jpeg`, jobTitle: 'Full-Stack Developer', sameAs: ['https://github.com/AsmanRudi', 'https://www.linkedin.com/in/rudiasmansalim/'], knowsAbout: ['Web development', 'React', 'Next.js', 'API integration'] },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
    <HeroSection english={english} />
    <FeaturedProjectsSection english={english} />
    <section id="services" className="section surface-section"><div className="container">
      <p className="eyebrow">{copy.servicesEyebrow}</p><div className="section-heading"><h2 className="section-title">{copy.servicesTitle}</h2><p>{copy.servicesIntro}</p></div>
      <div className="project-grid">{services.map((service, index) => { const translated = english ? servicesEn[index] : service; return <article className="service-card" key={service.slug}><span className="service-number">0{index + 1}</span><h3>{translated.title}</h3><p>{translated.summary}</p><Link href={`${english ? '/en' : ''}/layanan/${service.slug}`} className="text-link">{copy.learnService} →</Link></article>; })}</div>
    </div></section>
    <section id="about" className="section"><div className="container about-grid">
      <div><p className="eyebrow">{copy.aboutEyebrow}</p><h2 className="section-title">{copy.aboutTitle}</h2><p className="body-copy">{copy.aboutText}</p><Link href={english ? '/en/for-recruiters' : '/for-recruiters'} className="text-link">{copy.recruiterLink} →</Link></div>
      <div id="skills" className="stack-panel"><h3>{copy.techTitle}</h3><p className="body-copy">{copy.techIntro}</p><div className="tag-list">{['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Git', 'Docker'].map(tech => <span key={tech}>{tech}</span>)}</div><a href="https://github.com/AsmanRudi" target="_blank" rel="noopener noreferrer" className="text-link">{copy.githubLink} ↗</a></div>
    </div></section>
    <section id="process" className="section surface-section"><div className="container"><p className="eyebrow">{copy.processEyebrow}</p><div className="section-heading"><h2 className="section-title">{copy.processTitle}</h2><p>{copy.processIntro}</p></div>
      <ol className="process-list"><li><h3>{copy.stepOne}</h3><p>{copy.stepOneText}</p></li><li><h3>{copy.stepTwo}</h3><p>{copy.stepTwoText}</p></li><li><h3>{copy.stepThree}</h3><p>{copy.stepThreeText}</p></li></ol>
      <details className="detail-panel"><summary>{copy.detailsTitle}</summary><div className="detail-content"><p>{copy.detailsOne}</p><p>{copy.detailsTwo}</p></div></details>
    </div></section>
    <section id="contact" className="section"><div className="container contact-panel"><p className="eyebrow">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><p>{copy.contactIntro}</p><div className="actions"><a href={`${whatsappUrl}?text=${encodeURIComponent(english ? 'Hi Rudi, I would like to discuss a project. My business and requirements are: ' : 'Halo Rudi, saya ingin diskusi proyek. Bisnis dan kebutuhan saya: ')}`} target="_blank" rel="noopener noreferrer" className="action-primary">{copy.whatsappCta}</a><a href="mailto:rudydanjer@gmail.com" className="action-secondary">{copy.emailCta}</a></div><p className="recruiter-note">{copy.recruiterPrompt} <Link href={english ? '/en/for-recruiters' : '/for-recruiters'}>{copy.recruiterLink} →</Link></p></div></section>
  </>;
}
