'use client';
import { motion } from 'framer-motion';
import { getQualityScores } from '@/lib/data';
import ScoreCircle from './ScoreCircle';

interface QualityScoresProps {
  modelId: string;
  modelName: string;
  modelIcon: string;
  color: string;
  delay?: number;
}

export default function QualityScores({ modelId, modelName, modelIcon, color, delay = 0 }: QualityScoresProps) {
  const scores = getQualityScores()[modelId as keyof ReturnType<typeof getQualityScores>];
  if (!scores) return null;

  const avg = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card rounded-2xl p-6"
      style={{ borderColor: `${color}30` }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{modelIcon}</span>
          <div>
            <p className="text-sm font-semibold text-white">{modelName}</p>
            <p className="text-xs text-gray-500">Overall Score: <span className="text-white font-bold">{avg}%</span></p>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
          <span className="text-lg font-bold neon-text">{avg}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(scores).map(([key, val], i) => (
          <ScoreCircle key={key} label={key.charAt(0).toUpperCase() + key.slice(1)} value={val} color={color} delay={delay + i * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}
