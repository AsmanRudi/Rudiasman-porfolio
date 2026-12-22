import type { Metadata } from 'next';
import Home from '../page';
import { pageMetadata } from '@/data/site';

export const metadata: Metadata = pageMetadata('Web Development Services | Rudi Asman Salim', 'Business websites, web applications, dashboards, and AI integrations by Rudi Asman Salim. Explore projects and discuss your requirements.', '/en', 'en_US');
export default function EnglishHome() { return <Home english />; }
