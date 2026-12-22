"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const englishPath = isEnglish ? pathname : `/en${pathname === '/' ? '' : pathname}`;
  const indonesianPath = isEnglish ? pathname.replace(/^\/en(?=\/|$)/, '') || '/' : pathname;

  return <nav className="language-switcher" aria-label="Choose language">
    <Link href={indonesianPath} hrefLang="id" lang="id" aria-current={!isEnglish ? 'page' : undefined}>ID</Link>
    <span aria-hidden="true">/</span>
    <Link href={englishPath} hrefLang="en" lang="en" aria-current={isEnglish ? 'page' : undefined}>EN</Link>
  </nav>;
}
