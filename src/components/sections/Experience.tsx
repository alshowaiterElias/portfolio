'use client';

import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/ui/TimelineItem';
import { experiences } from '@/data/experience';

export default function Experience() {
  const { dict } = useLanguage();

  return (
    <section id="experience" className="relative" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.experience.label}
          title={dict.experience.title}
          highlight={dict.experience.titleHighlight}
        />

        <div className="max-w-2xl mx-auto">
          {experiences.map((exp, index) => (
            <TimelineItem key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
