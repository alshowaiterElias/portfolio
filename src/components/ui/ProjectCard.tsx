'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import type { Project } from '@/data/projects';
import { useRef, type MouseEvent } from 'react';
import ImageLightbox, { ZoomOverlay } from '@/components/ui/ImageLightbox';

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { locale, dict } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const title = locale === 'ar' ? project.titleAr : project.title;
  const description = locale === 'ar' ? project.descriptionAr : project.description;

  const hasLiveUrl = project.liveUrl && project.liveUrl !== '#';
  const hasGithubUrl = project.githubUrl && project.githubUrl !== '#';
  const hasImage = project.image && !imgError;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        onMouseMove={handleMouseMove}
        className="glow-card glass-card group flex flex-col"
        style={{ overflow: 'hidden' }}
      >
        {/* Image Section */}
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{ height: '180px', background: 'var(--bg-tertiary)', cursor: hasImage ? 'pointer' : 'default' }}
          onClick={() => hasImage && setLightboxOpen(true)}
        >
          {hasImage ? (
            <>
              <img
                src={project.image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() => setImgError(true)}
              />
              <ZoomOverlay />
            </>
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary))`,
              }}
            >
              <span className="text-6xl font-bold gold-gradient opacity-20">
                {project.title.charAt(0)}
              </span>
            </div>
          )}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: 'var(--accent-glow)' }}
          />
        </div>

      {/* Content — generous padding */}
      <div className="flex flex-col flex-grow" style={{ padding: '1rem 1.5rem' }}>
        <h3
          className="text-lg font-bold mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-6 flex-grow"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-medium"
              style={{
                background: 'var(--accent-glow)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-glow-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                marginBottom: "5px",
                padding: "5px"
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        {(hasLiveUrl || hasGithubUrl) && (
          <div
            className="flex items-center gap-5 pt-5"
            style={{ borderTop: '1px solid var(--border)', marginTop: "10px" }}
          >
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                <ExternalLink size={14} />
                {dict.projects.liveDemo}
              </a>
            )}
            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:opacity-80"
                style={{ color: 'var(--text-secondary)' }}
              >
                <GithubIcon size={14} />
                {dict.projects.sourceCode}
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>

      {hasImage && (
        <ImageLightbox
          src={project.image}
          alt={title}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
