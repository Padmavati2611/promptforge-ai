'use client';
import { motion } from 'framer-motion';
import { Sparkles, GitCompareArrows, Shield, BarChart3, Workflow, Mic } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'AI Prompt Optimizer', desc: 'Transform weak prompts into powerful, context-rich instructions with advanced AI.' },
  { icon: GitCompareArrows, title: 'Multi-LLM Comparison', desc: 'Compare responses from GPT-4, Claude, Gemini, and Llama side by side.' },
  { icon: Shield, title: 'Safety Detection', desc: 'Advanced hallucination detection and trust scoring for reliable outputs.' },
  { icon: BarChart3, title: 'Quality Analytics', desc: 'Deep analytics on response quality, accuracy, and model performance.' },
  { icon: Workflow, title: 'Agent Workflows', desc: 'Visual AI agent pipeline showing prompt optimization to final scoring.' },
  { icon: Mic, title: 'Voice Input', desc: 'Speak your prompts with built-in speech-to-text capability.' },
];

export default function Features() {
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
            <span className="neon-text">Powerful Features</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Everything you need to build, test, and optimize AI prompts
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-indigo-500/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                <f.icon size={24} className="text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
