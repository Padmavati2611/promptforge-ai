'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check, RotateCcw, ArrowLeftRight } from 'lucide-react';
import TypewriterText from '@/components/ui/TypewriterText';
import PromptTemplates from '@/components/templates/PromptTemplates';
import VoiceInput from '@/components/voice/VoiceInput';
import ExportPanel from '@/components/export/ExportPanel';
import { optimizePrompt } from '@/lib/data';

export default function OptimizerPage() {
  const [input, setInput] = useState('');
  const [optimized, setOptimized] = useState('');
  const [optimizing, setOptimizing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTypewriter, setShowTypewriter] = useState(false);

  const handleOptimize = () => {
    if (!input.trim()) return;
    setOptimizing(true);
    setOptimized('');
    setShowTypewriter(false);
    setTimeout(() => {
      setOptimized(optimizePrompt(input));
      setOptimizing(false);
      setShowTypewriter(true);
    }, 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(optimized);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setInput('');
    setOptimized('');
    setShowTypewriter(false);
  };

  const handleTemplateSelect = (text: string) => setInput(text);
  const handleVoiceResult = (text: string) => setInput(text);

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">AI Prompt Optimizer</h1>
        <p className="text-gray-400 text-sm">Transform simple prompts into powerful, context-rich instructions</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Sparkles size={18} className="text-indigo-400" />
                Original Prompt
              </h3>
              <VoiceInput onResult={handleVoiceResult} />
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your prompt here... e.g., 'Tell me about AI'"
              rows={6}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none transition-colors"
            />
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-gray-500">{input.length} chars</span>
              <div className="flex gap-3">
                <button onClick={handleReset} className="px-4 py-2 glass rounded-xl text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <RotateCcw size={14} /> Reset
                </button>
                <button
                  onClick={handleOptimize}
                  disabled={!input.trim() || optimizing}
                  className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {optimizing ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Optimizing...</>
                  ) : (
                    <><Sparkles size={16} /> Optimize Prompt</>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {optimized && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-4">
                <ArrowLeftRight size={16} className="text-indigo-400" />
                <span className="text-xs text-gray-400">Original vs Optimized</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-5 border-white/5">
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Original</h4>
                  <p className="text-sm text-gray-400">{input}</p>
                </div>
                <div className="glass-card rounded-2xl p-5 border-indigo-500/30">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-medium text-indigo-400 uppercase tracking-wider">Optimized</h4>
                    <button onClick={handleCopy} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
                      {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} className="text-gray-400" />}
                    </button>
                  </div>
                  <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {showTypewriter ? (
                      <TypewriterText text={optimized} speed={12} onComplete={() => setShowTypewriter(false)} />
                    ) : (
                      optimized
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Enhanced</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400" /> 342 tokens</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> +45% quality</span>
                </div>
                <ExportPanel data={{ original: input, optimized }} label="Export" />
              </div>
            </motion.div>
          )}
        </div>
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <PromptTemplates onSelect={handleTemplateSelect} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">Optimization Tips</h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-start gap-2">• Be specific about the desired output format</li>
              <li className="flex items-start gap-2">• Provide context about the target audience</li>
              <li className="flex items-start gap-2">• Include examples of desired responses</li>
              <li className="flex items-start gap-2">• Specify tone, style, and constraints</li>
              <li className="flex items-start gap-2">• Break complex requests into steps</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
