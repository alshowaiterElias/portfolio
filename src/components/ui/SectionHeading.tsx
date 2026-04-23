'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface SectionHeadingProps {
  label: string;
  title: string;
  highlight: string;
}

export default function SectionHeading({ label, title, highlight }: SectionHeadingProps) {
  const { dir } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="text-center"
      style={{ marginBottom: '3.5rem' }}
    >
      <span
        className="inline-block rounded-full text-sm font-medium tracking-wider uppercase"
        style={{
          background: 'var(--accent-glow)',
          color: 'var(--accent)',
          border: '1px solid var(--accent-glow-strong)',
          padding: '0.6rem 1.5rem',
          marginBottom: '2rem',
          display: 'inline-block',
        }}
      >
        {label}
      </span>
      <h2
        className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
        style={{ color: 'var(--text-primary)', marginTop: '1rem', marginBottom: '1rem' }}
      >
        {title}{' '}
        <span className="gold-gradient">{highlight}</span>
      </h2>
    </motion.div>
  );
}
