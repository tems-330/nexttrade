import { Timer, Clock, TrendingUp } from 'lucide-react';
import type { TradingMode } from '../types';

interface Props {
  mode: TradingMode;
  onChange: (mode: TradingMode) => void;
}

const modes: { key: TradingMode; label: string; desc: string; timeframes: string; icon: typeof Timer }[] = [
  { key: 'scalping', label: 'Scalping', desc: 'Signaux ultra-rapides', timeframes: 'M1 · M5 · M15', icon: Timer },
  { key: 'intraday', label: 'Intraday', desc: 'Sessions journalières', timeframes: 'M15 · M30 · H1', icon: Clock },
  { key: 'swing', label: 'Swing', desc: 'Positions multi-jours', timeframes: 'H4 · D1 · W1', icon: TrendingUp },
];

export default function ModeSelector({ mode, onChange }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {modes.map((m) => {
        const active = mode === m.key;
        const Icon = m.icon;
        return (
          <button
            key={m.key}
            onClick={() => onChange(m.key)}
            className={`
              flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 cursor-pointer
              ${active
                ? 'mode-btn-active border-accent-purple/60'
                : 'bg-dark-800/50 border-dark-600/30 hover:border-dark-500/50 hover:bg-dark-700/30'
              }
            `}
          >
            <div className={`p-2 rounded-lg ${active ? 'bg-accent-purple/20' : 'bg-dark-700/50'}`}>
              <Icon className={`w-5 h-5 ${active ? 'text-accent-purple' : 'text-slate-500'}`} />
            </div>
            <div className="text-left">
              <div className={`text-sm font-semibold ${active ? 'text-white' : 'text-slate-400'}`}>
                {m.label}
              </div>
              <div className="text-[10px] text-slate-500">{m.desc}</div>
              <div className={`text-[10px] mt-0.5 font-mono ${active ? 'text-accent-cyan' : 'text-slate-600'}`}>
                {m.timeframes}
              </div>
            </div>
            {active && (
              <div className="ml-auto w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}
