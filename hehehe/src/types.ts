export type TradingMode = 'scalping' | 'intraday' | 'swing';
export type Direction = 'LONG' | 'SHORT';
export type AgentStatus = 'analyzing' | 'ready' | 'idle';

export interface Signal {
  id: string;
  pair: string;
  direction: Direction;
  entryPrice: number;
  tp1: number;
  tp2: number;
  tp3: number;
  sl: number;
  confidence: number;
  timeframe: string;
  mode: TradingMode;
  timestamp: Date;
  rsi: number;
  macd: { value: number; signal: number; histogram: number };
  ema: { ema20: number; ema50: number; ema200: number };
  bollingerPosition: 'upper' | 'middle' | 'lower';
  volumeProfile: 'high' | 'medium' | 'low';
  newsImpact: 'positive' | 'negative' | 'neutral';
  agentScores: {
    analytical: number;
    fundamental: number;
    strategy: number;
  };
}

export interface NewsItem {
  id: string;
  title: string;
  impact: 'high' | 'medium' | 'low';
  sentiment: 'bullish' | 'bearish' | 'neutral';
  pair: string;
  time: string;
  source: string;
}

export interface AgentInfo {
  name: string;
  type: 'analytical' | 'fundamental' | 'strategy';
  status: AgentStatus;
  lastUpdate: string;
  signalsProcessed: number;
  accuracy: number;
  description: string;
}

export interface IndicatorData {
  name: string;
  value: string;
  signal: 'buy' | 'sell' | 'neutral';
}

export interface ChartDataPoint {
  time: string;
  price: number;
  ema20: number;
  ema50: number;
  upper: number;
  lower: number;
}
