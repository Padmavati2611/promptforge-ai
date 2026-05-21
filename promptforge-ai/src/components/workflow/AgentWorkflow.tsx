'use client';
import { motion } from 'framer-motion';
import { Sparkles, Bot, ShieldCheck, Star } from 'lucide-react';

const agents = [
  { icon: Sparkles, title: 'Prompt Optimizer', desc: 'Enhancing your prompt with AI', color: 'from-indigo-500 to-purple-600', time: '0.3s' },
  { icon: Bot, title: 'LLM Analyzer', desc: 'Querying multiple models', color: 'from-cyan-500 to-blue-600', time: '0.8s' },
  { icon: ShieldCheck, title: 'Hallucination Check', desc: 'Verifying response safety', color: 'from-emerald-500 to-teal-600', time: '0.5s' },
  { icon: Star, title: 'Final Scoring', desc: 'Calculating quality metrics', color: 'from-amber-500 to-orange-600', time: '0.2s' },
];

export default function AgentWorkflow() {
  return (
    <div className="glass-card rounded-2xl p-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-purple-500/5" />
      <h3 className="text-sm font-semibold text-white mb-6 relative z-10 flex items-center gap-2">
        <Sparkles size={16} className="text-indigo-400" />
        AI Agent Pipeline
      </h3>
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-500 to-amber-500 opacity-30" />
        <div className="space-y-6 relative">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative flex items-start gap-4"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center shrink-0 relative z-10`}>
                <agent.icon size={20} className="text-white" />
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${agent.color} blur-md opacity-40`} />
              </div>
              <div className="flex-1 glass rounded-xl p-3 border border-white/5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-white">{agent.title}</p>
                  <span className="text-xs text-gray-500">{agent.time}</span>
                </div>
                <p className="text-xs text-gray-400">{agent.desc}</p>
                <div className="mt-2 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: i * 0.5, ease: 'easeInOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${agent.color}`}
                  />
                </div>
              </div>
              {i < agents.length - 1 && (
                <div className="absolute -bottom-3 left-6 w-0.5 h-6 bg-gradient-to-b from-transparent via-indigo-400/20 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
