import { BarChart3, Newspaper, Brain, Loader2, CheckCircle2 } from 'lucide-react';
import type { AgentInfo } from '../types';

interface Props {
  agents: AgentInfo[];
}

const ICONS = {
  analytical: BarChart3,
  fundamental: Newspaper,
  strategy: Brain,
};

const COLORS = {
  analytical: { bg: 'from-accent-blue/20 to-accent-blue/5', text: 'text-accent-blue', border: 'border-accent-blue/30' },
  fundamental: { bg: 'from-accent-purple/20 to-accent-purple/5', text: 'text-accent-purple', border: 'border-accent-purple/30' },
  strategy: { bg: 'from-accent-cyan/20 to-accent-cyan/5', text: 'text-accent-cyan', border: 'border-accent-cyan/30' },
};

export default function AgentPanel({ agents }: Props) {
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-blue to-accent-purple" />
        <h3 className="text-sm font-bold text-white">Agents IA Multi-Couches</h3>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
          <span className="text-[10px] text-accent-green">Actifs</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {agents.map((agent) => {
          const Icon = ICONS[agent.type];
          const colors = COLORS[agent.type];
          
          return (
            <div key={agent.type} className={`rounded-lg border ${colors.border} bg-gradient-to-r ${colors.bg} p-3`}>
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-dark-800/50`}>
                  <Icon className={`w-4 h-4 ${colors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">{agent.name}</span>
                    {agent.status === 'analyzing' ? (
                      <span className="flex items-center gap-1 text-[10px] text-accent-orange">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Analyse...
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] text-accent-green">
                        <CheckCircle2 className="w-3 h-3" />
                        Prêt
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">{agent.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase">Précision</span>
                      <div className={`text-xs font-bold ${colors.text}`}>{agent.accuracy.toFixed(1)}%</div>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase">Traités</span>
                      <div className="text-xs font-bold text-slate-300">{agent.signalsProcessed.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase">Maj</span>
                      <div className="text-xs text-slate-400">{agent.lastUpdate}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
