'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, Check, RotateCcw, ArrowRight } from 'lucide-react';
import TypewriterText from '@/components/ui/TypewriterText';
import { optimizePrompt } from '@/lib/data';

export default function PromptOptimizer() {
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
      const result = optimizePrompt(input);
      setOptimized(result);
      setOptimizing(false);
      setShowTypewriter(true);
    }, 1500);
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

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <label className="block text-sm font-medium text-gray-300 mb-3">Enter Your Prompt</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your prompt here... e.g., 'Write a blog about AI'"
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none transition-colors"
        />
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-500">{input.length} characters</span>
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 glass rounded-xl text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              onClick={handleOptimize}
              disabled={!input.trim() || optimizing}
              className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {optimizing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles size={16} /> Optimize Prompt
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {optimized && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card rounded-2xl p-6 border-indigo-500/30"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-indigo-400" />
                <h3 className="font-semibold text-white">Optimized Prompt</h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 glass rounded-xl text-sm text-gray-300 hover:text-white transition-all flex items-center gap-2"
                >
                  {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              {showTypewriter ? (
                <TypewriterText text={optimized} speed={15} className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap" />
              ) : (
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{optimized}</p>
              )}
            </div>
            <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Enhanced</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400" /> 342 tokens</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" /> +45% quality</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {input && !optimized && (
        <div className="glass rounded-xl p-4 flex items-center gap-3 text-sm text-gray-400">
          <ArrowRight size={16} className="text-indigo-400 animate-pulse" />
          Click &quot;Optimize Prompt&quot; to generate an AI-enhanced version
        </div>
      )}
    </div>
  );
}
