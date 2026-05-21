'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, GitCompareArrows, BarChart3,
  History, Settings, Zap, Menu, X, ChevronLeft
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/optimizer', icon: Sparkles, label: 'Prompt Optimizer' },
  { href: '/dashboard/compare', icon: GitCompareArrows, label: 'LLM Comparison' },
  { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/dashboard/history', icon: History, label: 'History' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 glass p-2 rounded-lg"
      >
        <Menu size={20} />
      </button>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <aside className={`
        fixed lg:static z-50 h-screen transition-all duration-300
        ${collapsed ? 'w-20' : 'w-64'}
        ${mobileOpen ? 'left-0' : '-left-72 lg:left-0'}
      `}>
        <div className="h-full glass-strong flex flex-col border-r border-white/10">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                <Zap className="text-white" size={20} />
              </div>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold text-lg neon-text">
                  PromptForge
                </motion.span>
              )}
            </Link>
            <button
              onClick={() => { setCollapsed(!collapsed); setMobileOpen(false); }}
              className="hidden lg:block p-1.5 rounded-lg hover:bg-white/5"
            >
              <ChevronLeft size={18} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
            </button>
            <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1.5">
              <X size={18} />
            </button>
          </div>
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 border border-indigo-500/30'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <item.icon size={20} className={isActive ? 'text-indigo-400' : 'text-gray-400'} />
                    {!collapsed && (
                      <span className={`text-sm ${isActive ? 'text-white font-medium' : 'text-gray-400'}`}>
                        {item.label}
                      </span>
                    )}
                    {isActive && !collapsed && (
                      <motion.div layoutId="active" className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>
          <div className="p-3 border-t border-white/10">
            <div className="glass rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">AI Credits</p>
              <p className="text-lg font-bold neon-text">2,847</p>
              <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
