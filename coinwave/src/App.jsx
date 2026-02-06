import React, { useState, useEffect } from 'react';
import { useFiatRates, useCryptoPrices } from './hooks/useCurrencyData';
import { BentoGrid } from './components/BentoGrid';
import { HeroStat } from './components/HeroStat';
import { CryptoList } from './components/CryptoList';
import { FiatGrid } from './components/FiatGrid';
import { Converter } from './components/Converter';
import 'flag-icons/css/flag-icons.min.css';

function App() {
  const { data: fiatData, isLoading: fiatLoading, error: fiatError } = useFiatRates();
  const { data: cryptoData, isLoading: cryptoLoading, error: cryptoError } = useCryptoPrices();
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState('IDR');

  // Set Bitcoin as default when data loads
  useEffect(() => {
    if (cryptoData && !selectedCoin) {
      const bitcoin = cryptoData.find(c => c.id === 'bitcoin') || cryptoData[0];
      setSelectedCoin(bitcoin);
    }
  }, [cryptoData, selectedCoin]);

  if (fiatLoading || cryptoLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="animate-pulse">Loading Coinwave...</p>
        </div>
      </div>
    );
  }

  if (fiatError || cryptoError) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-400">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Oops! Something went wrong</h2>
          <p>Failed to load market data. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Calculate selected currency rate (all rates are relative to USD)
  const currencyRate = fiatData?.rates?.[selectedCurrency] || 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-white">
              Coinwave
            </h1>
            <p className="text-slate-400 mt-2 text-sm md:text-base">
              Real-time Crypto & Fiat Exchange Tracker
            </p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm text-slate-400 mb-1 text-left">Powered By</p>
            <div className="flex gap-3 text-xs">
              <span className="px-2 py-1 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 rounded border border-emerald-500/20 text-emerald-300">
                CoinGecko
              </span>
              <span className="px-2 py-1 bg-gradient-to-r from-blue-500/10 to-blue-500/5 rounded border border-blue-500/20 text-blue-300">
                OpenExchangeRates
              </span>
            </div>
          </div>
        </header>

        <BentoGrid>
          {/* Header / Hero Stat - Dynamic Coin Display */}
          <HeroStat
            coin={selectedCoin}
            fiatRate={currencyRate}
            currencyCode={selectedCurrency}
          />

          {/* Crypto List - Vertical List Sidebar */}
          <CryptoList
            cryptoData={cryptoData}
            fiatRate={currencyRate}
            currencyCode={selectedCurrency}
            onCoinSelect={setSelectedCoin}
            selectedCoinId={selectedCoin?.id}
          />

          {/* Fiat Grid - Cross Rates */}
          <FiatGrid
            fiatData={fiatData}
            selectedCurrency={selectedCurrency}
            onCurrencySelect={setSelectedCurrency}
          />

          {/* Converter Tool */}
          <Converter
            cryptoData={cryptoData}
            fiatRate={currencyRate}
            currencyCode={selectedCurrency}
          />

        </BentoGrid>
      </div>
    </div>
  );
}

export default App;
