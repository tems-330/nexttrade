import { TrendingUp, TrendingDown, Minus, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import type { NewsItem } from '../types';

interface Props {
  news: NewsItem[];
}

export default function NewsPanel({ news }: Props) {
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-orange to-accent-red" />
        <h3 className="text-sm font-bold text-white">Flux News Économiques</h3>
        <div className="ml-auto">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-orange/10 text-accent-orange border border-accent-orange/20">
            Live Feed
          </span>
        </div>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        {news.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-lg bg-dark-800/40 border border-dark-600/20 hover:border-dark-500/40 transition-colors"
          >
            <div className="flex items-start gap-2">
              <div className="mt-0.5">
                {item.sentiment === 'bullish' ? (
                  <TrendingUp className="w-3.5 h-3.5 text-accent-green" />
                ) : item.sentiment === 'bearish' ? (
                  <TrendingDown className="w-3.5 h-3.5 text-accent-red" />
                ) : (
                  <Minus className="w-3.5 h-3.5 text-slate-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-300 leading-relaxed">{item.title}</p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent-purple/10 text-accent-purple border border-accent-purple/20">
                    {item.pair}
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                    item.impact === 'high'
                      ? 'bg-accent-red/10 text-accent-red border border-accent-red/20'
                      : item.impact === 'medium'
                        ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                        : 'bg-dark-600/30 text-slate-500 border border-dark-500/20'
                  }`}>
                    {item.impact === 'high' ? <AlertTriangle className="w-2.5 h-2.5" /> :
                     item.impact === 'medium' ? <AlertCircle className="w-2.5 h-2.5" /> :
                     <Info className="w-2.5 h-2.5" />}
                    {item.impact === 'high' ? 'Fort' : item.impact === 'medium' ? 'Moyen' : 'Faible'}
                  </span>
                  <span className="text-[9px] text-slate-600 ml-auto">{item.source} · {item.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
