'use client';
import { motion } from 'framer-motion';

const testimonials = [
  { name: 'Sarah Chen', role: 'AI Engineer at Google', text: 'PromptForge AI revolutionized how our team approaches prompt engineering. The multi-LLM comparison is invaluable.', avatar: 'SC' },
  { name: 'Marcus Rivera', role: 'Product Manager at Meta', text: 'The analytics dashboard gives us insights we never had. Best AI tool we have integrated this year.', avatar: 'MR' },
  { name: 'Priya Sharma', role: 'ML Researcher at Stanford', text: 'Incredible for research! The hallucination detection alone saved us weeks of manual verification.', avatar: 'PS' },
  { name: 'Alex Thompson', role: 'CTO at TechStart AI', text: 'We use it daily for prompt optimization. The quality scoring is remarkably accurate and useful.', avatar: 'AT' },
];

export default function Testimonials() {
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
            <span className="neon-text">Trusted by Innovators</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            From researchers to Fortune 500 teams
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
