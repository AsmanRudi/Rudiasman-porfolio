export const featuredProjects = [
  {
    id: 'pulseai',
    title: 'PulseAI',
    category: 'AI Website Builder',
    description: 'AI landing page builder with product catalogs and WhatsApp ordering.',
    github: 'https://github.com/fsl-karimullah/pulseai',
    url: 'https://pulseai.biz.id/',
    images: [{ src: '/images/pulseai/og.png', alt: 'PulseAI project logo' }],
  },
  {
    id: 'ai-tube-pro',
    title: 'AI-Tube-Pro',
    category: 'AI SaaS / AI Automation',
    description: 'AI-powered YouTube content automation platform designed to streamline the content creation workflow. Automates the process from idea to script, SEO, thumbnail generation, voiceover, and subtitles.',
    features: ['AI Script Generation', 'SEO Generation', 'Thumbnail Workflow', 'Voiceover', 'Subtitle', 'YouTube Integration'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Google Gemini', 'Docker'],
    github: 'https://github.com/AsmanRudi/AI-Tube-Pro',
    images: [
      { src: '/images/ai-tube-pro/dashboard.png', alt: 'AI-Tube-Pro Dashboard View' },
      { src: '/images/ai-tube-pro/ai-script.png', alt: 'AI Script Generation Tool' },
      { src: '/images/ai-tube-pro/seo.png', alt: 'SEO Optimization Feature' },
      { src: '/images/ai-tube-pro/thumbnail.png', alt: 'Thumbnail Generation Workflow' }
    ],
    reverse: false
  },
  {
    id: 'ai-petshop-management',
    title: 'AI-Petshop-Management',
    category: 'AI Business Management / POS',
    description: 'AI-powered petshop management and POS platform designed around real business operations. Features comprehensive role-based access for admins, cashiers, doctors, and groomers, with integrated AI assistance.',
    features: ['Point of Sale', 'Inventory Management', 'Pet Management', 'Grooming', 'Financial Reports', 'AI Doctor'],
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Google Gemini', 'Docker'],
    github: 'https://github.com/AsmanRudi/AI-Petshop-Management',
    images: [
      { src: '/images/ai-petshop-management/dashboard.png', alt: 'AI-Petshop-Management Dashboard' },
      { src: '/images/ai-petshop-management/pos.png', alt: 'Point of Sale Interface' },
      { src: '/images/ai-petshop-management/finance.png', alt: 'Financial Reports View' },
      { src: '/images/ai-petshop-management/ai-doctor.png', alt: 'AI Doctor Consultation' },
      { src: '/images/ai-petshop-management/customer.png', alt: 'Customer Management System' }
    ],
    reverse: true
  }
];


export const liveProjects: {
  title: string;
  url: string;
  description: string;
  category: string;
  image?: { src: string; alt: string };
}[] = [
  { title: 'Ruang Arsitek', url: 'https://ruang-reka.vercel.app', description: 'Website layanan arsitektur, desain interior, dan renovasi.', category: 'Company Website', image: { src: '/images/ruang-arsitek/beranda.png', alt: 'Beranda website Ruang Arsitek dengan tampilan desain rumah dan layanan arsitektur' } },
  { title: 'Cafe coffee', url: 'https://els-coffee.vercel.app', description: 'Website kafe dengan tampilan menu kopi, promo, dan katalog produk.', category: 'Brand Website', image: { src: '/images/cafe-coffee/beranda.png', alt: 'Beranda proyek Cafe coffee dengan menu kopi dan tampilan produk es kopi' } },
  { title: 'MejaServis', url: 'https://mejaservis-web.vercel.app', description: 'Web application for a repair service marketplace.', category: 'Web Application' },
  { title: 'Nara Wening', url: 'https://nara-wening.vercel.app', description: 'Personal website for a writer and storyteller.', category: 'Personal Website' },
  { title: 'AQ Game Reborn Management', url: 'https://aq-game-reborn-management.vercel.app', description: 'Management application for AQ Game Reborn.', category: 'Business Application' },
  { title: 'StockFlow', url: 'https://stockflow-management-six.vercel.app', description: 'Inventory management web application.', category: 'Business Application' },
  { title: 'iMentor', url: 'https://imentor.vercel.app', description: 'AI mentoring application for students.', category: 'Education / AI' },
];

export const otherProjects = [
  { title: 'digital-edge-web', github: 'https://github.com/AsmanRudi/digital-edge-web' },
  { title: 'QiaraStore', github: 'https://github.com/AsmanRudi/QiaraStore' },
  { title: 'aqstore-digital-showcase', github: 'https://github.com/AsmanRudi/aqstore-digital-showcase' },
];
