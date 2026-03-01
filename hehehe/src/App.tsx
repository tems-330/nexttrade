import { useState, useEffect, useCallback } from 'react';
import type { TradingMode, Signal, NewsItem, AgentInfo, ChartDataPoint } from './types';
import { generateSignals, generateNews, generateAgents, generateChartData, getMarketStats } from './data/engine';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import SignalCard from './components/SignalCard';
import AgentPanel from './components/AgentPanel';
import NewsPanel from './components/NewsPanel';
import StatsBar from './components/StatsBar';
import MiniChart from './components/MiniChart';
import { RefreshCw, Filter, SlidersHorizontal, ChevronDown, ArrowUpRight, ArrowDownRight, Eye } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState<TradingMode>('intraday');
  const [signals, setSignals] = useState<Signal[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [agents, setAgents] = useState<AgentInfo[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [stats, setStats] = useState(getMarketStats());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterDirection, setFilterDirection] = useState<'all' | 'LONG' | 'SHORT'>('all');
  const [filterMinConfidence, setFilterMinConfidence] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPair, setSelectedPair] = useState('EUR/USD');
  const [animKey, setAnimKey] = useState(0);

  const refreshAll = useCallback((newMode?: TradingMode) => {
    setIsRefreshing(true);
    const m = newMode ?? mode;
    
    setTimeout(() => {
      const sigs = generateSignals(m, 9);
      setSignals(sigs);
      setNews(generateNews(8));
      setAgents(generateAgents());
      setStats(getMarketStats());
      if (sigs.length > 0) {
        setSelectedPair(sigs[0].pair);
        setChartData(generateChartData(sigs[0].pair));
      }
      setAnimKey(k => k + 1);
      setIsRefreshing(false);
    }, 600);
  }, [mode]);

  useEffect(() => {
    refreshAll();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(generateAgents());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleModeChange = (newMode: TradingMode) => {
    setMode(newMode);
    refreshAll(newMode);
  };

  const handlePairSelect = (pair: string) => {
    setSelectedPair(pair);
    setChartData(generateChartData(pair));
  };

  const filteredSignals = signals.filter(s => {
    if (filterDirection !== 'all' && s.direction !== filterDirection) return false;
    if (s.confidence < filterMinConfidence) return false;
    return true;
  });

  const longCount = signals.filter(s => s.direction === 'LONG').length;
  const shortCount = signals.filter(s => s.direction === 'SHORT').length;
  const avgConf = signals.length > 0
    ? Math.round(signals.reduce((a, s) => a + s.confidence, 0) / signals.length)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-main">
      <Header />

      <main className="max-w-[1920px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Mode Selector */}
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <SlidersHorizontal className="w-4 h-4 text-accent-purple" />
            <h2 className="text-sm font-bold text-white">Mode de Trading</h2>
          </div>
          <ModeSelector mode={mode} onChange={handleModeChange} />
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => refreshAll()}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple text-white text-sm font-medium hover:shadow-lg hover:shadow-accent-purple/20 transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Analyse en cours...' : 'Nouveaux Signaux IA'}
            </button>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700/50 border border-dark-500/30 text-slate-400 text-sm hover:text-white hover:border-dark-500/60 transition-all cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              Filtres
              <ChevronDown className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="flex items-center gap-4 ml-auto text-xs">
            <div className="flex items-center gap-1.5">
              <ArrowUpRight className="w-3.5 h-3.5 text-accent-green" />
              <span className="text-slate-400">{longCount} Long</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ArrowDownRight className="w-3.5 h-3.5 text-accent-red" />
              <span className="text-slate-400">{shortCount} Short</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-accent-purple" />
              <span className="text-slate-400">Confiance moy: {avgConf}%</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="glass-card rounded-xl p-4 animate-slide-in">
            <div className="flex flex-wrap gap-4 items-end">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1.5">Direction</label>
                <div className="flex gap-1.5">
                  {(['all', 'LONG', 'SHORT'] as const).map(d => (
                    <button
                      key={d}
                      onClick={() => setFilterDirection(d)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        filterDirection === d
                          ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/40'
                          : 'bg-dark-700/30 text-slate-500 border border-dark-600/20 hover:text-slate-300'
                      }`}
                    >
                      {d === 'all' ? 'Tous' : d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1.5">
                  Confiance min: {filterMinConfidence}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={filterMinConfidence}
                  onChange={(e) => setFilterMinConfidence(Number(e.target.value))}
                  className="w-48 accent-accent-purple"
                />
              </div>
              <div className="text-xs text-slate-500">
                {filteredSignals.length} / {signals.length} signaux affichés
              </div>
            </div>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Signals - 3 cols */}
          <div className="xl:col-span-3 space-y-6">
            {/* Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <MiniChart data={chartData} pair={selectedPair} />
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-green to-accent-cyan" />
                  <h3 className="text-sm font-bold text-white">Paires Actives</h3>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[...new Set(signals.map(s => s.pair))].map(pair => {
                    const sig = signals.find(s => s.pair === pair);
                    const isActive = selectedPair === pair;
                    return (
                      <button
                        key={pair}
                        onClick={() => handlePairSelect(pair)}
                        className={`p-2 rounded-lg text-center transition-all cursor-pointer ${
                          isActive
                            ? 'bg-accent-purple/15 border border-accent-purple/40'
                            : 'bg-dark-800/40 border border-dark-600/20 hover:border-dark-500/40'
                        }`}
                      >
                        <div className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>{pair}</div>
                        {sig && (
                          <div className={`text-[10px] mt-0.5 ${sig.direction === 'LONG' ? 'text-accent-green' : 'text-accent-red'}`}>
                            {sig.direction} · {sig.confidence}%
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                
                {/* Top Signal Detail */}
                {signals[0] && (
                  <div className="mt-4 p-3 rounded-lg bg-dark-800/40 border border-accent-purple/20">
                    <div className="text-[10px] text-accent-purple uppercase tracking-wider mb-2">🏆 Meilleur Signal</div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-white font-bold">{signals[0].pair}</span>
                        <span className={`ml-2 text-xs ${signals[0].direction === 'LONG' ? 'text-accent-green' : 'text-accent-red'}`}>
                          {signals[0].direction}
                        </span>
                      </div>
                      <div className="text-accent-purple font-bold">{signals[0].confidence}%</div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      <div className="text-center">
                        <div className="text-[9px] text-slate-500">RSI</div>
                        <div className="text-xs font-mono text-slate-300">{signals[0].rsi}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] text-slate-500">EMA 20</div>
                        <div className="text-xs font-mono text-slate-300">{signals[0].ema.ema20}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] text-slate-500">EMA 50</div>
                        <div className="text-xs font-mono text-slate-300">{signals[0].ema.ema50}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[9px] text-slate-500">EMA 200</div>
                        <div className="text-xs font-mono text-slate-300">{signals[0].ema.ema200}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Signal Cards Grid */}
            <div key={animKey} className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
              {filteredSignals.map((signal, i) => (
                <SignalCard key={signal.id} signal={signal} index={i} />
              ))}
              {filteredSignals.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <div className="text-slate-500 text-sm">Aucun signal ne correspond aux filtres sélectionnés.</div>
                  <button
                    onClick={() => { setFilterDirection('all'); setFilterMinConfidence(0); }}
                    className="mt-2 text-accent-purple text-xs hover:underline cursor-pointer"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - 1 col */}
          <div className="space-y-6">
            <AgentPanel agents={agents} />
            <NewsPanel news={news} />

            {/* Disclaimer */}
            <div className="glass-card rounded-xl p-4">
              <div className="text-[10px] text-slate-500 leading-relaxed">
                <span className="text-accent-orange font-bold">⚠ Avertissement :</span> Les signaux générés par NexTrade AI sont à titre éducatif uniquement. 
                Le trading comporte des risques de perte en capital. Utilisez toujours une gestion de risque appropriée. 
                Les performances passées ne garantissent pas les résultats futurs.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-dark-600/30 pt-6 pb-4 mt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="text-xs text-slate-600">
              © 2025 NexTrade AI — Multi-Agent Trading Intelligence Platform
            </div>
            <div className="flex items-center gap-4 text-[10px] text-slate-600">
              <span>Architecture Multi-Agents</span>
              <span>•</span>
              <span>15 Paires Actives</span>
              <span>•</span>
              <span>Prop Firm Compatible</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
