'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBadge from '@/components/ui/SkillBadge';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  const { dict, locale } = useLanguage();

  const categoryLabels = dict.skills.categories as Record<string, string>;

  return (
    <section id="skills" className="relative" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.skills.label}
          title={dict.skills.title}
          highlight={dict.skills.titleHighlight}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card rounded-xl"
              style={{ padding: '2.5rem' }}
            >
              <h3
                className="text-sm font-bold mb-6 flex items-center gap-3 uppercase tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                <span
                  className="w-8 h-0.5 rounded flex-shrink-0"
                  style={{ background: 'var(--accent)' }}
                />
                {categoryLabels[category.key] ?? category.key}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skill.name}
                    name={locale === 'ar' ? skill.nameAr : skill.name}
                    index={skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
