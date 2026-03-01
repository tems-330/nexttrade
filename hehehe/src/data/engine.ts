import type { Signal, NewsItem, AgentInfo, TradingMode, Direction, ChartDataPoint } from '../types';

const FOREX_PAIRS = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD',
  'EUR/GBP', 'NZD/USD', 'USD/CHF', 'EUR/JPY', 'GBP/JPY',
  'XAU/USD', 'BTC/USD', 'ETH/USD', 'US30', 'NAS100'
];

const PAIR_PRICES: Record<string, number> = {
  'EUR/USD': 1.0842, 'GBP/USD': 1.2715, 'USD/JPY': 149.85,
  'AUD/USD': 0.6534, 'USD/CAD': 1.3672, 'EUR/GBP': 0.8527,
  'NZD/USD': 0.6098, 'USD/CHF': 0.8834, 'EUR/JPY': 162.43,
  'GBP/JPY': 190.52, 'XAU/USD': 2648.30, 'BTC/USD': 104250.00,
  'ETH/USD': 3842.50, 'US30': 44285.00, 'NAS100': 21520.00
};

const PAIR_PIPS: Record<string, number> = {
  'EUR/USD': 0.0001, 'GBP/USD': 0.0001, 'USD/JPY': 0.01,
  'AUD/USD': 0.0001, 'USD/CAD': 0.0001, 'EUR/GBP': 0.0001,
  'NZD/USD': 0.0001, 'USD/CHF': 0.0001, 'EUR/JPY': 0.01,
  'GBP/JPY': 0.01, 'XAU/USD': 0.10, 'BTC/USD': 1.00,
  'ETH/USD': 0.10, 'US30': 1.00, 'NAS100': 0.25
};

const MODE_CONFIG: Record<TradingMode, { timeframes: string[]; tpMultipliers: number[]; slMultiplier: number; pipRange: number[] }> = {
  scalping: {
    timeframes: ['M1', 'M5', 'M15'],
    tpMultipliers: [1, 1.8, 2.8],
    slMultiplier: 1.2,
    pipRange: [5, 20]
  },
  intraday: {
    timeframes: ['M15', 'M30', 'H1'],
    tpMultipliers: [1, 2, 3.5],
    slMultiplier: 1.5,
    pipRange: [15, 60]
  },
  swing: {
    timeframes: ['H4', 'D1', 'W1'],
    tpMultipliers: [1, 2.5, 4.5],
    slMultiplier: 1.8,
    pipRange: [40, 200]
  }
};

function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max + 1));
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function roundPrice(price: number, pair: string): number {
  if (pair.includes('JPY') || pair === 'US30') return Math.round(price * 100) / 100;
  if (pair === 'BTC/USD') return Math.round(price * 100) / 100;
  if (pair === 'XAU/USD') return Math.round(price * 100) / 100;
  if (pair === 'NAS100') return Math.round(price * 100) / 100;
  return Math.round(price * 100000) / 100000;
}

let signalCounter = 0;

export function generateSignal(mode: TradingMode): Signal {
  const pair = pick(FOREX_PAIRS);
  const basePrice = PAIR_PRICES[pair] * (1 + rand(-0.002, 0.002));
  const pip = PAIR_PIPS[pair];
  const config = MODE_CONFIG[mode];
  const direction: Direction = Math.random() > 0.5 ? 'LONG' : 'SHORT';
  const pipDist = randInt(config.pipRange[0], config.pipRange[1]);

  const entryPrice = roundPrice(basePrice, pair);
  const sign = direction === 'LONG' ? 1 : -1;

  const tp1 = roundPrice(entryPrice + sign * pipDist * pip * config.tpMultipliers[0], pair);
  const tp2 = roundPrice(entryPrice + sign * pipDist * pip * config.tpMultipliers[1], pair);
  const tp3 = roundPrice(entryPrice + sign * pipDist * pip * config.tpMultipliers[2], pair);
  const sl = roundPrice(entryPrice - sign * pipDist * pip * config.slMultiplier, pair);

  const rsi = rand(15, 85);
  const macdVal = rand(-0.005, 0.005);

  const analyticalScore = rand(55, 98);
  const fundamentalScore = rand(50, 95);
  const strategyScore = (analyticalScore * 0.5 + fundamentalScore * 0.3 + rand(60, 95) * 0.2);
  const confidence = Math.min(98, Math.max(45, Math.round(strategyScore + rand(-5, 5))));

  signalCounter++;

  return {
    id: `SIG-${String(signalCounter).padStart(4, '0')}`,
    pair,
    direction,
    entryPrice,
    tp1, tp2, tp3,
    sl,
    confidence,
    timeframe: pick(config.timeframes),
    mode,
    timestamp: new Date(),
    rsi: Math.round(rsi * 10) / 10,
    macd: {
      value: Math.round(macdVal * 10000) / 10000,
      signal: Math.round((macdVal - rand(0.001, 0.003) * (direction === 'LONG' ? -1 : 1)) * 10000) / 10000,
      histogram: Math.round(rand(-0.003, 0.003) * 10000) / 10000
    },
    ema: {
      ema20: roundPrice(entryPrice * (1 + rand(-0.003, 0.003)), pair),
      ema50: roundPrice(entryPrice * (1 + rand(-0.006, 0.006)), pair),
      ema200: roundPrice(entryPrice * (1 + rand(-0.015, 0.015)), pair)
    },
    bollingerPosition: pick(['upper', 'middle', 'lower']),
    volumeProfile: pick(['high', 'medium', 'low']),
    newsImpact: pick(['positive', 'negative', 'neutral']),
    agentScores: {
      analytical: Math.round(analyticalScore),
      fundamental: Math.round(fundamentalScore),
      strategy: Math.round(strategyScore)
    }
  };
}

export function generateSignals(mode: TradingMode, count: number = 6): Signal[] {
  return Array.from({ length: count }, () => generateSignal(mode))
    .sort((a, b) => b.confidence - a.confidence);
}

const NEWS_TEMPLATES: { title: string; pairs: string[]; impact: 'high' | 'medium' | 'low'; sentiment: 'bullish' | 'bearish' | 'neutral' }[] = [
  { title: "Fed maintient les taux : Pause hawkish attendue", pairs: ['EUR/USD', 'GBP/USD', 'USD/JPY'], impact: 'high', sentiment: 'bearish' },
  { title: "NFP supérieur aux attentes : +256K emplois", pairs: ['EUR/USD', 'USD/JPY', 'XAU/USD'], impact: 'high', sentiment: 'bullish' },
  { title: "BCE : Discours de Lagarde sur l'inflation", pairs: ['EUR/USD', 'EUR/GBP', 'EUR/JPY'], impact: 'high', sentiment: 'neutral' },
  { title: "PIB UK en hausse de 0.3% au T4", pairs: ['GBP/USD', 'GBP/JPY', 'EUR/GBP'], impact: 'medium', sentiment: 'bullish' },
  { title: "CPI US en baisse : Inflation ralentit à 2.9%", pairs: ['EUR/USD', 'XAU/USD', 'BTC/USD'], impact: 'high', sentiment: 'bullish' },
  { title: "BoJ : Pas de changement de politique monétaire", pairs: ['USD/JPY', 'EUR/JPY', 'GBP/JPY'], impact: 'medium', sentiment: 'neutral' },
  { title: "Tensions géopolitiques : Hausse de l'or", pairs: ['XAU/USD', 'USD/CHF', 'USD/JPY'], impact: 'high', sentiment: 'bullish' },
  { title: "Bitcoin franchit la résistance des $104K", pairs: ['BTC/USD', 'ETH/USD'], impact: 'medium', sentiment: 'bullish' },
  { title: "PMI Manufacturier EU en contraction", pairs: ['EUR/USD', 'EUR/GBP', 'EUR/JPY'], impact: 'medium', sentiment: 'bearish' },
  { title: "RBA maintient les taux à 4.35%", pairs: ['AUD/USD', 'NZD/USD'], impact: 'medium', sentiment: 'neutral' },
  { title: "Pétrole en hausse : Impact sur CAD", pairs: ['USD/CAD', 'AUD/USD'], impact: 'low', sentiment: 'bullish' },
  { title: "Wall Street : Record historique pour le Nasdaq", pairs: ['NAS100', 'US30', 'USD/JPY'], impact: 'medium', sentiment: 'bullish' },
  { title: "Données emploi ADP décevantes", pairs: ['EUR/USD', 'XAU/USD', 'GBP/USD'], impact: 'medium', sentiment: 'bearish' },
  { title: "Ethereum ETF : Volumes records", pairs: ['ETH/USD', 'BTC/USD'], impact: 'low', sentiment: 'bullish' },
  { title: "Balance commerciale chinoise en excédent", pairs: ['AUD/USD', 'NZD/USD', 'USD/JPY'], impact: 'low', sentiment: 'neutral' },
];

const NEWS_SOURCES = ['Reuters', 'Bloomberg', 'CNBC', 'FXStreet', 'ForexLive', 'Investing.com', 'MarketWatch'];

export function generateNews(count: number = 8): NewsItem[] {
  const shuffled = [...NEWS_TEMPLATES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);
  
  return selected.map((n, i) => ({
    id: `NEWS-${i}`,
    title: n.title,
    impact: n.impact,
    sentiment: n.sentiment,
    pair: pick(n.pairs),
    time: `il y a ${randInt(1, 59)} min`,
    source: pick(NEWS_SOURCES)
  }));
}

export function generateAgents(): AgentInfo[] {
  return [
    {
      name: 'Agent Analytique',
      type: 'analytical',
      status: pick(['analyzing', 'ready']),
      lastUpdate: `il y a ${randInt(1, 30)}s`,
      signalsProcessed: randInt(1200, 5800),
      accuracy: rand(82, 96),
      description: 'RSI, MACD, Bollinger, EMA 20/50/200, Volume Profile'
    },
    {
      name: 'Agent Fondamental',
      type: 'fundamental',
      status: pick(['analyzing', 'ready']),
      lastUpdate: `il y a ${randInt(1, 60)}s`,
      signalsProcessed: randInt(800, 3200),
      accuracy: rand(75, 92),
      description: 'News économiques, Calendrier, Sentiment de marché'
    },
    {
      name: 'Agent Stratégie',
      type: 'strategy',
      status: pick(['analyzing', 'ready']),
      lastUpdate: `il y a ${randInt(1, 15)}s`,
      signalsProcessed: randInt(2000, 8000),
      accuracy: rand(85, 97),
      description: 'Fusion multi-agents, Filtrage mode, Score de confiance'
    }
  ];
}

export function generateChartData(pair: string): ChartDataPoint[] {
  const basePrice = PAIR_PRICES[pair] || 1.0;
  const points: ChartDataPoint[] = [];
  let price = basePrice;
  
  for (let i = 0; i < 50; i++) {
    price += (Math.random() - 0.49) * basePrice * 0.002;
    const ema20 = price * (1 + (Math.random() - 0.5) * 0.001);
    const ema50 = price * (1 + (Math.random() - 0.5) * 0.003);
    const volatility = basePrice * 0.004;
    
    points.push({
      time: `${String(i).padStart(2, '0')}`,
      price: Math.round(price * 10000) / 10000,
      ema20: Math.round(ema20 * 10000) / 10000,
      ema50: Math.round(ema50 * 10000) / 10000,
      upper: Math.round((price + volatility) * 10000) / 10000,
      lower: Math.round((price - volatility) * 10000) / 10000,
    });
  }
  return points;
}

export function getMarketStats() {
  return {
    totalSignals: randInt(120, 450),
    winRate: rand(72, 89),
    avgRR: rand(1.8, 3.2),
    activeAgents: 3,
    pairsMonitored: FOREX_PAIRS.length,
    avgConfidence: rand(70, 88)
  };
}
