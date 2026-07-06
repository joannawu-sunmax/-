import React from 'react';
import { Currency } from '../types';
import { X, Delete } from 'lucide-react';

interface AmountInputProps {
  amount: string;
  onChange: (value: string) => void;
  currency: Currency;
  presets?: number[];
}

export const AmountInput: React.FC<AmountInputProps> = ({
  amount,
  onChange,
  currency,
  presets = [100, 1000, 5000, 10000],
}) => {
  const handlePreset = (addValue: number) => {
    const currentNum = parseFloat(amount.replace(/,/g, '')) || 0;
    const newNum = currentNum + addValue;
    onChange(newNum.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Allow digits, single decimal point, and empty
    if (/^\d*\.?\d*$/.test(val.replace(/,/g, '')) || val === '') {
      onChange(val.replace(/,/g, ''));
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="amount-input-field" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          輸入金額 ({currency.code})
        </label>
        {amount && (
          <button
            type="button"
            id="clear-amount-btn"
            onClick={() => onChange('')}
            className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            清空
          </button>
        )}
      </div>

      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400 font-mono select-none">
          {currency.symbol}
        </div>
        <input
          type="text"
          id="amount-input-field"
          inputMode="decimal"
          placeholder="0"
          value={amount}
          onChange={handleInputChange}
          className="w-full pl-10 pr-10 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-emerald-500 dark:focus:border-emerald-500 rounded-2xl text-2xl font-bold font-mono text-slate-900 dark:text-white shadow-xs transition-all outline-none"
        />
        {amount && (
          <button
            type="button"
            id="backspace-btn"
            onClick={() => onChange(amount.slice(0, -1))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
            title="倒退一格"
          >
            <Delete className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Preset Badges */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] text-slate-400 font-medium mr-1">快速累加:</span>
        {presets.map((val) => (
          <button
            key={val}
            type="button"
            id={`preset-btn-${val}`}
            onClick={() => handlePreset(val)}
            className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer"
          >
            +{val.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
};
