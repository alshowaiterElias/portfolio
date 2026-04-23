'use client';

import { motion } from 'framer-motion';

interface SkillBadgeProps {
  name: string;
  index: number;
}

export default function SkillBadge({ name, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="glass-card px-4 py-3 rounded-xl flex items-center gap-2 cursor-default"
      style={{
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent-glow-strong)';
        e.currentTarget.style.boxShadow = '0 4px 20px var(--accent-glow)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--glass-border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: 'var(--accent)' }}
      />
      <span
        className="text-sm font-medium whitespace-nowrap"
        style={{ color: 'var(--text-primary)' }}
      >
        {name}
      </span>
    </motion.div>
  );
}
