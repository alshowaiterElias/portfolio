export interface Skill {
  name: string;
  nameAr: string;
}

export interface SkillCategory {
  key: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    key: 'frontend',
    skills: [
      { name: 'React', nameAr: 'ريآكت' },
      { name: 'Next.js', nameAr: 'نكست جي اس' },
      { name: 'TypeScript', nameAr: 'تايبسكريبت' },
      { name: 'Tailwind CSS', nameAr: 'تيلويند' },
      { name: 'HTML/CSS', nameAr: 'إتش تي إم إل / سي إس إس' },
      { name: 'Flutter', nameAr: 'فلاتر' },
    ],
  },
  {
    key: 'backend',
    skills: [
      { name: 'Node.js', nameAr: 'نود جي اس' },
      { name: 'Express', nameAr: 'إكسبرس' },
      { name: 'Dart', nameAr: 'دارت' },
      { name: 'Python', nameAr: 'بايثون' },
      { name: 'REST APIs', nameAr: 'واجهات REST' },
    ],
  },
  {
    key: 'mobile',
    skills: [
      { name: 'Flutter', nameAr: 'فلاتر' },
      { name: 'Dart', nameAr: 'دارت' },
      { name: 'Android', nameAr: 'أندرويد' },
      { name: 'iOS', nameAr: 'آي أو اس' },
    ],
  },
  {
    key: 'database',
    skills: [
      { name: 'PostgreSQL', nameAr: 'بوستغريس' },
      { name: 'Supabase', nameAr: 'سوبابيس' },
      { name: 'Firebase', nameAr: 'فايربيس' },
      { name: 'MySql', nameAr: 'ماي اس كيو إل' },
      { name: 'Redis', nameAr: 'ريدِس' },
    ],
  },
  {
    key: 'cloud',
    skills: [
      { name: 'Vercel', nameAr: 'فيرسل' },
      { name: 'Docker', nameAr: 'دوكر' },
      { name: 'GitHub Actions', nameAr: 'غيتهب أكشنز' },
      { name: 'AWS S3', nameAr: 'أمازون إس ثري' },
      { name: 'CI/CD', nameAr: 'التكامل المستمر' },
    ],
  },
  {
    key: 'tools',
    skills: [
      { name: 'OpenAI API', nameAr: 'API أوبن إيه آي' },
      { name: 'Git', nameAr: 'غيت' },
      { name: 'VS Code', nameAr: 'في إس كود' },
      { name: 'AI', nameAr: "الذكاء الاصطناعي" }
    ],
  },
];
