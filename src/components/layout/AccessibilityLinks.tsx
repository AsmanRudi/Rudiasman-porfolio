'use client';

import { usePathname } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappUrl } from '@/data/site';

export function AccessibilityLinks() {
  const pathname = usePathname();
  const english = pathname === '/en' || pathname.startsWith('/en/');
  return <>
    <a href="#main-content" className="skip-link">{english ? 'Skip to content' : 'Lewati ke konten'}</a>
    <a href={`${whatsappUrl}?text=${encodeURIComponent(english ? 'Hi Rudi, I would like to discuss a project.' : 'Halo Rudi, saya ingin diskusi proyek.')}`} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label={english ? 'Chat with Rudi Asman Salim on WhatsApp' : 'Chat WhatsApp dengan Rudi Asman Salim'} title={english ? 'Discuss a project on WhatsApp' : 'Diskusi proyek via WhatsApp'}>
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  </>;
}
