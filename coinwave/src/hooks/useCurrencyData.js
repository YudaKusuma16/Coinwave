import { useQuery } from '@tanstack/react-query';
import { getFiatRates, getCryptoPrices } from '../api/currencyService';

const STALE_TIME = 5 * 60 * 1000; // 5 minutes

export const useFiatRates = () => {
    return useQuery({
        queryKey: ['fiatRates'],
        queryFn: getFiatRates,
        staleTime: STALE_TIME,
        retry: 1,
        refetchOnWindowFocus: false,
    });
};

export const useCryptoPrices = () => {
    return useQuery({
        queryKey: ['cryptoPrices'],
        queryFn: getCryptoPrices,
        staleTime: STALE_TIME,
        retry: 1,
        refetchOnWindowFocus: false,
    });
};

