export interface Experience {
  id: string;
  category: 'engineering' | 'teaching';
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
  // Engineering & Education (newest first)
  {
    id: 'exp-neurobazar',
    category: 'engineering',
    role: 'Director of Front-End Engineering',
    roleAr: 'مدير هندسة الواجهات الأمامية',
    company: 'NeuroBazar, Canada',
    companyAr: 'نيوروبازار، كندا',
    period: 'Feb 2025 — Present',
    periodAr: 'فبراير ٢٠٢٥ — الحالي',
    description: [
      'Leading the design and development of scalable, efficient, and high-quality front-end systems for both mobile and PC platforms',
      'Ensuring seamless integration between front-end and back-end systems',
      'Contributing to the development of innovative ideas and strategies to enhance the company technological assets',
    ],
    descriptionAr: [
      'قيادة تصميم وتطوير أنظمة واجهة أمامية قابلة للتطوير وفعالة وعالية الجودة لكل من منصات الموبايل والكمبيوتر',
      'ضمان التكامل السلس بين الواجهة الأمامية والخلفية',
      'المساهمة في تطوير أفكار واستراتيجيات مبتكرة لتعزيز الأصول التكنولوجية للشركة',
    ],
    technologies: ['GitHub', 'Cursor', 'Jira', 'Confluence', 'React', 'CI/CD'],
  },
  {
    id: 'exp-freelance',
    category: 'engineering',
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
    technologies: ['Next.js', 'Flutter', 'Supabase', 'TypeScript', 'PostgreSQL', 'Firebase', 'MySQL'],
  },
  {
    id: 'exp-ibb-grad',
    category: 'engineering',
    role: 'Computer Engineering Graduate',
    roleAr: 'خريج هندسة حاسوب',
    company: 'Ibb University, Ibb, Yemen',
    companyAr: 'جامعة إب، إب، اليمن',
    period: '2016 — 2020',
    periodAr: '٢٠١٦ — ٢٠٢٠',
    description: [
      'Bachelor of Computer Engineering and Informatics',
      'Studied computer engineering fundamentals including algorithms, data structures, and system design',
      'Completed capstone projects involving real-world software development challenges',
      'Built strong foundation in object-oriented programming and software architecture patterns',
    ],
    descriptionAr: [
      'بكالوريوس في هندسة الحاسوب والمعلوماتية',
      'دراسة أساسيات هندسة الحاسوب بما في ذلك الخوارزميات وهياكل البيانات وتصميم الأنظمة',
      'إنجاز مشاريع تخرج تضمنت تحديات تطوير برمجيات واقعية',
      'بناء أساس قوي في البرمجة كائنية التوجه وأنماط هندسة البرمجيات',
    ],
    technologies: ['Java', 'Python', 'C++', 'SQL', 'Git'],
  },

  // Teaching Career (newest first)
  {
    id: 'teach-qalam',
    category: 'teaching',
    role: 'Instructor',
    roleAr: 'محاضر',
    company: 'Qalam University, Ibb, Yemen',
    companyAr: 'جامعة القلم، إب، اليمن',
    period: 'Sep 2024 — Jan 2026',
    periodAr: 'سبتمبر ٢٠٢٤ — يناير ٢٠٢٦',
    description: [
      'Designed and delivered engaging lessons in computer science and software development',
      'Assessed student progress, provided personalized guidance, and fostered critical thinking',
      'Taught Cryptography, Flutter, Mobile Application Development, and Database Management Systems',
    ],
    descriptionAr: [
      'تصميم وتقديم دروس تفاعلية في علوم الحاسوب وتطوير البرمجيات',
      'تقييم تقدم الطلاب وتقديم التوجيه الشخصي وتعزيز التفكير النقدي',
      'تدريس مقررات التشفير، فلاتر، تطوير تطبيقات الموبايل، وأنظمة إدارة قواعد البيانات',
    ],
    technologies: ['Flutter', 'Mobile Dev', 'DBMS', 'Cryptography'],
  },
  {
    id: 'teach-lpm',
    category: 'teaching',
    role: 'Instructor',
    roleAr: 'مدرب',
    company: 'LPM Institute, Ibb, Yemen',
    companyAr: 'معهد LPM، إب، اليمن',
    period: 'Nov 2024 — Mar 2025',
    periodAr: 'نوفمبر ٢٠٢٤ — مارس ٢٠٢٥',
    description: [
      'Designed and delivered a comprehensive 5-course Flutter program from Dart fundamentals to full-scale apps with Firebase and SQL',
      'Trained students in responsive layouts, navigation, widget management, and state management (GetX & Provider)',
      'Mentored students through full-scale project development, clean architecture, app deployment, and debugging',
    ],
    descriptionAr: [
      'تصميم وتقديم برنامج متكامل من 5 دورات في فلاتر من أساسيات دارت إلى بناء تطبيقات كاملة مع Firebase و SQL',
      'تدريب الطلاب على الواجهات المتجاوبة والتنقل وإدارة الحالة باستخدام GetX و Provider',
      'توجيه الطلاب في تطوير مشاريع متكاملة وفق البنية النظيفة ونشر التطبيقات وتصحيح الأخطاء',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'SQL', 'GetX', 'Provider'],
  },
  {
    id: 'teach-ibb-uni',
    category: 'teaching',
    role: 'Instructor',
    roleAr: 'معيد / محاضر',
    company: 'Ibb University, Ibb, Yemen',
    companyAr: 'جامعة إب، إب، اليمن',
    period: 'Sep 2022 — Jul 2024',
    periodAr: 'سبتمبر ٢٠٢٢ — يوليو ٢٠٢٤',
    description: [
      'Designed and delivered engaging lessons in computer science and software development',
      'Assessed student progress and created supportive learning environments for academic growth',
      'Taught Programming 102 and Data Structures & Algorithms across multiple semesters',
    ],
    descriptionAr: [
      'تصميم وتقديم دروس عملية ونظرية في علوم الحاسوب وتطوير البرمجيات',
      'تقييم تقدم الطلاب وتوفير بيئة تعليمية داعمة للنمو الأكاديمي',
      'تدريس مقررات البرمجة 102 وهياكل البيانات والخوارزميات عبر عدة فصول دراسية',
    ],
    technologies: ['Programming 102', 'Data Structures', 'Algorithms'],
  },
  {
    id: 'teach-national-uni',
    category: 'teaching',
    role: 'Instructor',
    roleAr: 'محاضر',
    company: 'National University, Ibb, Yemen',
    companyAr: 'الجامعة الوطنية، إب، اليمن',
    period: 'Sep 2022 — Jul 2024',
    periodAr: 'سبتمبر ٢٠٢٢ — يوليو ٢٠٢٤',
    description: [
      'Designed and delivered engaging lessons in computer science, hardware, and mobile development',
      'Taught Programming 101, Data Structures & Algorithms, Logic Design, and Operating Systems',
      'Taught Flutter, Computer Organization & Architecture (Assembly), and Internet of Things (IoT)',
    ],
    descriptionAr: [
      'تصميم وتقديم دروس شاملة في علوم الحاسوب والعتاد وتطوير تطبيقات الموبايل',
      'تدريس البرمجة 101، هياكل البيانات والخوارزميات، التصميم المنطقي، وأنظمة التشغيل',
      'تدريس فلاتر، تنظيم ومعمارية الحاسوب (Assembly)، وإنترنت الأشياء (IoT)',
    ],
    technologies: ['Flutter', 'Operating Systems', 'Logic Design', 'Assembly', 'IoT'],
  },
];
