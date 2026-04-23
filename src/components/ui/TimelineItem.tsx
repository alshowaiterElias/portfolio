'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/components/providers/LanguageProvider';
import type { Experience } from '@/data/experience';

interface TimelineItemProps {
  experience: Experience;
  index: number;
}

export default function TimelineItem({ experience, index }: TimelineItemProps) {
  const { locale } = useLanguage();

  const role = locale === 'ar' ? experience.roleAr : experience.role;
  const company = locale === 'ar' ? experience.companyAr : experience.company;
  const period = locale === 'ar' ? experience.periodAr : experience.period;
  const descriptions = locale === 'ar' ? experience.descriptionAr : experience.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex items-start gap-5 md:gap-7"
      style={{ marginBottom: '1rem' }}
    >
      {/* Timeline Dot */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        <div
          className="w-3.5 h-3.5 rounded-full border-2 flex-shrink-0"
          style={{
            borderColor: 'var(--accent)',
            background: index === 0 ? 'var(--accent)' : 'var(--bg-primary)',
          }}
        />
        <div
          className="w-0.5 flex-grow mt-3"
          style={{
            background: 'linear-gradient(to bottom, var(--accent-glow-strong), transparent)',
            minHeight: '100px',
          }}
        />
      </div>

      {/* Content */}
      <div className="glass-card rounded-xl flex-grow" style={{ maxWidth: '600px', padding: '2.5rem' }}>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
        >
          {period}
        </span>
        <h3
          className="text-lg font-bold mt-2.5"
          style={{ color: 'var(--text-primary)' }}
        >
          {role}
        </h3>
        <p
          className="text-sm font-medium mb-5"
          style={{ color: 'var(--accent)' }}
        >
          {company}
        </p>
        <ul className="space-y-3">
          {descriptions.map((desc, i) => (
            <li
              key={i}
              className="text-sm leading-relaxed flex items-start gap-2.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                style={{ background: 'var(--accent)' }}
              />
              {desc}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2.5 mt-6">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded text-xs"
              style={{
                background: 'var(--accent-glow)',
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
                padding: "4px",
                marginTop: "5px",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
