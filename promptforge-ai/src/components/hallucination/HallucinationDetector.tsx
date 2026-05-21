'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldCheck, AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { getHallucinationData } from '@/lib/data';

interface HallucinationDetectorProps {
  modelId: string;
  modelName: string;
  modelIcon: string;
}

export default function HallucinationDetector({ modelId, modelName, modelIcon }: HallucinationDetectorProps) {
  const data = getHallucinationData()[modelId as keyof ReturnType<typeof getHallucinationData>];
  if (!data) return null;

  const riskColors: Record<string, string> = {
    very_low: 'from-emerald-500 to-teal-500',
    low: 'from-green-500 to-emerald-500',
    medium: 'from-amber-500 to-orange-500',
    high: 'from-red-500 to-rose-500',
  };

  const riskIcons: Record<string, any> = {
    very_low: ShieldCheck,
    low: Shield,
    medium: AlertTriangle,
    high: AlertCircle,
  };

  const RiskIcon = riskIcons[data.risk] || Shield;
  const riskColor = riskColors[data.risk] || 'from-gray-500 to-gray-600';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card rounded-2xl p-5 border-red-500/10"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-indigo-400" />
          <h4 className="text-sm font-semibold text-white">Safety Check</h4>
        </div>
        <span className="text-lg">{modelIcon}</span>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Trust Score</span>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            className="flex items-center gap-2"
          >
            <div className="w-24 h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${data.trustScore}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className={`h-full rounded-full bg-gradient-to-r ${riskColor}`}
              />
            </div>
            <span className="text-xs font-bold text-white">{data.trustScore}%</span>
          </motion.div>
        </div>
        <div className="flex items-center gap-2">
          <RiskIcon size={14} className={data.risk === 'very_low' || data.risk === 'low' ? 'text-green-400' : 'text-amber-400'} />
          <span className="text-xs text-gray-300">
            Risk Level: <span className="font-medium text-white capitalize">{data.risk.replace('_', ' ')}</span>
          </span>
        </div>
        <AnimatePresence>
          {data.flags.length > 0 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-1.5">
              <p className="text-xs text-gray-500 flex items-center gap-1"><AlertCircle size={12} /> Flags</p>
              {data.flags.map((flag) => (
                <div key={flag} className="flex items-center gap-2 text-xs text-amber-400 bg-amber-400/5 rounded-lg px-2 py-1">
                  <AlertTriangle size={10} />
                  {flag.replace(/_/g, ' ')}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {data.warnings.length > 0 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-1.5">
              <p className="text-xs text-gray-500 flex items-center gap-1"><Info size={12} /> Warnings</p>
              {data.warnings.map((w) => (
                <div key={w} className="flex items-center gap-2 text-xs text-orange-400 bg-orange-400/5 rounded-lg px-2 py-1">
                  <Info size={10} />
                  {w.replace(/_/g, ' ')}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {data.flags.length === 0 && data.warnings.length === 0 && (
          <div className="flex items-center gap-2 text-xs text-green-400 bg-green-400/5 rounded-lg px-3 py-2">
            <CheckCircle size={12} />
            No issues detected - response appears safe and factual
          </div>
        )}
      </div>
    </motion.div>
  );
}
