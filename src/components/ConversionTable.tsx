import React from 'react';
import { Currency } from '../types';
import { convertCurrency } from '../services/currencyApi';
import { POPULAR_CONVERT_AMOUNTS } from '../data/currencies';
import { Table } from 'lucide-react';

interface ConversionTableProps {
  fromCurrency: Currency;
  toCurrency: Currency;
  rates: Record<string, number>;
  customRate: number | null;
}

export const ConversionTable: React.FC<ConversionTableProps> = ({
  fromCurrency,
  toCurrency,
  rates,
  customRate,
}) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
        <Table className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <span>常用面額對照表 ({fromCurrency.code} ➔ {toCurrency.code})</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {POPULAR_CONVERT_AMOUNTS.map((amt) => {
          const converted = convertCurrency(
            amt,
            fromCurrency.code,
            toCurrency.code,
            rates,
            customRate
          );

          return (
            <div
              key={amt}
              className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl"
            >
              <div className="flex items-center gap-1 text-xs font-bold font-mono text-slate-600 dark:text-slate-300">
                <span>{fromCurrency.symbol}</span>
                <span>{amt.toLocaleString()}</span>
              </div>
              <div className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                <span>{toCurrency.symbol} </span>
                <span>
                  {converted.toLocaleString(undefined, {
                    maximumFractionDigits: toCurrency.decimalDigits,
                    minimumFractionDigits: toCurrency.decimalDigits,
                  })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
