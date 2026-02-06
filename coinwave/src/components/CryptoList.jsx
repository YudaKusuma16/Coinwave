import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { PriceChart } from './PriceChart';
import { formatCurrency, formatPercentage } from '../utils/format';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3 } from 'lucide-react';

export const CryptoList = ({ cryptoData, fiatRate, currencyCode = 'IDR', onCoinSelect, selectedCoinId }) => {
    const topCoins = cryptoData?.slice(0, 10) || [];
    const [showChart, setShowChart] = useState(false);

    return (
        <GlassCard className="col-span-12 md:col-span-4 row-span-5 overflow-hidden flex flex-col">
            <h2 className="text-xl font-semibold mb-4 flex justify-between items-center">
                <span>Top Assets</span>
                <button
                    onClick={() => setShowChart(!showChart)}
                    className="text-xs text-slate-400 bg-white/10 px-3 py-1 rounded-full hover:bg-white/20 transition-all flex items-center gap-1.5 group cursor-pointer"
                >
                    {showChart ? (
                        <>
                            <TrendingUp size={12} className="group-hover:scale-110 transition-transform" />
                            <span>Price</span>
                        </>
                    ) : (
                        <>
                            <BarChart3 size={12} className="group-hover:scale-110 transition-transform" />
                            <span>Chart</span>
                        </>
                    )}
                </button>
            </h2>

            <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2">
                {topCoins.map((coin, index) => {
                    const priceIDR = coin.current_price * fiatRate;
                    const isPositive = coin.price_change_percentage_24h >= 0;

                    return (
                        <motion.div
                            key={coin.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => onCoinSelect(coin)}
                            className={`flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group cursor-pointer border ${selectedCoinId === coin.id
                                ? 'border-cyan-500/50 bg-cyan-500/10'
                                : 'border-transparent hover:border-white/5'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
                                <div>
                                    <div className="font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">
                                        {coin.symbol.toUpperCase()}
                                    </div>
                                    <div className="text-xs text-slate-400">{coin.name}</div>
                                </div>
                            </div>

                            {showChart ? (
                                <div className="w-24 h-12">
                                    <PriceChart
                                        data={coin.sparkline_in_7d?.price}
                                        isPositive={isPositive}
                                    />
                                </div>
                            ) : (
                                <div className="text-right">
                                    <div className="font-semibold text-sm">{formatCurrency(priceIDR, currencyCode)}</div>
                                    <div className={`text-xs font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                        {formatPercentage(coin.price_change_percentage_24h)}
                                    </div>
                                    {/* Simple Visualization of trend */}
                                    <div className={`h-0.5 w-12 ml-auto mt-1 rounded-full ${isPositive ? 'bg-gradient-to-r from-transparent to-green-500' : 'bg-gradient-to-r from-transparent to-red-500'}`}></div>
                                </div>
                            )}
                        </motion.div>
                    );
                })}

                {topCoins.length === 0 && (
                    <div className="text-center text-slate-400 py-8">No data available</div>
                )}
            </div>
        </GlassCard>
    );
};
