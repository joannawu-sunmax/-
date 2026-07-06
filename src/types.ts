export interface Currency {
  code: string;
  name: string;
  nameEn: string;
  symbol: string;
  flag: string;
  decimalDigits: number;
}

export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  lastUpdated: string;
  isCustom?: boolean;
}

export type FeeType = 'none' | 'card_1_5' | 'bank_3' | 'custom';

export interface FeeConfig {
  type: FeeType;
  customRate: number; // percentage
}

export interface HistoricalPoint {
  date: string; // e.g., "07/01"
  fullDate: string; // e.g., "2026-07-01"
  rate: number;
}

export interface HistoryAnalysis {
  points: HistoricalPoint[];
  minRate: number;
  maxRate: number;
  avgRate: number;
  currentRate: number;
  changePercent: number; // 7-day overall % change
  recommendation: 'buy' | 'wait' | 'neutral';
  recommendationText: string;
}
