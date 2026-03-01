import { ArrowUpRight, ArrowDownRight, Target, ShieldAlert, BarChart3, Brain, Newspaper, Cpu } from 'lucide-react';
import type { Signal } from '../types';

interface Props {
  signal: Signal;
  index: number;
}

export default function SignalCard({ signal, index }: Props) {
  const isLong = signal.direction === 'LONG';

  const confidenceColor = signal.confidence >= 80
    ? 'text-accent-green'
    : signal.confidence >= 65
      ? 'text-accent-orange'
      : 'text-accent-red';

  const confidenceBg = signal.confidence >= 80
    ? 'from-accent-green/20 to-accent-green/5'
    : signal.confidence >= 65
      ? 'from-accent-orange/20 to-accent-orange/5'
      : 'from-accent-red/20 to-accent-red/5';

  const rsiSignal = signal.rsi > 70 ? 'Suracheté' : signal.rsi < 30 ? 'Survendu' : 'Neutre';
  const rsiColor = signal.rsi > 70 ? 'text-accent-red' : signal.rsi < 30 ? 'text-accent-green' : 'text-slate-400';

  return (
    <div
      className={`glass-card rounded-xl overflow-hidden animate-slide-in ${isLong ? 'signal-long' : 'signal-short'}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isLong ? 'bg-accent-green/10' : 'bg-accent-red/10'}`}>
            {isLong
              ? <ArrowUpRight className="w-5 h-5 text-accent-green" />
              : <ArrowDownRight className="w-5 h-5 text-accent-red" />
            }
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-base">{signal.pair}</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isLong ? 'bg-accent-green/20 text-accent-green' : 'bg-accent-red/20 text-accent-red'}`}>
                {signal.direction}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-slate-500 font-mono">{signal.timeframe}</span>
              <span className="text-[10px] text-slate-600">•</span>
              <span className="text-[10px] text-slate-500">{signal.id}</span>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="flex flex-col items-center">
          <div className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${confidenceBg} flex items-center justify-center`}>
            <svg className="absolute inset-0 w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="3"
                className="text-dark-600/30" />
              <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="3"
                className={confidenceColor}
                strokeDasharray={`${signal.confidence * 1.508} 151`}
                strokeLinecap="round"
              />
            </svg>
            <span className={`text-sm font-bold ${confidenceColor}`}>{signal.confidence}%</span>
          </div>
          <span className="text-[9px] text-slate-500 mt-1">Confiance</span>
        </div>
      </div>

      {/* Price Levels */}
      <div className="px-4 pb-3">
        <div className="bg-dark-800/60 rounded-lg p-3 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
              Entrée
            </span>
            <span className="text-sm font-mono font-bold text-white">{signal.entryPrice}</span>
          </div>
          
          <div className="border-t border-dark-600/30" />
          
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <Target className="w-3 h-3 text-accent-green" /> TP 1
            </span>
            <span className="text-sm font-mono text-accent-green">{signal.tp1}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <Target className="w-3 h-3 text-accent-green" /> TP 2
            </span>
            <span className="text-sm font-mono text-accent-green">{signal.tp2}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <Target className="w-3 h-3 text-accent-green" /> TP 3
            </span>
            <span className="text-sm font-mono text-accent-green">{signal.tp3}</span>
          </div>
          
          <div className="border-t border-dark-600/30" />
          
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-accent-red" /> Stop Loss
            </span>
            <span className="text-sm font-mono text-accent-red font-bold">{signal.sl}</span>
          </div>
        </div>
      </div>

      {/* Indicators mini */}
      <div className="px-4 pb-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-dark-800/40 rounded-lg p-2 text-center">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider">RSI</div>
            <div className={`text-xs font-bold font-mono ${rsiColor}`}>{signal.rsi}</div>
            <div className={`text-[8px] ${rsiColor}`}>{rsiSignal}</div>
          </div>
          <div className="bg-dark-800/40 rounded-lg p-2 text-center">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider">MACD</div>
            <div className={`text-xs font-bold font-mono ${signal.macd.histogram > 0 ? 'text-accent-green' : 'text-accent-red'}`}>
              {signal.macd.histogram > 0 ? '+' : ''}{signal.macd.histogram}
            </div>
            <div className={`text-[8px] ${signal.macd.histogram > 0 ? 'text-accent-green' : 'text-accent-red'}`}>
              {signal.macd.histogram > 0 ? 'Haussier' : 'Baissier'}
            </div>
          </div>
          <div className="bg-dark-800/40 rounded-lg p-2 text-center">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider">Volume</div>
            <div className={`text-xs font-bold ${
              signal.volumeProfile === 'high' ? 'text-accent-green' :
              signal.volumeProfile === 'medium' ? 'text-accent-orange' : 'text-slate-400'
            }`}>
              {signal.volumeProfile === 'high' ? '▲ Fort' : signal.volumeProfile === 'medium' ? '● Moyen' : '▼ Faible'}
            </div>
            <div className="text-[8px] text-slate-500">Profile</div>
          </div>
        </div>
      </div>

      {/* Agent Scores */}
      <div className="px-4 pb-4">
        <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-2">Scores Agents IA</div>
        <div className="space-y-1.5">
          {[
            { label: 'Analytique', score: signal.agentScores.analytical, icon: BarChart3, color: 'bg-accent-blue' },
            { label: 'Fondamental', score: signal.agentScores.fundamental, icon: Newspaper, color: 'bg-accent-purple' },
            { label: 'Stratégie', score: signal.agentScores.strategy, icon: Brain, color: 'bg-accent-cyan' },
          ].map((a) => (
            <div key={a.label} className="flex items-center gap-2">
              <a.icon className="w-3 h-3 text-slate-500 shrink-0" />
              <div className="flex-1 h-1.5 bg-dark-700/50 rounded-full overflow-hidden">
                <div
                  className={`h-full ${a.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${a.score}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-400 w-8 text-right">{a.score}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-dark-800/30 border-t border-dark-600/20 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-accent-purple" />
          <span className="text-[9px] text-slate-500">Bollinger: {signal.bollingerPosition}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`text-[9px] ${signal.newsImpact === 'positive' ? 'text-accent-green' : signal.newsImpact === 'negative' ? 'text-accent-red' : 'text-slate-500'}`}>
            News: {signal.newsImpact === 'positive' ? '🟢 Positif' : signal.newsImpact === 'negative' ? '🔴 Négatif' : '⚪ Neutre'}
          </span>
        </div>
      </div>
    </div>
  );
}
