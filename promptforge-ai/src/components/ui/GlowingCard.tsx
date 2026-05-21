'use client';
import { motion } from 'framer-motion';

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  glowColor?: string;
}

export default function GlowingCard({ children, className = '', delay = 0, glowColor = 'rgba(99, 102, 241, 0.3)' }: GlowingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`glass-card rounded-2xl p-6 ${className}`}
      style={{ boxShadow: `0 0 30px ${glowColor}` }}
      whileHover={{ y: -5, boxShadow: `0 0 50px ${glowColor}` }}
    >
      {children}
    </motion.div>
  );
}
