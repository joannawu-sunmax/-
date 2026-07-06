import React, { useState, useRef, useEffect } from 'react';
import { Currency } from '../types';
import { CURRENCIES } from '../data/currencies';
import { Search, ChevronDown, Check, X } from 'lucide-react';

interface CurrencySelectProps {
  label: string;
  selectedCurrency: Currency;
  onSelect: (currency: Currency) => void;
  excludeCode?: string;
}

export const CurrencySelect: React.FC<CurrencySelectProps> = ({
  label,
  selectedCurrency,
  onSelect,
  excludeCode,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  const filteredCurrencies = CURRENCIES.filter((c) => {
    if (c.code === excludeCode) return false;
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      c.code.toLowerCase().includes(query) ||
      c.name.toLowerCase().includes(query) ||
      c.nameEn.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative flex-1">
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <button
        type="button"
        id={`currency-select-btn-${label}`}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl transition-all duration-200 cursor-pointer text-left shadow-xs group"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl leading-none select-none">{selectedCurrency.flag}</span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-slate-900 dark:text-white text-base">
                {selectedCurrency.code}
              </span>
              <span className="text-xs text-slate-400 font-mono">({selectedCurrency.symbol})</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {selectedCurrency.name}
            </div>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-transform duration-200" />
      </button>

      {isOpen && (
        <div
          ref={modalRef}
          className="absolute z-50 left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-3 w-full sm:w-[320px] max-h-[360px] flex flex-col animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              選擇幣別
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mb-2">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              id={`currency-search-${label}`}
              autoFocus
              placeholder="搜尋貨幣名稱或代碼 (如 TWD, JPY, 美元)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div className="overflow-y-auto flex-1 space-y-1 pr-1 custom-scrollbar">
            {filteredCurrencies.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">找不到相符的幣別</div>
            ) : (
              filteredCurrencies.map((c) => {
                const isSelected = c.code === selectedCurrency.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    id={`currency-option-${c.code}`}
                    onClick={() => {
                      onSelect(c);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-medium'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl leading-none">{c.flag}</span>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          <span>{c.code}</span>
                          <span className="text-slate-400 font-normal">({c.symbol})</span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {c.name} <span className="opacity-60">· {c.nameEn}</span>
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
