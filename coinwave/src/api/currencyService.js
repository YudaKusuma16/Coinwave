import { openExchangeClient, coinGeckoClient } from './apiClient';

// Fetch Fiat Rates (OpenExchangeRates)
export const getFiatRates = async () => {
    try {
        const appId = import.meta.env.VITE_OPENEXCHANGERATES_APP_ID;
        const response = await openExchangeClient.get(`latest.json?app_id=${appId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching fiat rates:', error);
        throw error;
    }
};

// Fetch Crypto Prices (CoinGecko)
export const getCryptoPrices = async () => {
    try {
        const response = await coinGeckoClient.get('coins/markets', {
            params: {
                vs_currency: 'usd',
                ids: 'bitcoin,ethereum,solana,binancecoin,ripple,dogecoin,cardano,tron,polkadot,litecoin',
                order: 'market_cap_desc',
                per_page: 10,
                page: 1,
                sparkline: true,
                price_change_percentage: '24h'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching crypto prices:', error);
        throw error;
    }
};

