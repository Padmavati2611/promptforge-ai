'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompareArrows, Sparkles, Mic } from 'lucide-react';
import LLMComparison from '@/components/compare/LLMComparison';
import QualityScores from '@/components/scoring/QualityScores';
import HallucinationDetector from '@/components/hallucination/HallucinationDetector';
import PromptTemplates from '@/components/templates/PromptTemplates';
import VoiceInput from '@/components/voice/VoiceInput';
import ExportPanel from '@/components/export/ExportPanel';
import { llmModels } from '@/lib/data';

export default function ComparePage() {
  const [prompt, setPrompt] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (prompt.trim()) setSubmitted(true);
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Multi-LLM Comparison</h1>
        <p className="text-gray-400 text-sm">Compare responses from GPT-4, Gemini, Claude, and Llama side by side</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <GitCompareArrows size={18} className="text-indigo-400" />
            Enter Prompt to Compare
          </h3>
          <VoiceInput onResult={setPrompt} />
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter a prompt to compare across all models..."
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none transition-colors"
        />
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-500">{prompt.length} characters</span>
          <div className="flex gap-3">
            {submitted && (
              <ExportPanel data={{ prompt, models: llmModels.map(m => m.name) }} label="Export Results" />
            )}
            <button
              onClick={handleSubmit}
              disabled={!prompt.trim()}
              className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles size={16} /> Compare Models
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {submitted && <LLMComparison prompt={prompt} />}
          {submitted && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h3 className="font-semibold text-white">Quality Scores by Model</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {llmModels.map((m, i) => (
                  <QualityScores key={m.id} modelId={m.id} modelName={m.name} modelIcon={m.icon} color={m.color} delay={i * 0.1} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
        <div className="space-y-6">
          <PromptTemplates onSelect={setPrompt} />
          {submitted && llmModels.map(m => (
            <HallucinationDetector key={m.id} modelId={m.id} modelName={m.name} modelIcon={m.icon} />
          ))}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">Model Details</h3>
            <div className="space-y-3">
              {llmModels.map(m => (
                <div key={m.id} className="flex items-center gap-3 glass rounded-xl p-3">
                  <span className="text-lg">{m.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.provider}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
