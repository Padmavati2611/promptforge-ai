'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { History, Search, Trash2, Clock, Sparkles, ChevronRight, Star, Filter } from 'lucide-react';
import ExportPanel from '@/components/export/ExportPanel';

const initialHistory = [
  { id: 1, prompt: 'Write a blog post about AI in healthcare', model: 'GPT-4', score: 95, date: '2026-05-16', time: '2 min ago', saved: true },
  { id: 2, prompt: 'Generate code for a React calculator component', model: 'Claude 3', score: 92, date: '2026-05-16', time: '15 min ago', saved: false },
  { id: 3, prompt: 'Explain quantum computing to a 10-year-old', model: 'Gemini Pro', score: 88, date: '2026-05-15', time: '1 hour ago', saved: true },
  { id: 4, prompt: 'Create a marketing email for a SaaS product', model: 'Llama 3', score: 85, date: '2026-05-15', time: '3 hours ago', saved: false },
  { id: 5, prompt: 'Write a Python script for data analysis', model: 'GPT-4', score: 94, date: '2026-05-14', time: '1 day ago', saved: true },
  { id: 6, prompt: 'Draft a professional LinkedIn profile summary', model: 'GPT-4', score: 91, date: '2026-05-14', time: '1 day ago', saved: false },
  { id: 7, prompt: 'Generate unit test cases for an API endpoint', model: 'Claude 3', score: 90, date: '2026-05-13', time: '2 days ago', saved: true },
  { id: 8, prompt: 'Explain the difference between SQL and NoSQL', model: 'Gemini Pro', score: 87, date: '2026-05-13', time: '2 days ago', saved: false },
];

export default function HistoryPage() {
  const [search, setSearch] = useState('');
  const [history, setHistory] = useState(initialHistory);
  const [filter, setFilter] = useState<'all' | 'saved'>('all');

  const filtered = history.filter(h => {
    const matchesSearch = h.prompt.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'saved' && h.saved);
    return matchesSearch && matchesFilter;
  });

  const deleteItem = (id: number) => setHistory(prev => prev.filter(h => h.id !== id));
  const toggleSaved = (id: number) => setHistory(prev => prev.map(h => h.id === id ? { ...h, saved: !h.saved } : h));

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Prompt History</h1>
          <p className="text-gray-400 text-sm">Browse and manage your past prompts and results</p>
        </div>
        <ExportPanel data={filtered} label="Export History" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search prompts..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-2 rounded-xl text-xs transition-all ${filter === 'all' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'glass text-gray-400 hover:text-white'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('saved')}
              className={`px-3 py-2 rounded-xl text-xs transition-all flex items-center gap-1 ${filter === 'saved' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'glass text-gray-400 hover:text-white'}`}
            >
              <Star size={12} /> Saved
            </button>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-2xl p-4 hover:border-indigo-500/20 transition-all group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Clock size={12} className="text-gray-500 shrink-0" />
                  <span className="text-xs text-gray-500">{item.time}</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                  {item.saved && <Star size={12} className="text-amber-400 fill-amber-400" />}
                </div>
                <p className="text-sm text-white truncate">{item.prompt}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs glass rounded-full px-2 py-0.5 text-indigo-400">{item.model}</span>
                  <span className="text-xs text-gray-400">Score: {item.score}%</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleSaved(item.id)}
                  className={`p-2 rounded-lg transition-colors ${item.saved ? 'text-amber-400' : 'text-gray-500 hover:text-amber-400'}`}
                >
                  <Star size={14} />
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
                <button className="p-2 rounded-lg text-gray-500 hover:text-indigo-400 transition-colors">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <History size={40} className="mx-auto text-gray-500 mb-3" />
            <p className="text-gray-400 text-sm">No prompts found</p>
          </div>
        )}
      </div>
    </div>
  );
}
