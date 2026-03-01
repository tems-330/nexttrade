import { Activity, Wifi, Zap, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="relative border-b border-dark-600/50 bg-dark-900/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 via-accent-purple/5 to-accent-cyan/5" />
      <div className="relative max-w-[1920px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center shadow-lg shadow-accent-purple/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-accent-green rounded-full border-2 border-dark-900 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gradient tracking-tight">NexTrade AI</h1>
            <p className="text-[10px] text-slate-500 tracking-widest uppercase">Multi-Agent Trading Signals</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-700/50 border border-dark-500/30">
            <Wifi className="w-3.5 h-3.5 text-accent-green" />
            <span className="text-xs text-accent-green font-medium">Live</span>
            <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-700/50 border border-dark-500/30">
            <Activity className="w-3.5 h-3.5 text-accent-purple" />
            <span className="text-xs text-slate-400">3 Agents Actifs</span>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-700/50 border border-dark-500/30">
            <Shield className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-xs text-slate-400">Prop Firm Ready</span>
          </div>

          <div className="text-right">
            <div className="text-sm font-mono text-slate-300">
              {time.toLocaleTimeString('fr-FR')}
            </div>
            <div className="text-[10px] text-slate-500">
              {time.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
