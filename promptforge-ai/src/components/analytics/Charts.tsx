'use client';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, PieChart, Pie, Cell } from 'recharts';
import { analyticsData } from '@/lib/data';

const COLORS = ['#6366f1', '#06b6d4', '#d946ef', '#8b5cf6'];

export function DailyPromptsChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-white mb-4">Daily Prompts</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={analyticsData.dailyPrompts}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="date" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip
            contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#fff' }}
            labelStyle={{ color: '#999' }}
          />
          <Bar dataKey="prompts" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function ModelPerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-white mb-4">Model Performance</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={analyticsData.modelPerformance}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} domain={[0, 100]} />
          <Tooltip
            contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#fff' }}
          />
          <Legend />
          <Bar dataKey="accuracy" fill="#6366f1" radius={[4, 4, 0, 0]} name="Accuracy" />
          <Bar dataKey="speed" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Speed" />
          <Bar dataKey="usage" fill="#d946ef" radius={[4, 4, 0, 0]} name="Usage %" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function ResponseTimeChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-white mb-4">Response Times (s)</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={analyticsData.responseTimes}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="time" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip
            contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#fff' }}
          />
          <Legend />
          <Line type="monotone" dataKey="gpt4" stroke="#6366f1" strokeWidth={2} dot={false} name="GPT-4" />
          <Line type="monotone" dataKey="gemini" stroke="#06b6d4" strokeWidth={2} dot={false} name="Gemini" />
          <Line type="monotone" dataKey="claude" stroke="#d946ef" strokeWidth={2} dot={false} name="Claude" />
          <Line type="monotone" dataKey="llama" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Llama" />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function UsagePieChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-white mb-4">Model Usage</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={analyticsData.modelPerformance.map(m => ({ name: m.name, value: m.usage }))}
            cx="50%" cy="50%" innerRadius={50} outerRadius={80}
            paddingAngle={5} dataKey="value"
          >
            {analyticsData.modelPerformance.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#fff' }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
