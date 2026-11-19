'use client';

import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects } from '@/data/projects';

export default function Projects() {
  const { dict } = useLanguage();

  return (
    <section id="projects" className="relative" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.projects.label}
          title={dict.projects.title}
          highlight={dict.projects.titleHighlight}
        />

        <div className="grid sm:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </div>
      </div>
    </section>
  );
}
