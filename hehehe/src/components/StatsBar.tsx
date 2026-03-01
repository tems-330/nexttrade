import { TrendingUp, Target, BarChart3, Cpu, Globe, Sparkles } from 'lucide-react';

interface Props {
  stats: {
    totalSignals: number;
    winRate: number;
    avgRR: number;
    activeAgents: number;
    pairsMonitored: number;
    avgConfidence: number;
  };
}

export default function StatsBar({ stats }: Props) {
  const items = [
    { label: 'Signaux Générés', value: stats.totalSignals.toString(), icon: Sparkles, color: 'text-accent-purple' },
    { label: 'Win Rate IA', value: `${stats.winRate.toFixed(1)}%`, icon: TrendingUp, color: 'text-accent-green' },
    { label: 'Avg R:R', value: `1:${stats.avgRR.toFixed(1)}`, icon: Target, color: 'text-accent-cyan' },
    { label: 'Agents Actifs', value: stats.activeAgents.toString(), icon: Cpu, color: 'text-accent-blue' },
    { label: 'Paires Suivies', value: stats.pairsMonitored.toString(), icon: Globe, color: 'text-accent-orange' },
    { label: 'Confiance Moy.', value: `${stats.avgConfidence.toFixed(1)}%`, icon: BarChart3, color: 'text-accent-pink' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {items.map((item) => (
        <div key={item.label} className="glass-card rounded-xl p-3 text-center hover:scale-[1.02] transition-transform">
          <item.icon className={`w-4 h-4 ${item.color} mx-auto mb-1.5`} />
          <div className="text-lg font-bold text-white">{item.value}</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
