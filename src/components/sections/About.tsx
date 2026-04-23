'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import { personal } from '@/data/personal';
import { User, Code, Briefcase, Star } from 'lucide-react';

const statIcons = [Briefcase, Code, Star, User];

export default function About() {
  const { dict } = useLanguage();
  const statKeys = ['experience', 'projects', 'technologies', 'students'] as const;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative" style={{ paddingBottom: '3rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.about.label}
          title={dict.about.title}
          highlight={dict.about.titleHighlight}
        />

        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div
              className="relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden"
              style={{
                aspectRatio: '4 / 5',
                background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary))',
                border: '1px solid var(--border)',
              }}
            >
              {!imgError ? (
                <img
                  src="/images/profile.webp"
                  alt={personal.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))',
                      boxShadow: '0 0 60px var(--accent-glow-strong)',
                    }}
                  >
                    <span className="text-4xl md:text-5xl font-bold text-black">{personal.name.charAt(0)}</span>
                  </div>
                </div>
              )}

              <div className="absolute bottom-6 left-6 right-6 space-y-2 opacity-20">
                {[80, 60, 90, 45, 70].map((w, i) => (
                  <div
                    key={i}
                    className="h-1.5 rounded"
                    style={{ width: `${w}%`, background: 'var(--accent-glow-strong)' }}
                  />
                ))}
              </div>

              <div
                className="absolute top-0 right-0 w-24 h-24"
                style={{ background: 'linear-gradient(225deg, var(--accent-glow-strong) 0%, transparent 60%)' }}
              />
            </div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
              className="absolute bottom-0 right-4 md:right-12 translate-y-1/2 glass-card px-4 py-2.5 rounded-xl z-10"
              style={{ boxShadow: 'var(--shadow)' }}
            >
              <span
                className="text-xs font-medium whitespace-nowrap"
                style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
              >
                {'{ available: true }'}
              </span>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="text-base md:text-lg leading-relaxed mb-5"
              style={{ color: 'var(--text-secondary)' }}
            >
              {dict.about.description}
            </p>
            <p
              className="text-base md:text-lg leading-relaxed mb-12"
              style={{ color: 'var(--text-secondary)' }}
            >
              {dict.about.description2}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {statKeys.map((key, index) => {
                const Icon = statIcons[index];
                const value = personal.stats[key];
                const label = dict.about.stats[key];
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="glass-card p-6 md:p-7 rounded-xl text-center"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                      style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold gold-gradient">
                      {value}+
                    </div>
                    <div
                      className="text-xs font-medium mt-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
