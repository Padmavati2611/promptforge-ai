'use client';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Download } from 'lucide-react';
import StatsCards from '@/components/analytics/StatsCards';
import { DailyPromptsChart, ModelPerformanceChart, ResponseTimeChart, UsagePieChart } from '@/components/analytics/Charts';
import ExportPanel from '@/components/export/ExportPanel';
import { analyticsData } from '@/lib/data';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">AI Analytics Dashboard</h1>
          <p className="text-gray-400 text-sm">Deep insights into prompt performance and model behavior</p>
        </div>
        <ExportPanel data={analyticsData} label="Download Report" />
      </motion.div>

      <StatsCards />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={18} className="text-indigo-400" />
            <h3 className="font-semibold text-white">Performance Overview</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <DailyPromptsChart />
            <ModelPerformanceChart />
            <ResponseTimeChart />
            <UsagePieChart />
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Model Rankings</h3>
          <div className="space-y-3">
            {[
              { name: 'GPT-4', rank: 1, score: 95, color: 'from-indigo-500 to-purple-500' },
              { name: 'Claude 3', rank: 2, score: 93, color: 'from-amber-500 to-orange-500' },
              { name: 'Gemini Pro', rank: 3, score: 90, color: 'from-blue-500 to-cyan-500' },
              { name: 'Llama 3', rank: 4, score: 86, color: 'from-purple-500 to-pink-500' },
            ].map((m) => (
              <div key={m.name} className="flex items-center gap-4 glass rounded-xl p-3">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${m.color} flex items-center justify-center text-xs font-bold text-white`}>
                  #{m.rank}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white font-medium">{m.name}</span>
                    <span className="text-xs text-gray-400">{m.score}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${m.color}`} style={{ width: `${m.score}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Insights</h3>
          <div className="space-y-4">
            {[
              { label: 'Best time to run prompts', value: '10:00 AM - 2:00 PM', desc: 'Lowest latency window', color: 'text-green-400' },
              { label: 'Most accurate model', value: 'GPT-4 (95%)', desc: 'Highest overall accuracy', color: 'text-indigo-400' },
              { label: 'Fastest responder', value: 'Gemini Pro (0.8s)', desc: 'Quickest average response', color: 'text-cyan-400' },
              { label: 'Token efficiency', value: 'Claude 3', desc: 'Best token-to-quality ratio', color: 'text-amber-400' },
            ].map((insight) => (
              <div key={insight.label} className="glass rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">{insight.label}</p>
                <p className={`text-sm font-semibold ${insight.color}`}>{insight.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{insight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
