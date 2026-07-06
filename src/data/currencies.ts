import { Currency } from '../types';

export const CURRENCIES: Currency[] = [
  { code: 'TWD', name: '新台幣', nameEn: 'New Taiwan Dollar', symbol: 'NT$', flag: '🇹🇼', decimalDigits: 0 },
  { code: 'USD', name: '美元', nameEn: 'US Dollar', symbol: '$', flag: '🇺🇸', decimalDigits: 2 },
  { code: 'JPY', name: '日圓', nameEn: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', decimalDigits: 0 },
  { code: 'EUR', name: '歐元', nameEn: 'Euro', symbol: '€', flag: '🇪🇺', decimalDigits: 2 },
  { code: 'GBP', name: '英鎊', nameEn: 'British Pound', symbol: '£', flag: '🇬🇧', decimalDigits: 2 },
  { code: 'AUD', name: '澳幣', nameEn: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', decimalDigits: 2 },
  { code: 'CAD', name: '加幣', nameEn: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦', decimalDigits: 2 },
  { code: 'HKD', name: '港幣', nameEn: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰', decimalDigits: 2 },
  { code: 'CNY', name: '人民幣', nameEn: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', decimalDigits: 2 },
  { code: 'KRW', name: '韓元', nameEn: 'South Korean Won', symbol: '₩', flag: '🇰🇷', decimalDigits: 0 },
  { code: 'SGD', name: '新加坡幣', nameEn: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', decimalDigits: 2 },
  { code: 'THB', name: '泰銖', nameEn: 'Thai Baht', symbol: '฿', flag: '🇹🇭', decimalDigits: 2 },
  { code: 'CHF', name: '瑞士法郎', nameEn: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭', decimalDigits: 2 },
  { code: 'NZD', name: '紐西蘭幣', nameEn: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿', decimalDigits: 2 },
  { code: 'MYR', name: '馬來西亞令吉', nameEn: 'Malaysian Ringgit', symbol: 'RM', flag: '🇲🇾', decimalDigits: 2 },
  { code: 'VND', name: '越南盾', nameEn: 'Vietnamese Dong', symbol: '₫', flag: '🇻🇳', decimalDigits: 0 },
  { code: 'PHP', name: '菲律賓披索', nameEn: 'Philippine Peso', symbol: '₱', flag: '🇵🇭', decimalDigits: 2 },
  { code: 'IDR', name: '印尼盾', nameEn: 'Indonesian Rupiah', symbol: 'Rp', flag: '🇮🇩', decimalDigits: 0 },
];

// Fallback rates relative to USD (USD = 1)
export const DEFAULT_USD_RATES: Record<string, number> = {
  USD: 1,
  TWD: 32.15,
  JPY: 154.20,
  EUR: 0.92,
  GBP: 0.78,
  AUD: 1.52,
  CAD: 1.36,
  HKD: 7.82,
  CNY: 7.24,
  KRW: 1380.0,
  SGD: 1.35,
  THB: 36.50,
  CHF: 0.90,
  NZD: 1.64,
  MYR: 4.72,
  VND: 25450.0,
  PHP: 58.50,
  IDR: 16350.0,
};

export const POPULAR_CONVERT_AMOUNTS = [100, 500, 1000, 5000, 10000, 50000];
