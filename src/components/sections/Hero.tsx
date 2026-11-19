'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Send, Eye, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { personal } from '@/data/personal';

export default function Hero() {
  const { dict, locale } = useLanguage();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = dict.hero.roles[roleIndex];
    const typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % dict.hero.roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText(
        isDeleting
          ? currentRole.substring(0, displayedText.length - 1)
          : currentRole.substring(0, displayedText.length + 1)
      );
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, dict.hero.roles]);

  useEffect(() => {
    setDisplayedText('');
    setRoleIndex(0);
    setIsDeleting(false);
  }, [locale]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pb-16">
      <div className="absolute inset-0 hero-grid opacity-30" />

      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, var(--accent-glow-strong) 0%, transparent 60%)',
          filter: 'blur(80px)',
          opacity: 0.4,
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-container relative z-10 text-center flex-1 flex flex-col items-center justify-center"
      >
        <motion.p
          variants={childVariants}
          className="text-sm md:text-base font-medium tracking-widest uppercase mb-6"
          style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
        >
          {dict.hero.greeting}
        </motion.p>

        <motion.h1
          variants={childVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-none mb-6 tracking-tight"
        >
          <span className="gold-gradient text-glow">{dict.hero.name}</span>
        </motion.h1>

        <motion.div
          variants={childVariants}
          className="h-12 md:h-14 flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-semibold mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span className="min-w-0 truncate max-w-[90vw]">{displayedText}</span>
          <span
            className="inline-block w-0.5 h-7 md:h-9 ms-1 animate-pulse flex-shrink-0"
            style={{ background: 'var(--accent)' }}
          />
        </motion.div>

        <motion.p
          variants={childVariants}
          className="max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-10 px-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          {dict.hero.description}
        </motion.p>

        <motion.div
          variants={childVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          style={{ marginBottom: '0.5rem' }}
        >
          <a href="#projects" className="btn-primary" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <Eye size={18} />
            {dict.hero.viewProjects}
          </a>
          <a href="#contact" className="btn-secondary" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <Send size={18} />
            {dict.hero.contactMe}
          </a>
          <a
            href={personal.resumeUrl}
            download="CV Elias Alshowaiter - Latest.pdf"
            className="btn-secondary"
          >
            <Download size={18} />
            {dict.hero.downloadResume}
          </a>
        </motion.div>

        {/* Direct Contact Info (Email & WhatsApp Phone) */}
        <motion.div
          variants={childVariants}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          style={{ marginTop: '15px', marginBottom: '15px' }}
        >
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: 'var(--accent-glow)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              padding: '10px 18px',
            }}
          >
            <Mail size={15} style={{ color: 'var(--accent)' }} />
            <span>{personal.email}</span>
          </a>
          <a
            href={personal.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: 'var(--accent-glow)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              padding: '10px 18px',
            }}
          >
            <Phone size={15} style={{ color: 'var(--accent)' }} />
            <span dir="ltr">{personal.phone}</span>
          </a>
        </motion.div>

        {/* Scroll indicator — directly below buttons, no extra space */}
        <motion.div
          variants={childVariants}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-xs tracking-wider" style={{ color: 'var(--text-muted)' }}>
            {dict.hero.scrollDown}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: [0.45, 0, 0.55, 1] as const }}
          >
            <ArrowDown size={16} style={{ color: 'var(--accent)' }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
