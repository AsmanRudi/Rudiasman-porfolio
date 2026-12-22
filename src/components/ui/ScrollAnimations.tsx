"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    const setup = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      if (preference.matches) return;

      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer?.unobserve(entry.target);
          const siblings = Array.from(entry.target.parentElement?.children ?? []);
          const delay = Math.min(siblings.indexOf(entry.target), 3) * 90;
          const animation = entry.target.animate(
            [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 650, delay, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

      document.querySelectorAll(
        '#main-content .section-heading, #main-content .project-grid > *, #main-content .catalog-heading, #main-content .catalog-grid > *, #main-content .about-grid > *, #main-content .process-list > li, #main-content .contact-panel, #main-content .editorial-header, #main-content .editorial-grid > *, #main-content .case-image',
      ).forEach(element => observer?.observe(element));
    };

    setup();
    preference.addEventListener('change', setup);
    return () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener('change', setup);
    };
  }, [pathname]);

  return null;
}
