'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { llmModels, getLLMResponse } from '@/lib/data';
import TypewriterText from '@/components/ui/TypewriterText';

interface LLMComparisonProps {
  prompt: string;
}

export default function LLMComparison({ prompt }: LLMComparisonProps) {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [streaming, setStreaming] = useState<Record<string, boolean>>({});

  const handleCompare = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponses({});
    setStreaming({});
    setTimeout(() => {
      const results: Record<string, string> = {};
      const str: Record<string, boolean> = {};
      llmModels.forEach(m => {
        results[m.id] = getLLMResponse(m.id, prompt);
        str[m.id] = true;
      });
      setResponses(results);
      setStreaming(str);
      setLoading(false);
    }, 2000);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  useEffect(() => {
    if (prompt) handleCompare();
  }, [prompt]);

  if (!prompt) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Bot size={18} className="text-indigo-400" />
          Multi-LLM Responses
        </h3>
        {loading && (
          <div className="flex items-center gap-2 text-sm text-indigo-400">
            <div className="w-4 h-4 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
            Analyzing...
          </div>
        )}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {llmModels.map((model, i) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.3 }}
            className={`glass-card rounded-2xl overflow-hidden border-t-4`}
            style={{ borderTopColor: model.color }}
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-lg">
                  {model.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{model.name}</p>
                  <p className="text-xs text-gray-500">{model.provider}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {responses[model.id] && (
                  <button
                    onClick={() => handleCopy(model.id, responses[model.id])}
                    className="p-2 glass rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {copied === model.id ? <Check size={14} className="text-green-400" /> : <Copy size={14} className="text-gray-400" />}
                  </button>
                )}
              </div>
            </div>
            <div className="p-4 max-h-60 overflow-y-auto">
              {loading && !responses[model.id] ? (
                <div className="space-y-2">
                  <div className="h-3 bg-white/5 rounded animate-pulse w-full" />
                  <div className="h-3 bg-white/5 rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-white/5 rounded animate-pulse w-5/6" />
                </div>
              ) : responses[model.id] ? (
                <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {streaming[model.id] ? (
                    <TypewriterText
                      text={responses[model.id]}
                      speed={10}
                      onComplete={() => setStreaming(prev => ({ ...prev, [model.id]: false }))}
                    />
                  ) : (
                    responses[model.id]
                  )}
                </div>
              ) : null}
            </div>
            {responses[model.id] && (
              <div className="px-4 pb-4">
                <button
                  onClick={() => setExpanded(prev => ({ ...prev, [model.id]: !prev[model.id] }))}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {expanded[model.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {expanded[model.id] ? 'Show less' : 'Show more'}
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
