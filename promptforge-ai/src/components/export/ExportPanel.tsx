'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileJson, FileText, FileSpreadsheet, Check, ChevronDown } from 'lucide-react';

interface ExportPanelProps {
  data: any;
  label?: string;
}

export default function ExportPanel({ data, label = 'Export' }: ExportPanelProps) {
  const [open, setOpen] = useState(false);
  const [exported, setExported] = useState<string | null>(null);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'promptforge-report.json';
    a.click();
    URL.revokeObjectURL(url);
    setExported('json');
    setTimeout(() => setExported(null), 2000);
  };

  const exportTXT = () => {
    const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'promptforge-report.txt';
    a.click();
    URL.revokeObjectURL(url);
    setExported('txt');
    setTimeout(() => setExported(null), 2000);
  };

  const exportCSV = () => {
    const obj = typeof data === 'object' ? data : {};
    const headers = Object.keys(obj);
    const values = Object.values(obj);
    const csv = [headers.join(','), values.join(',')].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'promptforge-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    setExported('csv');
    setTimeout(() => setExported(null), 2000);
  };

  const exports = [
    { id: 'json', icon: FileJson, label: 'Export JSON', action: exportJSON },
    { id: 'txt', icon: FileText, label: 'Export Text', action: exportTXT },
    { id: 'csv', icon: FileSpreadsheet, label: 'Export CSV', action: exportCSV },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 glass rounded-xl text-sm text-gray-300 hover:text-white transition-all flex items-center gap-2"
      >
        <Download size={14} />
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 top-12 w-48 glass-strong rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-50"
          >
            {exports.map((e) => (
              <button
                key={e.id}
                onClick={() => { e.action(); setOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 transition-colors"
              >
                {exported === e.id ? (
                  <Check size={16} className="text-green-400" />
                ) : (
                  <e.icon size={16} className="text-gray-400" />
                )}
                {exported === e.id ? 'Exported!' : e.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
