'use client';
import { Bell, Search, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [notifications] = useState([
    { id: 1, text: 'GPT-4 analysis complete', time: '2 min ago', read: false },
    { id: 2, text: 'New prompt template added', time: '1 hour ago', read: true },
    { id: 3, text: 'Weekly report ready', time: '3 hours ago', read: true },
  ]);
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="sticky top-0 z-30 glass-strong border-b border-white/10">
      <div className="flex items-center justify-between px-4 lg:px-8 h-16">
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search prompts..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <button onClick={() => setDark(!dark)} className="p-2 rounded-xl hover:bg-white/5 transition-colors">
            {dark ? <Sun size={18} className="text-gray-400" /> : <Moon size={18} className="text-gray-400" />}
          </button>
          <div className="relative">
            <button onClick={() => setShowNotifs(!showNotifs)} className="p-2 rounded-xl hover:bg-white/5 transition-colors relative">
              <Bell size={18} className="text-gray-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-80 glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                >
                  <div className="p-3 border-b border-white/10">
                    <h3 className="text-sm font-semibold">Notifications</h3>
                  </div>
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-3 border-b border-white/5 hover:bg-white/5 transition-colors ${!n.read ? 'bg-indigo-500/5' : ''}`}>
                      <p className="text-sm text-gray-300">{n.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-3 ml-2 pl-3 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold">
              U
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">User</p>
              <p className="text-xs text-gray-500">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
