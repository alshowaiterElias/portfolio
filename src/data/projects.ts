export interface Project {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'hiretrack',
    title: 'HireTrack',
    titleAr: 'هاير تراك',
    description:
      'A comprehensive hiring platform with an AI-powered browser extension that automates job tracking, application management, and candidate pipeline visualization for modern recruiters.',
    descriptionAr:
      'منصة توظيف شاملة مع إضافة متصفح مدعومة بالذكاء الاصطناعي تعمل على أتمتة تتبع الوظائف وإدارة التقديمات وعرض مسار المرشحين.',
    image: '/images/projects/hiretrack.webp',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Chrome Extension', 'Tailwind CSS'],
    liveUrl: 'https://hire-track-web.vercel.app',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'dentist-tracker',
    title: 'DentistTracker',
    titleAr: 'متتبع الأسنان',
    description:
      'A full-featured dental clinic management app with offline-first architecture, real-time syncing, appointment scheduling, patient records, and analytics dashboard.',
    descriptionAr:
      'تطبيق متكامل لإدارة عيادات الأسنان مع بنية تعمل بدون إنترنت ومزامنة فورية وجدولة مواعيد وسجلات مرضى ولوحة تحليلات.',
    image: '/images/projects/dentist-tracker.webp',
    techStack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Hive'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'acadmivault',
    title: 'AcadmiVault',
    titleAr: 'أكاديمي فولت',
    description:
      'An academic resource management platform that helps students and educators organize, share, and discover course materials, lecture notes, and study resources efficiently.',
    descriptionAr:
      'منصة لإدارة الموارد الأكاديمية تساعد الطلاب والمعلمين على تنظيم ومشاركة واكتشاف المواد الدراسية وملاحظات المحاضرات والموارد بكفاءة.',
    image: '/images/projects/acadmivault.webp',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Node.js', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'sinaa',
    title: "Sina'a",
    titleAr: 'صناعة',
    description:
      'A marketplace platform connecting artisans and craftspeople with customers, featuring real-time inventory management, booking orchestration, and secure payment processing.',
    descriptionAr:
      'منصة سوق تربط الحرفيين والصناع بالعملاء، تتميز بإدارة المخزون الفوري وتنسيق الحجوزات ومعالجة الدفع الآمنة.',
    image: '/images/projects/sinaa.webp',
    techStack: ['Flutter', 'Dart', 'Node.js', 'Supabase', 'S3'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'munasabat',
    title: 'Munasabat',
    titleAr: 'مناسبات',
    description:
      'An event management and multi-party booking platform with service provider coordination, hall reservations, portfolio showcasing, and integrated payment splitting.',
    descriptionAr:
      'منصة لإدارة الفعاليات وحجز الخدمات المتعددة مع تنسيق مزودي الخدمات وحجز القاعات وعرض الأعمال وتقسيم المدفوعات.',
    image: '/images/projects/munasabat.webp',
    techStack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'REST API'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
];
