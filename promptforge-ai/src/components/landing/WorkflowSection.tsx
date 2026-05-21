'use client';
import { motion } from 'framer-motion';
import { Sparkles, Bot, ShieldCheck, Star } from 'lucide-react';

const steps = [
  { icon: Sparkles, title: 'Prompt Optimizer Agent', desc: 'AI analyzes and rewrites your prompt for maximum effectiveness.', color: 'from-indigo-500 to-purple-600' },
  { icon: Bot, title: 'LLM Analyzer Agent', desc: 'Queries multiple AI models simultaneously for diverse responses.', color: 'from-cyan-500 to-blue-600' },
  { icon: ShieldCheck, title: 'Hallucination Checker', desc: 'Verifies facts, detects errors, and ensures safety compliance.', color: 'from-emerald-500 to-teal-600' },
  { icon: Star, title: 'Final Scoring Agent', desc: 'Ranks responses by quality scores and recommends the best model.', color: 'from-amber-500 to-orange-600' },
];

export default function WorkflowSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="neon-text">AI Agent Workflow</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Powered by a multi-agent system working in harmony
          </p>
        </motion.div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-cyan-500 to-amber-500 opacity-30" />
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative"
              >
                <div className="glass-card rounded-2xl p-6 text-center h-full">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 relative`}>
                    <step.icon size={28} className="text-white" />
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} blur-xl opacity-50 animate-pulse-glow`} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 text-indigo-400 text-2xl">→</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
