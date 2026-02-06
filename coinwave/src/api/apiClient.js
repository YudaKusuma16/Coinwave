import axios from 'axios';

// Client for OpenExchangeRates API
export const openExchangeClient = axios.create({
    baseURL: 'https://openexchangerates.org/api/',
    timeout: 10000,
});

// Client for CoinGecko API
export const coinGeckoClient = axios.create({
    baseURL: 'https://api.coingecko.com/api/v3/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        ...(import.meta.env.VITE_COINGECKO_API_KEY && { 'x-cg-demo-api-key': import.meta.env.VITE_COINGECKO_API_KEY }),
    },
});
