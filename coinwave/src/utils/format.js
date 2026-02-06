// Currency configuration
export const CURRENCIES = {
    IDR: {
        name: 'Indonesian Rupiah',
        symbol: 'Rp',
        flagClass: 'fi fi-id',
        flagCode: 'ID',
        decimals: 0
    },
    USD: {
        name: 'US Dollar',
        symbol: '$',
        flagClass: 'fi fi-us',
        flagCode: 'US',
        decimals: 2
    },
    EUR: {
        name: 'Euro',
        symbol: '€',
        flagClass: 'fi fi-eu',
        flagCode: 'EU',
        decimals: 2
    },
    JPY: {
        name: 'Japanese Yen',
        symbol: '¥',
        flagClass: 'fi fi-jp',
        flagCode: 'JP',
        decimals: 0
    },
    GBP: {
        name: 'British Pound',
        symbol: '£',
        flagClass: 'fi fi-gb',
        flagCode: 'GB',
        decimals: 2
    }
};

// Format currency based on currency code
export const formatCurrency = (value, currencyCode = 'IDR') => {
    const currency = CURRENCIES[currencyCode] || CURRENCIES.IDR;
    const formatted = value.toLocaleString('en-US', {
        minimumFractionDigits: currency.decimals,
        maximumFractionDigits: currency.decimals
    });
    return `${currency.symbol}${formatted}`;
};

// Legacy function for backward compatibility
export const formatIDR = (value) => formatCurrency(value, 'IDR');

// Format percentage
export const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
};
