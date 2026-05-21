'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, GitCompareArrows, Mic } from 'lucide-react';
import PromptOptimizer from '@/components/optimizer/PromptOptimizer';
import PromptTemplates from '@/components/templates/PromptTemplates';
import VoiceInput from '@/components/voice/VoiceInput';
import LLMComparison from '@/components/compare/LLMComparison';
import QualityScores from '@/components/scoring/QualityScores';
import HallucinationDetector from '@/components/hallucination/HallucinationDetector';
import AgentWorkflow from '@/components/workflow/AgentWorkflow';
import StatsCards from '@/components/analytics/StatsCards';
import ExportPanel from '@/components/export/ExportPanel';
import { llmModels } from '@/lib/data';

export default function DashboardPage() {
  const [prompt, setPrompt] = useState('');
  const [showComparison, setShowComparison] = useState(false);

  const handleVoiceResult = (text: string) => {
    setPrompt(text);
  };

  const handleTemplateSelect = (text: string) => {
    setPrompt(text);
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">AI Dashboard</h1>
        <p className="text-gray-400 text-sm">Optimize, compare, and analyze AI prompts</p>
      </motion.div>

      <StatsCards />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-400" />
                  AI Prompt Input
                </h3>
                <VoiceInput onResult={handleVoiceResult} />
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt here... Try clicking a template or use the microphone!"
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none transition-colors"
              />
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-gray-500">{prompt.length} characters</span>
                <button
                  onClick={() => setShowComparison(true)}
                  disabled={!prompt.trim()}
                  className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <GitCompareArrows size={16} /> Compare Models
                </button>
              </div>
            </div>
          </motion.div>

          {showComparison && prompt && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <PromptOptimizer />
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <Sparkles size={18} className="text-indigo-400" />
                    Quality Scores
                  </h3>
                  <ExportPanel data={{ prompt, scores: llmModels.map(m => ({ model: m.name, id: m.id })) }} label="Export Scores" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {llmModels.map((m, i) => (
                    <QualityScores key={m.id} modelId={m.id} modelName={m.name} modelIcon={m.icon} color={m.color} delay={i * 0.1} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <PromptTemplates onSelect={handleTemplateSelect} />
          </motion.div>
          {showComparison && prompt && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <AgentWorkflow />
              </motion.div>
              {llmModels.map(m => (
                <motion.div key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <HallucinationDetector modelId={m.id} modelName={m.name} modelIcon={m.icon} />
                </motion.div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
