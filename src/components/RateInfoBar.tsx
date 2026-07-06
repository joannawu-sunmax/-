import React, { useState } from 'react';
import { Currency, ExchangeRates } from '../types';
import { RefreshCw, Edit3, Check, RotateCcw, Clock } from 'lucide-react';

interface RateInfoBarProps {
  fromCurrency: Currency;
  toCurrency: Currency;
  singleRate: number;
  rates: ExchangeRates;
  isLoading: boolean;
  onRefresh: () => void;
  customRate: number | null;
  onSetCustomRate: (rate: number | null) => void;
}

export const RateInfoBar: React.FC<RateInfoBarProps> = ({
  fromCurrency,
  toCurrency,
  singleRate,
  rates,
  isLoading,
  onRefresh,
  customRate,
  onSetCustomRate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempRate, setTempRate] = useState('');

  const inverseRate = singleRate > 0 ? 1 / singleRate : 0;

  const handleStartEdit = () => {
    setTempRate(singleRate.toFixed(4));
    setIsEditing(true);
  };

  const handleSaveCustom = () => {
    const parsed = parseFloat(tempRate);
    if (!isNaN(parsed) && parsed > 0) {
      onSetCustomRate(parsed);
    }
    setIsEditing(false);
  };

  const handleReset = () => {
    onSetCustomRate(null);
    setIsEditing(false);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
          <Clock className="w-3.5 h-3.5" />
          <span>匯率更新: {rates.lastUpdated}</span>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <span className="text-[11px] text-slate-400">來源: Open Exchange Rates API</span>
          {customRate !== null && (
            <span className="px-1.5 py-0.5 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 rounded text-[10px] font-medium">
              自訂匯率
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {customRate !== null && (
            <button
              type="button"
              id="reset-rate-btn"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              重置標準匯率
            </button>
          )}

          <button
            type="button"
            id="refresh-rates-btn"
            onClick={onRefresh}
            disabled={isLoading}
            className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-emerald-600' : ''}`} />
            更新匯率
          </button>
        </div>
      </div>

      {/* Primary Exchange Rate Statement */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-700/40 gap-2">
        {!isEditing ? (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
              1 {fromCurrency.code} = {singleRate.toFixed(fromCurrency.decimalDigits === 0 && toCurrency.decimalDigits === 0 ? 2 : 4)} {toCurrency.code}
            </span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span className="text-xs text-slate-500 font-mono">
              1 {toCurrency.code} = {inverseRate.toFixed(4)} {fromCurrency.code}
            </span>

            <button
              type="button"
              id="edit-rate-btn"
              onClick={handleStartEdit}
              className="p-1 rounded text-slate-400 hover:text-emerald-600 hover:bg-slate-200/50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="自訂此對匯率"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              自訂 1 {fromCurrency.code} =
            </span>
            <input
              type="number"
              id="custom-rate-input"
              step="0.0001"
              value={tempRate}
              onChange={(e) => setTempRate(e.target.value)}
              className="w-28 px-2 py-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
              {toCurrency.code}
            </span>

            <button
              type="button"
              id="save-rate-btn"
              onClick={handleSaveCustom}
              className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
