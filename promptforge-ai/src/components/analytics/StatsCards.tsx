'use client';
import { motion } from 'framer-motion';
import { BarChart3, Zap, Brain, Target, Gauge, Timer } from 'lucide-react';
import { analyticsData } from '@/lib/data';

const stats = [
  { icon: BarChart3, label: 'Total Prompts', value: analyticsData.totalPrompts.toLocaleString(), color: 'from-indigo-500 to-purple-600' },
  { icon: Brain, label: 'Best Model', value: analyticsData.bestModel, color: 'from-emerald-500 to-teal-600' },
  { icon: Target, label: 'Avg. Accuracy', value: `${analyticsData.averageAccuracy}%`, color: 'from-cyan-500 to-blue-600' },
  { icon: Zap, label: 'Success Rate', value: `${analyticsData.successRate}%`, color: 'from-amber-500 to-orange-600' },
  { icon: Gauge, label: 'Token Usage', value: `${(analyticsData.tokenUsage / 1000000).toFixed(1)}M`, color: 'from-pink-500 to-rose-600' },
  { icon: Timer, label: 'Avg Response', value: `${analyticsData.avgResponseTime}s`, color: 'from-violet-500 to-purple-600' },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass-card rounded-2xl p-4 text-center"
        >
          <div className={`w-10 h-10 mx-auto rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
            <s.icon size={18} className="text-white" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{s.value}</p>
          <p className="text-xs text-gray-400">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
