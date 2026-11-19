'use client';

import { useState, useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, Wrench } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import type { Project } from '@/data/projects';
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
  const [imageIndex, setImageIndex] = useState(0);

  const title = locale === 'ar' ? project.titleAr : project.title;
  const description = locale === 'ar' ? project.descriptionAr : project.description;

  const images = project.images && project.images.length > 0 ? project.images : [project.image];
  const currentImage = images[imageIndex] ?? project.image;
  const hasMultipleImages = images.length > 1;

  const hasLiveUrl = project.liveUrl && project.liveUrl !== '#';
  const hasGithubUrl = project.githubUrl && project.githubUrl !== '#';
  const hasImage = Boolean(currentImage) && !imgError;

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
          style={{ height: '220px', background: 'var(--bg-tertiary)', cursor: hasImage ? 'pointer' : 'default' }}
          onClick={() => hasImage && setLightboxOpen(true)}
        >
          {hasImage ? (
            <>
              <img
                src={currentImage}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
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

          {project.underDevelopment && (
            <div
              className="absolute top-3 end-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(20, 20, 24, 0.85)',
                color: '#f59e0b',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Wrench size={12} />
              {dict.projects.underDevelopment}
            </div>
          )}

          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setImgError(false);
                  setImageIndex((prev) => (prev - 1 + images.length) % images.length);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                style={{
                  background: 'rgba(0, 0, 0, 0.6)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setImgError(false);
                  setImageIndex((prev) => (prev + 1) % images.length);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                style={{
                  background: 'rgba(0, 0, 0, 0.6)',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
                aria-label="Next screenshot"
              >
                <ChevronRight size={14} />
              </button>
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: 'rgba(0, 0, 0, 0.45)' }}>
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setImgError(false);
                      setImageIndex(idx);
                    }}
                    className="w-1.5 h-1.5 rounded-full transition-all cursor-pointer"
                    style={{
                      background: idx === imageIndex ? 'var(--accent)' : 'rgba(255, 255, 255, 0.45)',
                      transform: idx === imageIndex ? 'scale(1.25)' : 'scale(1)',
                    }}
                    aria-label={`Screenshot ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: 'var(--accent-glow)' }}
          />
        </div>

        {/* Content — generous padding */}
        <div className="flex flex-col flex-grow" style={{ padding: '1rem 1.5rem' }}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3
              className="text-lg font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h3>
          </div>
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
                  marginBottom: '5px',
                  padding: '5px',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          {(hasLiveUrl || hasGithubUrl || project.underDevelopment) && (
            <div
              className="flex items-center gap-5 pt-5"
              style={{ borderTop: '1px solid var(--border)', marginTop: '10px' }}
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
              {project.underDevelopment && !hasLiveUrl && (
                <span
                  className="flex items-center gap-2 text-sm font-medium"
                  style={{ color: '#f59e0b' }}
                >
                  <Wrench size={14} />
                  {dict.projects.underDevelopment}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {hasImage && (
        <ImageLightbox
          src={currentImage}
          images={images}
          currentIndex={imageIndex}
          onIndexChange={(idx) => {
            setImgError(false);
            setImageIndex(idx);
          }}
          alt={title}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
