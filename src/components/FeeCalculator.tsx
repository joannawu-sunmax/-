import React from 'react';
import { FeeConfig, FeeType } from '../types';
import { Percent, Info } from 'lucide-react';

interface FeeCalculatorProps {
  feeConfig: FeeConfig;
  onChange: (config: FeeConfig) => void;
}

export const FeeCalculator: React.FC<FeeCalculatorProps> = ({ feeConfig, onChange }) => {
  const handleTypeChange = (type: FeeType) => {
    let customRate = 0;
    if (type === 'card_1_5') customRate = 1.5;
    if (type === 'bank_3') customRate = 3.0;
    if (type === 'custom') customRate = feeConfig.customRate || 2.0;
    onChange({ type, customRate });
  };

  return (
    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 rounded-2xl space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Percent className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>試算海外交易/手續費</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-400" title="計算手續費扣除後的實際換得金額">
          <Info className="w-3 h-3" />
          <span>可選</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        <button
          type="button"
          id="fee-btn-none"
          onClick={() => handleTypeChange('none')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
            feeConfig.type === 'none'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          免手續費 (0%)
        </button>

        <button
          type="button"
          id="fee-btn-card"
          onClick={() => handleTypeChange('card_1_5')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
            feeConfig.type === 'card_1_5'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          刷卡費 (1.5%)
        </button>

        <button
          type="button"
          id="fee-btn-bank"
          onClick={() => handleTypeChange('bank_3')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
            feeConfig.type === 'bank_3'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          現金/銀行 (3%)
        </button>

        <button
          type="button"
          id="fee-btn-custom"
          onClick={() => handleTypeChange('custom')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
            feeConfig.type === 'custom'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          自訂 (%)
        </button>
      </div>

      {feeConfig.type === 'custom' && (
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs text-slate-500">手續費率:</span>
          <input
            type="number"
            id="custom-fee-input"
            min="0"
            max="20"
            step="0.1"
            value={feeConfig.customRate}
            onChange={(e) =>
              onChange({
                type: 'custom',
                customRate: Math.max(0, parseFloat(e.target.value) || 0),
              })
            }
            className="w-20 px-2 py-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-mono text-slate-900 dark:text-white"
          />
          <span className="text-xs font-mono text-slate-500">%</span>
        </div>
      )}
    </div>
  );
};
