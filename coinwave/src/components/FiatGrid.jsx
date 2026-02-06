import React from 'react';
import { GlassCard } from './GlassCard';
import { CURRENCIES } from '../utils/format';
import { ArrowRightLeft } from 'lucide-react';

export const FiatGrid = ({ fiatData, selectedCurrency, onCurrencySelect }) => {
    // List of currencies to display (IDR at top)
    const currencyList = ['IDR', 'USD', 'EUR', 'JPY', 'GBP'];

    // Build rates object - all rates relative to USD
    const rates = currencyList.map(code => {
        const rate = fiatData?.rates?.[code] || 1;
        const config = CURRENCIES[code];
        return {
            code,
            name: config.name,
            symbol: config.symbol,
            flagClass: config.flagClass,
            rate
        };
    });

    return (
        <GlassCard className="col-span-12 md:col-span-4 row-span-2 flex flex-col">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ArrowRightLeft size={20} className="text-cyan-400" />
                <span>Currency</span>
            </h2>

            <div className="grid grid-cols-1 gap-3 flex-1">
                {rates.map((currency) => (
                    <div
                        key={currency.code}
                        onClick={() => onCurrencySelect(currency.code)}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${selectedCurrency === currency.code
                            ? 'bg-cyan-500/10 border-cyan-500/50'
                            : 'bg-slate-900/50 border-white/5 hover:border-cyan-500/30'
                            } group`}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 from-slate-700 to-slate-800 flex items-center justify-center">
                                <span className={`${currency.flagClass} text-2xl`}></span>
                            </div>
                            <div>
                                <div className="font-semibold text-sm text-slate-200">{currency.code}</div>
                                <div className="text-xs text-slate-500">{currency.name}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-mono text-sm group-hover:text-cyan-300 transition-colors">
                                1 USD = {currency.rate.toFixed(currency.code === 'JPY' || currency.code === 'IDR' ? 0 : 2)} {currency.symbol}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </GlassCard>
    );
};
