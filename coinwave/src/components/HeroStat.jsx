import React, { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { PriceChart } from './PriceChart';
import { formatCurrency, formatPercentage } from '../utils/format';
import { TrendingUp, TrendingDown, Clock, Copy, Check } from 'lucide-react';

export const HeroStat = ({ coin, fiatRate, currencyCode = 'IDR' }) => {
    const [time, setTime] = useState(new Date());
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!coin || !fiatRate) {
        return (
            <GlassCard className="col-span-12 md:col-span-8 row-span-2 flex items-center justify-center">
                <div className="animate-pulse text-slate-400">Loading Market Data...</div>
            </GlassCard>
        );
    }

    const priceKW = coin.current_price * fiatRate;
    const isPositive = coin.price_change_percentage_24h >= 0;

    const handleCopy = () => {
        navigator.clipboard.writeText(priceKW.toString());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <GlassCard className="col-span-12 md:col-span-8 row-span-3 flex flex-col overflow-hidden relative group">

            {/* Background Gradient Effect - Subtle overlay */}
            <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${isPositive ? 'from-green-500/10' : 'from-red-500/10'} to-transparent blur-3xl rounded-full pointer-events-none`}></div>

            <div className="flex justify-between items-start z-10">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-white/10 px-2 py-1 rounded text-xs font-medium text-slate-300 flex items-center gap-1">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            Live Market
                        </span>
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock size={12} />
                            <span>{time.toLocaleTimeString('id-ID')}</span>
                        </div>
                    </div>

                    <div
                        className="flex items-center gap-3 mt-4 cursor-pointer group/price"
                        onClick={handleCopy}
                        title="Click to copy price"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight group-hover/price:text-cyan-100 transition-colors">
                            {formatCurrency(priceKW, currencyCode)}
                        </h2>
                        {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} className="text-slate-500 opacity-0 group-hover/price:opacity-100 transition-opacity" />}
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-2">
                            <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                            <span className="text-lg font-medium text-slate-200">{coin.name}</span>
                        </div>
                        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-sm font-semibold ${isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                            {formatPercentage(coin.price_change_percentage_24h)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="z-10 mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatItem label="Market Cap" value={`$${(coin.market_cap / 1e9).toFixed(2)}B`} />
                <StatItem label="Volume (24h)" value={`$${(coin.total_volume / 1e9).toFixed(2)}B`} />
                <StatItem label="High (24h)" value={`$${coin.high_24h?.toLocaleString()}`} />
                <StatItem label="Low (24h)" value={`$${coin.low_24h?.toLocaleString()}`} />
            </div>

            {/* Dedicated Chart Section */}
            <div className="z-10 mt-6 flex-1 min-h-[120px]">
                <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                    <span>7-Day Trend</span>
                    <div className={`h-1 w-12 rounded-full ${isPositive ? 'bg-gradient-to-r from-green-500/50 to-green-500' : 'bg-gradient-to-r from-red-500/50 to-red-500'}`}></div>
                </div>
                <div className="relative h-full bg-slate-900/30 rounded-lg p-3 border border-white/5">
                    <PriceChart
                        data={coin.sparkline_in_7d?.price}
                        isPositive={isPositive}
                    />
                    <div className="absolute bottom-1 left-3 right-3 flex justify-between items-center pointer-events-none">
                        <span className="text-[10px] text-slate-400/80">7d ago</span>
                        <span className="text-[10px] text-slate-400/80">Today</span>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
};

const StatItem = ({ label, value }) => (
    <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors backdrop-blur-sm">
        <div className="text-xs text-slate-400 mb-1">{label}</div>
        <div className="font-semibold text-slate-200">{value}</div>
    </div>
);
