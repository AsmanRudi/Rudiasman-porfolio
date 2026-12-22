'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function DocumentLanguage() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id';
  }, [pathname]);
  return null;
}
