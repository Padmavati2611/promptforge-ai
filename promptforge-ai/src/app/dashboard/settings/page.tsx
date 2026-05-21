'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Shield, Palette, Key, Globe, ChevronRight, Check } from 'lucide-react';

const sections = [
  { id: 'profile', icon: User, label: 'Profile', desc: 'Manage your personal information' },
  { id: 'notifications', icon: Bell, label: 'Notifications', desc: 'Configure notifications and alerts' },
  { id: 'security', icon: Shield, label: 'Security', desc: 'Password and authentication settings' },
  { id: 'appearance', icon: Palette, label: 'Appearance', desc: 'Theme and display preferences' },
  { id: 'api', icon: Key, label: 'API Keys', desc: 'Manage your API credentials' },
  { id: 'language', icon: Globe, label: 'Language', desc: 'Language and region settings' },
];

export default function SettingsPage() {
  const [active, setActive] = useState('profile');

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your account and preferences</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-2">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full text-left glass rounded-xl p-3 transition-all ${
                active === s.id ? 'border-indigo-500/30 bg-indigo-500/10' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${active === s.id ? 'bg-indigo-500/20' : 'bg-white/5'}`}>
                  <s.icon size={16} className={active === s.id ? 'text-indigo-400' : 'text-gray-400'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{s.label}</p>
                  <p className="text-xs text-gray-500 truncate">{s.desc}</p>
                </div>
                {active === s.id && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
              </div>
            </button>
          ))}
        </motion.div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-2 glass-card rounded-2xl p-6"
        >
          {active === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-white">Profile Information</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold">
                  U
                </div>
                <div>
                  <p className="text-white font-medium">User</p>
                  <p className="text-sm text-gray-400">Pro Plan</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: 'First Name', value: 'John' },
                  { label: 'Last Name', value: 'Doe' },
                  { label: 'Email', value: 'john@example.com' },
                  { label: 'Company', value: 'PromptForge AI' },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs text-gray-400 mb-1">{field.label}</label>
                    <input
                      defaultValue={field.value}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    />
                  </div>
                ))}
              </div>
              <button className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:from-indigo-600 hover:to-purple-700 transition-all">
                <Check size={16} /> Save Changes
              </button>
            </div>
          )}
          {active === 'notifications' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-white">Notification Preferences</h3>
              {[
                { label: 'Email notifications', desc: 'Receive updates via email' },
                { label: 'Push notifications', desc: 'Browser push notifications' },
                { label: 'Weekly report', desc: 'Weekly analytics summary' },
                { label: 'Model updates', desc: 'When new models are available' },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between glass rounded-xl p-4">
                  <div>
                    <p className="text-sm text-white">{n.label}</p>
                    <p className="text-xs text-gray-500">{n.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-indigo-500 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                  </label>
                </div>
              ))}
            </div>
          )}
          {active === 'appearance' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-white">Appearance</h3>
              <div>
                <label className="block text-xs text-gray-400 mb-3">Theme</label>
                <div className="flex gap-3">
                  {['Dark', 'Light', 'System'].map((theme) => (
                    <button
                      key={theme}
                      className={`px-6 py-3 rounded-xl text-sm transition-all ${
                        theme === 'Dark' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'glass text-gray-400 hover:text-white'
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-3">Accent Color</label>
                <div className="flex gap-3">
                  {[
                    { color: '#6366f1', name: 'Indigo' },
                    { color: '#06b6d4', name: 'Cyan' },
                    { color: '#d946ef', name: 'Pink' },
                    { color: '#10b981', name: 'Emerald' },
                    { color: '#f59e0b', name: 'Amber' },
                  ].map((c) => (
                    <button
                      key={c.name}
                      className="w-10 h-10 rounded-xl transition-transform hover:scale-110"
                      style={{ backgroundColor: c.color }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          {(active === 'security' || active === 'api' || active === 'language') && (
            <div className="space-y-6">
              <h3 className="font-semibold text-white capitalize">{active} Settings</h3>
              <p className="text-sm text-gray-400">Coming soon. This section is under development.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
