import type { Dictionary } from './en';

const ar: Dictionary = {
  dir: 'rtl' as const,
  nav: {
    home: 'الرئيسية',
    about: 'عني',
    projects: 'المشاريع',
    skills: 'المهارات',
    experience: 'الخبرة',
    contact: 'التواصل',
    resume: 'السيرة الذاتية',
    language: 'English',
  },
  hero: {
    greeting: 'مرحبًا، أنا',
    name: 'الياس الشويطر',
    roles: ['مطور متكامل', 'مهندس تطبيقات', 'حلّال مشكلات'],
    description:
      'أصنع تجارب رقمية أنيقة باستخدام أحدث التقنيات. شغوف ببناء منتجات تُحدث أثرًا حقيقيًا.',
    viewProjects: 'عرض المشاريع',
    contactMe: 'تواصل معي',
    downloadResume: 'تحميل السيرة الذاتية',
    scrollDown: 'مرر للاستكشاف',
  },
  about: {
    label: 'عني',
    title: 'تحويل الأفكار إلى',
    titleHighlight: 'واقع رقمي',
    description:
      'أنا مطور برمجيات شغوف بخبرة في بناء تطبيقات ويب وموبايل حديثة. مع أساس قوي في التطوير المتكامل، أتخصص في إنشاء حلول عالية الأداء وقابلة للتوسع ومرتكزة على المستخدم تحل مشاكل واقعية.',
    description2:
      'من الفكرة إلى الإطلاق، أجمع بين العمق التقني والتفكير الإبداعي في كل مشروع. أزدهر في البيئات السريعة وأحب مواجهة التحديات المعقدة بكود نظيف وقابل للصيانة.',
    stats: {
      experience: 'سنوات الخبرة',
      projects: 'مشروع مكتمل',
      technologies: 'تقنية',
      students: 'طالب',
    },
  },
  projects: {
    label: 'أعمال مميزة',
    title: 'مشاريع تُحدث',
    titleHighlight: 'أثرًا حقيقيًا',
    liveDemo: 'عرض مباشر',
    sourceCode: 'الكود المصدري',
    viewAll: 'عرض جميع المشاريع',
    underDevelopment: 'قيد التطوير',
  },
  skills: {
    label: 'التقنيات',
    title: 'المهارات و',
    titleHighlight: 'التقنيات',
    categories: {
      frontend: 'الواجهة الأمامية',
      backend: 'الخلفية',
      mobile: 'تطبيقات الموبايل',
      database: 'قواعد البيانات',
      cloud: 'السحابة والعمليات',
      tools: 'الذكاء الاصطناعي والأدوات',
    },
  },
  experience: {
    label: 'مسيرتي',
    title: 'الخبرة و',
    titleHighlight: 'الإنجازات',
    present: 'الحالي',
    engineeringTitle: 'الهندسة والإنجازات',
    teachingTitle: 'المسيرة التدريسية',
  },
  contact: {
    label: 'تواصل معي',
    title: 'ابقَ على',
    titleHighlight: 'تواصل',
    description:
      'لديك مشروع أو ترغب في التعاون؟ يسعدني سماعك. لنبني شيئًا استثنائيًا معًا.',
    form: {
      name: 'إالياس',
      email: 'بريدك الإلكتروني',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال...',
      success: 'تم إرسال الرسالة بنجاح!',
      error: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
    },
    info: {
      email: 'البريد الإلكتروني',
      location: 'الموقع',
      availability: 'التوفر',
      availabilityValue: 'متاح للفرص الجديدة',
    },
  },
  footer: {
    rights: 'جميع الحقوق محفوظة.',
    builtWith: 'بُني بواسطة',
    and: 'و',
  },
};

export default ar;
