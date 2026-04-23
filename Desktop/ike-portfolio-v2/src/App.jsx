import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, ScatterChart, Scatter, ZAxis } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Briefcase, Bell, RefreshCw, DollarSign, PieChart as PieIcon, Activity, Clock, AlertCircle, Wifi, WifiOff, ShoppingCart } from 'lucide-react';

// ===== POPRAWIONE DANE Z WYCIĄGU XTB =====
const portfolioData = {
  positions: [
    { 
      symbol: 'XTB', 
      name: 'XTB S.A.', 
      shares: 48, 
      avgPrice: 72.68, 
      totalCost: 3488.42,
      yahooSymbol: 'XTB.WA',
      stooqSymbol: 'xtb',
      purchases: [
        { date: '2025-04-03', shares: 1, price: 69.26 },
        { date: '2025-06-27', shares: 1, price: 80.38 },
        { date: '2025-07-07', shares: 11, price: 72.98 },
        { date: '2025-07-07', shares: 1, price: 70.50 },
        { date: '2025-07-31', shares: 8, price: 75.54 },
        { date: '2025-08-01', shares: 2, price: 70.92 },
        { date: '2025-09-24', shares: 7, price: 72.28 },
        { date: '2025-09-25', shares: 2, price: 71.94 },
        { date: '2025-10-07', shares: 1, price: 69.52 },
        { date: '2025-12-08', shares: 4, price: 69.12 },
        { date: '2026-01-08', shares: 5, price: 72.18 },
        { date: '2026-01-08', shares: 4, price: 72.50 },
        { date: '2026-01-12', shares: 1, price: 72.60 }
      ]
    },
    { 
      symbol: 'BFT', 
      name: 'Benefit Systems', 
      shares: 1, 
      avgPrice: 3210.06, 
      totalCost: 3210.06,
      yahooSymbol: 'BFT.WA',
      stooqSymbol: 'bft',
      purchases: [
        { date: '2025-06-27', shares: 0.1632, price: 3130 },
        { date: '2025-07-17', shares: 0.0077, price: 3100 },
        { date: '2025-08-27', shares: 0.3005, price: 3205 },
        { date: '2025-08-29', shares: 0.2308, price: 3265 },
        { date: '2025-09-02', shares: 0.2187, price: 3210 },
        { date: '2025-09-02', shares: 0.0791, price: 3245 }
      ]
    },
    { 
      symbol: 'MBR', 
      name: 'Mo-BRUK S.A.', 
      shares: 7.0153, 
      avgPrice: 288.29, 
      totalCost: 2022.47,
      yahooSymbol: 'MBR.WA',
      stooqSymbol: 'mbr',
      purchases: [
        { date: '2025-04-14', shares: 1, price: 305.50 },
        { date: '2025-04-17', shares: 0.0939, price: 302 },
        { date: '2025-04-30', shares: 1, price: 290 },
        { date: '2025-04-30', shares: 1, price: 289.50 },
        { date: '2025-06-16', shares: 0.7771, price: 269.50 },
        { date: '2025-07-31', shares: 1, price: 284 },
        { date: '2025-07-31', shares: 0.23, price: 287.50 },
        { date: '2025-08-07', shares: 0.8143, price: 284 },
        { date: '2025-08-18', shares: 0.1, price: 288 },
        { date: '2025-08-29', shares: 1, price: 289.50 }
      ]
    },
    { 
      symbol: 'PEO', 
      name: 'Bank Pekao S.A.', 
      shares: 1, 
      avgPrice: 168.20, 
      totalCost: 168.20,
      yahooSymbol: 'PEO.WA',
      stooqSymbol: 'peo',
      purchases: [
        { date: '2025-04-14', shares: 1, price: 168.20 }
      ]
    },
    { 
      symbol: 'GPW', 
      name: 'GPW S.A.', 
      shares: 18, 
      avgPrice: 65.01, 
      totalCost: 1170.10,
      yahooSymbol: 'GPW.WA',
      stooqSymbol: 'gpw',
      purchases: [
        { date: '2025-12-23', shares: 8, price: 64.45 },
        { date: '2025-12-23', shares: 3, price: 64.45 },
        { date: '2025-12-23', shares: 3, price: 64.45 },
        { date: '2026-01-14', shares: 4, price: 66.95 }
      ]
    },
    { 
      symbol: 'KRU', 
      name: 'KRUK S.A.', 
      shares: 5, 
      avgPrice: 455.20, 
      totalCost: 2276.01,
      yahooSymbol: 'KRU.WA',
      stooqSymbol: 'kru',
      purchases: [
        { date: '2025-04-23', shares: 0.2303, price: 387.30 },
        { date: '2025-04-30', shares: 0.8, price: 403.50 },
        { date: '2025-10-07', shares: 0.0941, price: 440.60 },
        { date: '2025-10-30', shares: 0.7344, price: 472.40 },
        { date: '2025-11-03', shares: 0.909, price: 459 },
        { date: '2025-12-11', shares: 2, price: 474.20 },
        { date: '2025-12-11', shares: 0.2322, price: 473.70 }
      ]
    },
    { 
      symbol: 'SNT', 
      name: 'Synektik S.A.', 
      shares: 10, 
      avgPrice: 258.10, 
      totalCost: 2581.00,
      yahooSymbol: 'SNT.WA',
      stooqSymbol: 'snt',
      purchases: [
        { date: '2025-04-23', shares: 2, price: 205.40 },
        { date: '2025-07-01', shares: 1, price: 192 },
        { date: '2025-12-08', shares: 2, price: 274 },
        { date: '2025-12-23', shares: 2, price: 276.20 },
        { date: '2026-01-05', shares: 1, price: 285 },
        { date: '2026-01-14', shares: 2, price: 296.40 }
      ]
    }
  ],
  totalDeposits: 14916.26, // suma totalCost
  totalDividends: 135.24,
  closedPL: -413.54,
  cashBalance: 25.58
};

// Corporate events
const corporateEvents = [
  { symbol: 'XTB', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-02-20', description: 'Publikacja raportu za IV kwartał 2025' },
  { symbol: 'XTB', type: 'dividend', title: 'Dywidenda 2025', date: '2026-05-15', description: 'Planowana wypłata dywidendy' },
  { symbol: 'BFT', type: 'meeting', title: 'WZA', date: '2026-04-28', description: 'Walne Zgromadzenie Akcjonariuszy' },
  { symbol: 'BFT', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-03-14', description: 'Publikacja raportu rocznego' },
  { symbol: 'MBR', type: 'dividend', title: 'Dywidenda końcowa', date: '2026-06-10', description: 'Druga część dywidendy za 2025' },
  { symbol: 'MBR', type: 'meeting', title: 'WZA', date: '2026-05-20', description: 'Walne Zgromadzenie Akcjonariuszy' },
  { symbol: 'PEO', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-02-28', description: 'Raport kwartalny Banku Pekao' },
  { symbol: 'PEO', type: 'dividend', title: 'Dywidenda 2025', date: '2026-05-22', description: 'Wypłata dywidendy' },
  { symbol: 'GPW', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-02-25', description: 'Raport finansowy GPW' },
  { symbol: 'KRU', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-03-20', description: 'Publikacja wyników KRUK' },
  { symbol: 'KRU', type: 'meeting', title: 'WZA', date: '2026-05-08', description: 'Walne Zgromadzenie Akcjonariuszy' },
  { symbol: 'SNT', type: 'earnings', title: 'Wyniki Q4 2025', date: '2026-03-28', description: 'Raport finansowy Synektik' }
];

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'];

// Fallback prices (aktualne przybliżone)
const fallbackPrices = {
  'XTB': { price: 73.96, change: 1.10, changePercent: 1.51 },
  'BFT': { price: 3720, change: 45, changePercent: 1.22 },
  'MBR': { price: 368, change: 5.5, changePercent: 1.52 },
  'PEO': { price: 208.20, change: 2.80, changePercent: 1.36 },
  'GPW': { price: 68.10, change: 0.65, changePercent: 0.96 },
  'KRU': { price: 479.70, change: 4.20, changePercent: 0.88 },
  'SNT': { price: 294.20, change: -1.80, changePercent: -0.61 }
};

// Fetch price from Stooq via proxy
const fetchStooqPrice = async (symbol) => {
  try {
    const response = await fetch(`/stooq/q/l/?s=${symbol}&f=sd2t2ohlcv&e=csv`);
    if (!response.ok) throw new Error('Network error');
    
    const text = await response.text();
    const lines = text.trim().split('\n');
    if (lines.length < 2) throw new Error('No data');
    
    const values = lines[1].split(',');
    const close = parseFloat(values[6]);
    const open = parseFloat(values[3]);
    
    if (isNaN(close) || close === 0) throw new Error('Invalid price');
    
    return {
      price: close,
      open,
      high: parseFloat(values[4]),
      low: parseFloat(values[5]),
      change: close - open,
      changePercent: open > 0 ? ((close - open) / open) * 100 : 0,
      volume: parseInt(values[7]) || 0,
      source: 'stooq'
    };
  } catch (error) {
    return null;
  }
};

// Fetch from Yahoo Finance via proxy
const fetchYahooPrice = async (symbol) => {
  try {
    const response = await fetch(`/yahoo/v8/finance/chart/${symbol}?interval=1d&range=1d`);
    if (!response.ok) throw new Error('Network error');
    
    const data = await response.json();
    const quote = data.chart.result[0].meta;
    const close = quote.regularMarketPrice;
    const prevClose = quote.previousClose || quote.chartPreviousClose;
    
    return {
      price: close,
      open: prevClose,
      change: close - prevClose,
      changePercent: ((close - prevClose) / prevClose) * 100,
      source: 'yahoo'
    };
  } catch (error) {
    return null;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [marketPrices, setMarketPrices] = useState({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [isOnline, setIsOnline] = useState(false);
  const [priceError, setPriceError] = useState(null);
  const [dataSource, setDataSource] = useState('');

  const fetchAllPrices = useCallback(async () => {
    setIsRefreshing(true);
    setPriceError(null);

    const newPrices = {};

    // Fetch all symbols from Stooq in parallel
    const stooqResults = await Promise.all(
      portfolioData.positions.map(pos =>
        fetchStooqPrice(pos.stooqSymbol).then(data => ({ symbol: pos.symbol, yahooSymbol: pos.yahooSymbol, data }))
      )
    );

    const missing = [];
    for (const { symbol, yahooSymbol, data } of stooqResults) {
      if (data) {
        newPrices[symbol] = data;
      } else {
        missing.push({ symbol, yahooSymbol });
      }
    }

    // For symbols missing from Stooq, try Yahoo in parallel
    if (missing.length > 0) {
      const yahooResults = await Promise.all(
        missing.map(({ symbol, yahooSymbol }) =>
          fetchYahooPrice(yahooSymbol).then(data => ({ symbol, data }))
        )
      );
      for (const { symbol, data } of yahooResults) {
        if (data) newPrices[symbol] = data;
      }
    }

    // Fill remaining with fallback cache
    for (const pos of portfolioData.positions) {
      if (!newPrices[pos.symbol]) {
        newPrices[pos.symbol] = { ...fallbackPrices[pos.symbol], source: 'cache' };
      }
    }

    const liveCount = Object.values(newPrices).filter(p => p.source !== 'cache').length;
    const sources = [...new Set(Object.values(newPrices).filter(p => p.source !== 'cache').map(p => p.source))];
    const sourceLabel = sources.join(' + ');

    if (liveCount === 0) {
      setPriceError('Brak połączenia z serwerem danych – używam zapisanych cen.');
      setIsOnline(false);
      setDataSource('Offline');
    } else {
      setIsOnline(true);
      setDataSource(sourceLabel);
      if (liveCount < portfolioData.positions.length) {
        setPriceError(`Pobrano ${liveCount}/${portfolioData.positions.length} cen (${sourceLabel})`);
      }
    }

    setMarketPrices(newPrices);
    setLastUpdate(new Date());
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    fetchAllPrices();
    const interval = setInterval(fetchAllPrices, 60000);
    return () => clearInterval(interval);
  }, [fetchAllPrices]);

  // Calculate metrics
  const portfolioMetrics = useMemo(() => {
    let totalValue = 0, totalCost = 0, unrealizedPL = 0;

    const positionsWithValues = portfolioData.positions.map(pos => {
      const priceData = marketPrices[pos.symbol] || fallbackPrices[pos.symbol];
      const currentPrice = priceData?.price || pos.avgPrice;
      const marketValue = pos.shares * currentPrice;
      const costBasis = pos.totalCost;
      const pl = marketValue - costBasis;
      const plPercent = (pl / costBasis) * 100;

      totalValue += marketValue;
      totalCost += costBasis;
      unrealizedPL += pl;

      return {
        ...pos,
        currentPrice,
        marketValue,
        costBasis,
        pl,
        plPercent,
        weight: 0,
        priceChange: priceData?.change || 0,
        priceChangePercent: priceData?.changePercent || 0
      };
    });

    positionsWithValues.forEach(pos => pos.weight = (pos.marketValue / totalValue) * 100);

    const totalPortfolioValue = totalValue + portfolioData.cashBalance;
    const totalReturn = unrealizedPL + portfolioData.closedPL + portfolioData.totalDividends;
    const totalReturnPercent = (totalReturn / portfolioData.totalDeposits) * 100;

    return {
      positions: positionsWithValues.sort((a, b) => b.marketValue - a.marketValue),
      totalValue, totalPortfolioValue, totalCost, unrealizedPL, totalReturn, totalReturnPercent,
      cashBalance: portfolioData.cashBalance,
      totalDeposits: portfolioData.totalDeposits,
      totalDividends: portfolioData.totalDividends,
      closedPL: portfolioData.closedPL
    };
  }, [marketPrices]);

  // Prepare purchases data for chart
  const purchasesData = useMemo(() => {
    const allPurchases = [];
    portfolioData.positions.forEach((pos, posIdx) => {
      pos.purchases.forEach(p => {
        allPurchases.push({
          date: p.date,
          symbol: pos.symbol,
          shares: p.shares,
          price: p.price,
          value: p.shares * p.price,
          color: COLORS[posIdx % COLORS.length]
        });
      });
    });
    return allPurchases.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, []);

  // Cumulative investment over time
  const cumulativeData = useMemo(() => {
    let cumulative = 0;
    const data = [];
    const byDate = {};
    
    purchasesData.forEach(p => {
      if (!byDate[p.date]) byDate[p.date] = 0;
      byDate[p.date] += p.value;
    });
    
    Object.keys(byDate).sort().forEach(date => {
      cumulative += byDate[date];
      data.push({ date, invested: Math.round(cumulative * 100) / 100, daily: Math.round(byDate[date] * 100) / 100 });
    });
    
    return data;
  }, [purchasesData]);

  const pieData = portfolioMetrics.positions.map((pos, idx) => ({
    name: pos.symbol, value: pos.marketValue, color: COLORS[idx % COLORS.length]
  }));

  const upcomingEvents = corporateEvents
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const formatCurrency = (v) => new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(v);
  const formatPercent = (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;

  const getEventIcon = (type) => {
    const icons = { earnings: Activity, dividend: DollarSign, meeting: Calendar };
    const Icon = icons[type] || Bell;
    return <Icon className="w-4 h-4" />;
  };

  const getEventColor = (type) => ({
    earnings: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    dividend: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    meeting: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
  }[type] || 'bg-amber-500/20 text-amber-400 border-amber-500/30');

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100">
      <style>{`
        .glass-card { background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%); border: 1px solid rgba(255,255,255,0.06); backdrop-filter: blur(20px); }
        .glow-green { box-shadow: 0 0 30px rgba(16, 185, 129, 0.15); }
        .glow-red { box-shadow: 0 0 30px rgba(239, 68, 68, 0.15); }
        .tab-active { background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%); border-color: rgba(16, 185, 129, 0.3); }
        .pulse-dot { animation: pulse 2s infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* Header */}
      <header className="border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">IKE Portfolio</h1>
                <p className="text-xs text-gray-500">{dataSource || 'Ładowanie...'}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                {isOnline ? <><Wifi className="w-4 h-4 text-emerald-400" /><div className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" /></> : <WifiOff className="w-4 h-4 text-amber-400" />}
                <span>{lastUpdate ? lastUpdate.toLocaleTimeString('pl-PL') : ''}</span>
              </div>
              <button onClick={fetchAllPrices} disabled={isRefreshing} className="p-2 rounded-lg glass-card hover:bg-white/5 disabled:opacity-50">
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {priceError && (
            <div className="mt-3 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />{priceError}
            </div>
          )}

          <div className="flex gap-2 mt-6">
            {[
              { id: 'overview', label: 'Przegląd', icon: <PieIcon className="w-4 h-4" /> },
              { id: 'purchases', label: 'Zakupy', icon: <ShoppingCart className="w-4 h-4" /> },
              { id: 'performance', label: 'Wyniki', icon: <TrendingUp className="w-4 h-4" /> },
              { id: 'events', label: 'Wydarzenia', icon: <Calendar className="w-4 h-4" /> }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-transparent ${activeTab === tab.id ? 'tab-active text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                {tab.icon}{tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`glass-card rounded-2xl p-6 ${portfolioMetrics.totalReturn >= 0 ? 'glow-green' : 'glow-red'}`}>
                <p className="text-sm text-gray-400 mb-1">Wartość portfela</p>
                <p className="text-3xl font-bold mono">{formatCurrency(portfolioMetrics.totalPortfolioValue)}</p>
                <div className={`flex items-center gap-1 mt-2 text-sm ${portfolioMetrics.totalReturn >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {portfolioMetrics.totalReturn >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="mono">{formatPercent(portfolioMetrics.totalReturnPercent)}</span>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <p className="text-sm text-gray-400 mb-1">Niezrealizowany P/L</p>
                <p className={`text-2xl font-bold mono ${portfolioMetrics.unrealizedPL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatCurrency(portfolioMetrics.unrealizedPL)}</p>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <p className="text-sm text-gray-400 mb-1">Dywidendy</p>
                <p className="text-2xl font-bold mono text-emerald-400">{formatCurrency(portfolioMetrics.totalDividends)}</p>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <p className="text-sm text-gray-400 mb-1">Zainwestowane</p>
                <p className="text-2xl font-bold mono">{formatCurrency(portfolioMetrics.totalDeposits)}</p>
                <p className="text-xs text-gray-500 mt-1">Gotówka: {formatCurrency(portfolioMetrics.cashBalance)}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-emerald-400" />Pozycje
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-gray-500 border-b border-white/5">
                        <th className="text-left pb-3">Spółka</th>
                        <th className="text-right pb-3">Ilość</th>
                        <th className="text-right pb-3">Śr. cena</th>
                        <th className="text-right pb-3">Cena</th>
                        <th className="text-right pb-3">Wartość</th>
                        <th className="text-right pb-3">P/L</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolioMetrics.positions.map((pos, idx) => (
                        <tr key={pos.symbol} className="border-b border-white/5 hover:bg-white/[0.02]">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${COLORS[idx]}20`, color: COLORS[idx] }}>
                                {pos.symbol.slice(0,3)}
                              </div>
                              <div>
                                <p className="font-medium text-sm">{pos.symbol}</p>
                                <p className="text-xs text-gray-500">{pos.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="text-right py-4 mono text-sm">{pos.shares % 1 === 0 ? pos.shares : pos.shares.toFixed(4)}</td>
                          <td className="text-right py-4 mono text-sm text-gray-400">{formatCurrency(pos.avgPrice)}</td>
                          <td className="text-right py-4">
                            <p className="mono text-sm">{formatCurrency(pos.currentPrice)}</p>
                            <p className={`text-xs mono ${pos.priceChangePercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatPercent(pos.priceChangePercent)}</p>
                          </td>
                          <td className="text-right py-4 mono text-sm font-medium">{formatCurrency(pos.marketValue)}</td>
                          <td className="text-right py-4">
                            <p className={`mono text-sm font-medium ${pos.pl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatCurrency(pos.pl)}</p>
                            <p className={`text-xs mono ${pos.plPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatPercent(pos.plPercent)}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><PieIcon className="w-5 h-5 text-blue-400" />Alokacja</h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
                        {pieData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="transparent" />)}
                      </Pie>
                      <Tooltip content={({ active, payload }) => active && payload?.length ? (
                        <div className="glass-card rounded-lg px-3 py-2 text-sm">
                          <p className="font-medium">{payload[0].payload.name}</p>
                          <p className="mono text-gray-400">{formatCurrency(payload[0].payload.value)}</p>
                        </div>
                      ) : null} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {pieData.map(item => (
                    <div key={item.name} className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-gray-400">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Purchases Tab */}
        {activeTab === 'purchases' && (
          <div className="space-y-6">
            {/* Cumulative Investment Chart */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Skumulowana wartość inwestycji w czasie
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cumulativeData}>
                    <defs>
                      <linearGradient id="investedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} 
                      tickFormatter={v => new Date(v).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })} />
                    <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} 
                      tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                    <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
                      <div className="glass-card rounded-lg px-4 py-3 text-sm">
                        <p className="text-gray-400 mb-2">{new Date(label).toLocaleDateString('pl-PL')}</p>
                        <p className="text-emerald-400 mono font-medium">Łącznie: {formatCurrency(payload[0].value)}</p>
                        {payload[1]?.value > 0 && <p className="text-blue-400 mono">Tego dnia: +{formatCurrency(payload[1].value)}</p>}
                      </div>
                    ) : null} />
                    <Area type="monotone" dataKey="invested" stroke="#10b981" fill="url(#investedGradient)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Daily Purchases Bar Chart */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-blue-400" />
                Zakupy wg dnia
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cumulativeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 9 }}
                      tickFormatter={v => new Date(v).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })} />
                    <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} />
                    <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
                      <div className="glass-card rounded-lg px-4 py-3 text-sm">
                        <p className="text-gray-400 mb-1">{new Date(label).toLocaleDateString('pl-PL')}</p>
                        <p className="text-blue-400 mono font-medium">{formatCurrency(payload[0].value)}</p>
                      </div>
                    ) : null} />
                    <Bar dataKey="daily" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Purchases Table */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4">Historia wszystkich zakupów</h2>
              <div className="overflow-x-auto max-h-96">
                <table className="w-full">
                  <thead className="sticky top-0 bg-[#0a0a0f]">
                    <tr className="text-xs text-gray-500 border-b border-white/5">
                      <th className="text-left pb-3 py-2">Data</th>
                      <th className="text-left pb-3">Spółka</th>
                      <th className="text-right pb-3">Ilość</th>
                      <th className="text-right pb-3">Cena</th>
                      <th className="text-right pb-3">Wartość</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchasesData.map((p, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="py-3 text-sm">{new Date(p.date).toLocaleDateString('pl-PL')}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${p.color}20`, color: p.color }}>
                              {p.symbol.slice(0,2)}
                            </div>
                            <span className="text-sm font-medium">{p.symbol}</span>
                          </div>
                        </td>
                        <td className="text-right py-3 mono text-sm">{p.shares % 1 === 0 ? p.shares : p.shares.toFixed(4)}</td>
                        <td className="text-right py-3 mono text-sm">{formatCurrency(p.price)}</td>
                        <td className="text-right py-3 mono text-sm font-medium">{formatCurrency(p.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-sm">
                <span className="text-gray-400">Łącznie transakcji: {purchasesData.length}</span>
                <span className="mono font-medium">Suma: {formatCurrency(portfolioMetrics.totalDeposits)}</span>
              </div>
            </div>

            {/* Purchases by Stock */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {portfolioData.positions.map((pos, idx) => (
                <div key={pos.symbol} className="glass-card rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${COLORS[idx]}20`, color: COLORS[idx] }}>
                      {pos.symbol.slice(0,3)}
                    </div>
                    <div>
                      <p className="font-medium">{pos.symbol}</p>
                      <p className="text-xs text-gray-500">{pos.purchases.length} transakcji</p>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs max-h-32 overflow-y-auto">
                    {pos.purchases.map((p, pIdx) => (
                      <div key={pIdx} className="flex justify-between text-gray-400">
                        <span>{new Date(p.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })}</span>
                        <span className="mono">{p.shares % 1 === 0 ? p.shares : p.shares.toFixed(2)} × {p.price.toFixed(0)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between text-xs">
                    <span className="text-gray-500">Łącznie</span>
                    <span className="mono font-medium">{formatCurrency(pos.totalCost)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance */}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {portfolioMetrics.positions.map((pos, idx) => (
                <div key={pos.symbol} className="glass-card rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${COLORS[idx]}20`, color: COLORS[idx] }}>
                        {pos.symbol.slice(0,2)}
                      </div>
                      <span className="font-medium">{pos.symbol}</span>
                    </div>
                    <span className={`mono text-lg font-bold ${pos.plPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {formatPercent(pos.plPercent)}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-gray-500">Zainwestowane</span><span className="mono">{formatCurrency(pos.costBasis)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Wartość</span><span className="mono">{formatCurrency(pos.marketValue)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Zysk/Strata</span><span className={`mono ${pos.pl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatCurrency(pos.pl)}</span></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4">Podsumowanie wyników</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-400">Najlepsza pozycja</p>
                  <p className="text-xl font-bold">
                    {portfolioMetrics.positions.reduce((best, pos) => pos.plPercent > best.plPercent ? pos : best).symbol}
                    <span className="text-emerald-400 ml-2">
                      {formatPercent(portfolioMetrics.positions.reduce((best, pos) => pos.plPercent > best.plPercent ? pos : best).plPercent)}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Najgorsza pozycja</p>
                  <p className="text-xl font-bold">
                    {portfolioMetrics.positions.reduce((worst, pos) => pos.plPercent < worst.plPercent ? pos : worst).symbol}
                    <span className="text-red-400 ml-2">
                      {formatPercent(portfolioMetrics.positions.reduce((worst, pos) => pos.plPercent < worst.plPercent ? pos : worst).plPercent)}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Zamknięte P/L</p>
                  <p className={`text-xl font-bold mono ${portfolioData.closedPL >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatCurrency(portfolioData.closedPL)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Dywidendy</p>
                  <p className="text-xl font-bold mono text-emerald-400">{formatCurrency(portfolioData.totalDividends)}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Events */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2"><Calendar className="w-5 h-5 text-purple-400" />Nadchodzące wydarzenia</h2>
              <div className="space-y-3">
                {upcomingEvents.map((event, idx) => {
                  const daysUntil = Math.ceil((new Date(event.date) - new Date()) / 86400000);
                  const pos = portfolioMetrics.positions.find(p => p.symbol === event.symbol);
                  
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${getEventColor(event.type)}`}>{getEventIcon(event.type)}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{event.title}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400">{event.symbol}</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{event.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(event.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })}</div>
                          {pos && <span>Wartość: {formatCurrency(pos.marketValue)}</span>}
                        </div>
                      </div>
                      <div className={`text-sm font-medium ${daysUntil <= 14 ? 'text-amber-400' : 'text-gray-400'}`}>
                        {daysUntil <= 0 ? 'Dziś' : daysUntil === 1 ? 'Jutro' : `Za ${daysUntil} dni`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between text-xs text-gray-500">
          <span>IKE Portfolio v2 • Dane: {dataSource || 'Offline'}</span>
          <span>{lastUpdate ? `Aktualizacja: ${lastUpdate.toLocaleString('pl-PL')}` : ''}</span>
        </div>
      </footer>
    </div>
  );
}
