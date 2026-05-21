'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, FileText, Megaphone, Heart, GraduationCap, Pen, ChevronRight } from 'lucide-react';
import { promptTemplates } from '@/lib/data';

const categoryIcons: Record<string, any> = {
  coding: Code, resume: FileText, marketing: Megaphone,
  healthcare: Heart, education: GraduationCap, content: Pen,
};

const categoryLabels: Record<string, string> = {
  coding: 'Coding', resume: 'Resume Writing', marketing: 'Marketing',
  healthcare: 'Healthcare', education: 'Education', content: 'Content Creation',
};

const categoryColors: Record<string, string> = {
  coding: 'from-blue-500 to-cyan-500',
  resume: 'from-emerald-500 to-teal-500',
  marketing: 'from-orange-500 to-amber-500',
  healthcare: 'from-red-500 to-pink-500',
  education: 'from-purple-500 to-violet-500',
  content: 'from-pink-500 to-rose-500',
};

interface PromptTemplatesProps {
  onSelect: (prompt: string) => void;
}

export default function PromptTemplates({ onSelect }: PromptTemplatesProps) {
  const [active, setActive] = useState<string>('coding');

  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="font-semibold text-white mb-4">Prompt Templates</h3>
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(categoryLabels).map(([key, label]) => {
          const Icon = categoryIcons[key];
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-all ${
                active === key
                  ? `bg-gradient-to-r ${categoryColors[key]} text-white`
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={12} />
              {label}
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-2"
        >
          {promptTemplates[active as keyof typeof promptTemplates]?.map((t, i) => (
            <motion.button
              key={t.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(t.prompt)}
              className="w-full text-left glass rounded-xl p-3 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{t.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 truncate max-w-[250px]">{t.prompt}</p>
                </div>
                <ChevronRight size={14} className="text-gray-500 group-hover:text-indigo-400 transition-colors" />
              </div>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
