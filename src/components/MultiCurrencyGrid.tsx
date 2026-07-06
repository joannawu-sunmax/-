import React from 'react';
import { Currency } from '../types';
import { CURRENCIES } from '../data/currencies';
import { convertCurrency } from '../services/currencyApi';
import { Globe } from 'lucide-react';

interface MultiCurrencyGridProps {
  amount: number;
  fromCurrency: Currency;
  rates: Record<string, number>;
  onSelectTarget: (currency: Currency) => void;
}

export const MultiCurrencyGrid: React.FC<MultiCurrencyGridProps> = ({
  amount,
  fromCurrency,
  rates,
  onSelectTarget,
}) => {
  // Top popular currencies excluding current fromCurrency
  const targetCurrencies = CURRENCIES.filter((c) => c.code !== fromCurrency.code).slice(0, 8);

  return (
    <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>多國幣別同時比價 ({fromCurrency.code} {amount ? amount.toLocaleString() : '0'})</span>
        </div>
        <span className="text-[11px] text-slate-400 font-normal">點擊快速切換目標</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {targetCurrencies.map((c) => {
          const converted = convertCurrency(amount || 0, fromCurrency.code, c.code, rates);

          return (
            <button
              key={c.code}
              type="button"
              id={`multi-currency-card-${c.code}`}
              onClick={() => onSelectTarget(c)}
              className="p-2.5 bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 rounded-xl text-left transition-all duration-150 cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-base select-none">{c.flag}</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {c.code}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">{c.name}</span>
              </div>

              <div className="text-sm font-bold font-mono text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                {c.symbol}{' '}
                {converted.toLocaleString(undefined, {
                  maximumFractionDigits: c.decimalDigits,
                  minimumFractionDigits: c.decimalDigits,
                })}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
