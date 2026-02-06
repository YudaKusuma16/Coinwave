import React, { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { formatCurrency, CURRENCIES } from '../utils/format';
import { Calculator, ArrowRight } from 'lucide-react';

export const Converter = ({ cryptoData, fiatRate, currencyCode = 'IDR' }) => {
    const [selectedCoinId, setSelectedCoinId] = useState('');
    const [amount, setAmount] = useState('1');
    const [result, setResult] = useState(0);

    // Set default coin when data loads
    useEffect(() => {
        if (cryptoData && cryptoData.length > 0 && !selectedCoinId) {
            setSelectedCoinId(cryptoData[0].id);
        }
    }, [cryptoData, selectedCoinId]);

    // Calculate whenever inputs change
    useEffect(() => {
        if (!cryptoData || !fiatRate || !selectedCoinId) return;

        const coin = cryptoData.find(c => c.id === selectedCoinId);
        if (coin) {
            const val = parseFloat(amount) || 0;
            setResult(val * coin.current_price * fiatRate);
        }
    }, [amount, selectedCoinId, cryptoData, fiatRate]);

    return (
        <GlassCard className="col-span-12 md:col-span-4 row-span-1 flex flex-col">
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-10">
                <Calculator size={20} className="text-purple-400" />
                <span>Convert</span>
            </h2>

            <div className="flex-1 flex flex-col justify-center gap-4">
                {/* Input Group */}
                <div className="space-y-2">
                    <label className="text-xs text-slate-400 ml-1">From Crypto</label>
                    <div className="flex bg-slate-800/50 rounded-lg border border-white/10 overflow-hidden focus-within:border-cyan-500/50 transition-colors">
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="bg-transparent p-3 outline-none flex-1 text-white placeholder-slate-500"
                            placeholder="0.00"
                        />
                        <select
                            value={selectedCoinId}
                            onChange={(e) => setSelectedCoinId(e.target.value)}
                            className="bg-slate-700/50 text-white p-3 outline-none border-l border-white/5 cursor-pointer hover:bg-slate-700 transition-colors"
                        >
                            {cryptoData?.map(coin => (
                                <option key={coin.id} value={coin.id} className="bg-slate-800 text-white">
                                    {coin.symbol.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-center -my-2 opacity-50">
                    <ArrowRight size={20} className="rotate-90 md:rotate-90" />
                </div>

                {/* Output */}
                <div className="space-y-2">
                    <label className="text-xs text-slate-400 ml-1">To {CURRENCIES[currencyCode]?.name || currencyCode} (Estimate)</label>
                    <div className="p-4 bg-gradient-to-r from-slate-800 to-slate-800/50 rounded-lg border border-white/5 text-center">
                        <div className="font-bold text-xl text-cyan-300 tracking-wide">
                            {formatCurrency(result, currencyCode)}
                        </div>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
};
