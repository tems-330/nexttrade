import { useMemo } from 'react';
import { Area, XAxis, YAxis, ResponsiveContainer, Tooltip, Line, ComposedChart } from 'recharts';
import type { ChartDataPoint } from '../types';

interface Props {
  data: ChartDataPoint[];
  pair: string;
}

export default function MiniChart({ data, pair }: Props) {
  const isUp = useMemo(() => {
    if (data.length < 2) return true;
    return data[data.length - 1].price >= data[0].price;
  }, [data]);

  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-cyan to-accent-blue" />
          <h3 className="text-sm font-bold text-white">{pair}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-0.5 rounded bg-accent-blue/10 text-accent-blue border border-accent-blue/20">EMA 20</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-accent-purple/10 text-accent-purple border border-accent-purple/20">EMA 50</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-dark-600/30 text-slate-500 border border-dark-500/20">Bollinger</span>
        </div>
      </div>

      <div className="h-[200px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
            <defs>
              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isUp ? '#10b981' : '#ef4444'} stopOpacity={0.3} />
                <stop offset="100%" stopColor={isUp ? '#10b981' : '#ef4444'} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="bollingerGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f1425',
                border: '1px solid rgba(139,92,246,0.3)',
                borderRadius: '8px',
                fontSize: '11px',
                color: '#e2e8f0'
              }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Area type="monotone" dataKey="upper" stroke="none" fill="url(#bollingerGrad)" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="transparent" />
            <Line type="monotone" dataKey="upper" stroke="#8b5cf620" strokeWidth={1} dot={false} strokeDasharray="3 3" />
            <Line type="monotone" dataKey="lower" stroke="#8b5cf620" strokeWidth={1} dot={false} strokeDasharray="3 3" />
            <Line type="monotone" dataKey="ema50" stroke="#8b5cf6" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="ema20" stroke="#3b82f6" strokeWidth={1.5} dot={false} />
            <Area type="monotone" dataKey="price" stroke={isUp ? '#10b981' : '#ef4444'} strokeWidth={2} fill="url(#priceGrad)" dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
