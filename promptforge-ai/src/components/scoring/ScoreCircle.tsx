'use client';
import { motion } from 'framer-motion';

interface ScoreCircleProps {
  label: string;
  value: number;
  color?: string;
  delay?: number;
}

export default function ScoreCircle({ label, value, color = '#6366f1', delay = 0 }: ScoreCircleProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
          <motion.circle
            cx="50" cy="50" r={radius} fill="none"
            stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.5 }}
            className="text-lg font-bold text-white"
          >
            {value}%
          </motion.span>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2">{label}</p>
    </div>
  );
}
