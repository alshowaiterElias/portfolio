'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/ui/TimelineItem';
import { experiences } from '@/data/experience';

export default function Experience() {
  const { dict } = useLanguage();

  const engineeringItems = experiences.filter((exp) => exp.category === 'engineering');
  const teachingItems = experiences.filter((exp) => exp.category === 'teaching');

  return (
    <section id="experience" className="relative" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.experience.label}
          title={dict.experience.title}
          highlight={dict.experience.titleHighlight}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Engineering & Milestones Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
              >
                <Briefcase size={18} />
              </div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {dict.experience.engineeringTitle}
              </h3>
            </div>
            <div>
              {engineeringItems.map((exp, index) => (
                <TimelineItem key={exp.id} experience={exp} index={index} />
              ))}
            </div>
          </div>

          {/* Teaching Career Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
              >
                <GraduationCap size={18} />
              </div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {dict.experience.teachingTitle}
              </h3>
            </div>
            <div>
              {teachingItems.map((exp, index) => (
                <TimelineItem key={exp.id} experience={exp} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
