'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import SectionHeading from '@/components/ui/SectionHeading';
import { personal } from '@/data/personal';
import { style } from 'framer-motion/client';

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  const { dict } = useLanguage();
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('sending');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(personal.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setFormState('success');
        form.reset();
        setTimeout(() => setFormState('idle'), 4000);
      } else {
        setFormState('error');
        setTimeout(() => setFormState('idle'), 4000);
      }
    } catch {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 4000);
    }
  };

  const contactInfo = [
    { icon: Mail, label: dict.contact.info.email, value: personal.email, href: `mailto:${personal.email}` },
    { icon: MapPin, label: dict.contact.info.location, value: personal.location },
    { icon: Clock, label: dict.contact.info.availability, value: dict.contact.info.availabilityValue },
  ];

  return (
    <section id="contact" className="relative" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="section-container">
        <SectionHeading
          label={dict.contact.label}
          title={dict.contact.title}
          highlight={dict.contact.titleHighlight}
        />

        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 max-w-5xl mx-auto">
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="text-base md:text-lg leading-relaxed mb-12"
              style={{ color: 'var(--text-secondary)' }}
            >
              {dict.contact.description}
            </p>

            {/* Info Items — generous spacing between cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const content = (
                  <div className="glass-card rounded-xl flex items-center gap-5" style={{ padding: '1.5rem' }}>
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <p
                        className="text-xs font-medium uppercase tracking-wider mb-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.href ? (
                      <a href={item.href} className="block hover:scale-[1.02] transition-transform">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105"
                style={{
                  background: 'var(--accent-glow)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border)',
                  padding: "9px"
                }}
              >
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={12} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105"
                style={{
                  background: 'var(--accent-glow)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border)',
                  padding: "9px"

                }}
              >
                <LinkedinIcon size={16} />
                LinkedIn
                <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-9 md:p-12 rounded-2xl space-y-8"
              style={{
                border: '1px solid var(--border)',
                boxShadow: '0 0 40px var(--accent-glow)',
                padding: "20px"
              }}
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium mb-3"
                  style={{
                    color: 'var(--text-secondary)',
                  }}
                >
                  {dict.contact.form.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-5 py-4 rounded-xl text-sm outline-none transition-all duration-300"
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    marginBottom: "10px",
                    marginTop: "3px",
                    padding: "5px"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium mb-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {dict.contact.form.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-5 py-4 rounded-xl text-sm outline-none transition-all duration-300"
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    marginBottom: "10px",
                    marginTop: "3px",
                    padding: "5px"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium mb-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {dict.contact.form.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-5 py-4 rounded-xl text-sm outline-none transition-all duration-300 resize-none"
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    marginBottom: "10px",
                    marginTop: "3px",
                    padding: "5px"

                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === 'sending'}
                className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
                {formState === 'sending' ? dict.contact.form.sending : dict.contact.form.send}
              </button>

              {formState === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm font-medium"
                  style={{ color: '#22c55e' }}
                >
                  ✓ {dict.contact.form.success}
                </motion.p>
              )}
              {formState === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm font-medium"
                  style={{ color: '#ef4444' }}
                >
                  {dict.contact.form.error}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
