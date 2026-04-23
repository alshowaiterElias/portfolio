export interface Experience {
  id: string;
  role: string;
  roleAr: string;
  company: string;
  companyAr: string;
  period: string;
  periodAr: string;
  description: string[];
  descriptionAr: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer',
    roleAr: 'مطور متكامل',
    company: 'Freelance / Independent',
    companyAr: 'عمل حر / مستقل',
    period: '2021 — Present',
    periodAr: '٢٠٢١ — الحالي',
    description: [
      'Designed and built multiple production-grade web and mobile applications from scratch',
      'Developed offline-first mobile apps with real-time syncing using Flutter and Supabase',
      'Created full-stack platforms with authentication, authorization, and payment processing',
      'Delivered projects with clean architecture, comprehensive testing, and CI/CD pipelines',
    ],
    descriptionAr: [
      'تصميم وبناء عدة تطبيقات ويب وموبايل بمستوى إنتاجي من الصفر',
      'تطوير تطبيقات موبايل تعمل بدون إنترنت مع مزامنة فورية باستخدام فلاتر وسوبابيس',
      'إنشاء منصات متكاملة مع مصادقة وتفويض ومعالجة مدفوعات',
      'تسليم مشاريع ببنية نظيفة واختبارات شاملة وخطوط أنابيب CI/CD',
    ],
    technologies: ['Next.js', 'Flutter', 'Supabase', 'TypeScript', 'PostgreSQL', 'Firebase', 'MySql'],
  },
  {
    id: 'exp-2',
    role: 'Computer Engineering Graduiate',
    roleAr: 'خريج هندسة حساوب',
    company: 'Ibb University',
    companyAr: 'جامعة إب',
    period: '2016 — 2020',
    periodAr: '2016 — 2020',
    description: [
      'Studied computer engineering fundamentals including algorithms, data structures, and system design',
      'Completed capstone projects involving real-world software development challenges',
      'Collaborated on team-based projects using agile methodologies and version control',
      'Built strong foundation in object-oriented programming and software architecture patterns',
    ],
    descriptionAr: [
      'دراسة أساسيات علوم الحاسب بما في ذلك الخوارزميات وهياكل البيانات وتصميم الأنظمة',
      'إنجاز مشاريع تخرج تضمنت تحديات تطوير برمجيات واقعية',
      'التعاون في مشاريع جماعية باستخدام المنهجيات agile والتحكم بالإصدارات',
      'بناء أساس قوي في البرمجة كائنية التوجه وأنماط هندسة البرمجيات',
    ],
    technologies: ['Java', 'Python', 'C++', 'SQL', 'Git'],
  },
  {
    id: 'exp-3',
    role: 'Director Of Frontend Enginnering',
    roleAr: 'مدير هندسة الواجهات الامامية',
    company: 'NeuroBazar',
    companyAr: 'نيوربازار',
    period: '2024 — 2026',
    periodAr: '2024 — 2026',
    description: [
      'Leading the design and development of scalable, efficient, and high-quality front-end systems for both mobile and PC platforms',
      'Ensuring seamless integration between front-end and back-end systems.',
      'contributing to the development of innovative ideas and strategies to enhance the company technological assets.',
      'Engaged with developer communities and contributed to open-source projects',
    ],
    descriptionAr: [
      'قيادة تصميم وتطوير أنظمة واجهة أمامية قابلة للتطوير وفعالة وعالية الجودة لكل من منصات الموبايل والكمبيوتر',
      'ضمان التكامل السلس بين الواجهة الأمامية والخلفية',
      'المساهمة في تطوير أفكار واستراتيجيات مبتكرة لتعزيز الأصول التكنولوجية للشركة',
      'المشاركة في مجتمعات المطورين والمساهمة في مشاريع مفتوحة المصدر',
    ],
    technologies: ["GitHub", "Cursor", "Jira", "Confluence", "React", "CI/CD"],
  },
];
