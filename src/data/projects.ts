export interface Project {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  images?: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  underDevelopment?: boolean;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'home-business-market',
    title: 'السوق المنزلي',
    titleAr: 'السوق المنزلي',
    description:
      'A mobile marketplace connecting home-based businesses and local creators with customers, featuring product discovery, store management, and seamless ordering.',
    descriptionAr:
      'تطبيق سوق إلكتروني يربط المشاريع المنزلية والأسر المنتجة بالعملاء، ويتميز باستعراض المنتجات وإدارة المتاجر وتسهيل الطلبات.',
    image: '/images/projects/السوق المنزلي/Screenshot_20261119-120331.jpg.jpeg',
    images: [
      '/images/projects/السوق المنزلي/Screenshot_20261119-120331.jpg.jpeg',
      '/images/projects/السوق المنزلي/Screenshot_20261119-120336.jpg.jpeg',
      '/images/projects/السوق المنزلي/Screenshot_20261119-120345.jpg.jpeg',
    ],
    techStack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'REST API'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.eliasalshowaiter.home_business_mobile',
    featured: true,
  },
  {
    id: 'dentist-tracker',
    title: 'Dentist Tracker',
    titleAr: 'متتبع عيادات الأسنان',
    description:
      'A full-featured dental clinic management app with offline-first architecture, real-time syncing, appointment scheduling, patient records, and analytics dashboard.',
    descriptionAr:
      'تطبيق متكامل لإدارة عيادات الأسنان مع بنية تعمل بدون إنترنت ومزامنة فورية وجدولة مواعيد وسجلات مرضى ولوحة تحليلات.',
    image: '/images/projects/Dentist Tracker/Screenshot_20261119-120232.jpg.jpeg',
    images: [
      '/images/projects/Dentist Tracker/Screenshot_20261119-120232.jpg.jpeg',
      '/images/projects/Dentist Tracker/Screenshot_20261119-120258.jpg.jpeg',
    ],
    techStack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Hive'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.elias.dentisttracker',
    featured: true,
  },
  {
    id: 'hiretrack',
    title: 'Hire Track',
    titleAr: 'هاير تراك',
    description:
      'A comprehensive hiring platform with an AI-powered browser extension that automates job tracking, application management, and candidate pipeline visualization for modern recruiters.',
    descriptionAr:
      'منصة توظيف شاملة مع إضافة متصفح مدعومة بالذكاء الاصطناعي تعمل على أتمتة تتبع الوظائف وإدارة التقديمات وعرض مسار المرشحين.',
    image: '/images/projects/HireTrack/Screenshot 2026-11-19 121349.png',
    images: [
      '/images/projects/HireTrack/Screenshot 2026-11-19 121349.png',
      '/images/projects/HireTrack/Screenshot 2026-11-19 121454.png',
    ],
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Chrome Extension', 'Tailwind CSS'],
    liveUrl: 'https://hire-track-web.vercel.app/',
    featured: true,
  },
  {
    id: 'deep-think',
    title: 'Deep Think',
    titleAr: 'ديب ثينك',
    description:
      'An educational assistant app designed to help students grasp complex concepts through interactive visualizations and step-by-step animations.',
    descriptionAr:
      'تطبيق تعليمي يساعد الطلاب على فهم المفاهيم المعقدة وتبسيطها باستخدام التصورات التفاعلية والرسوم المتحركة.',
    image: '/images/projects/Deep Think/Screenshot_20261119-121946.jpg.jpeg',
    images: [
      '/images/projects/Deep Think/Screenshot_20261119-121946.jpg.jpeg',
      '/images/projects/Deep Think/Screenshot_20261119-121956.jpg.jpeg',
      '/images/projects/Deep Think/Screenshot_20261119-122005.jpg.jpeg',
    ],
    techStack: ['Flutter', 'Dart', 'Animations', 'Interactive Visualizations'],
    underDevelopment: true,
    featured: true,
  },
];
