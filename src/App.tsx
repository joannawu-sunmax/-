import React, { useState, useEffect, useMemo } from 'react';
import { Currency, ExchangeRates, FeeConfig } from './types';
import { CURRENCIES, DEFAULT_USD_RATES } from './data/currencies';
import { fetchLiveExchangeRates, convertCurrency, getSingleRate } from './services/currencyApi';
import { CurrencySelect } from './components/CurrencySelect';
import { AmountInput } from './components/AmountInput';
import { FeeCalculator } from './components/FeeCalculator';
import { RateInfoBar } from './components/RateInfoBar';
import { ConversionTable } from './components/ConversionTable';
import { MultiCurrencyGrid } from './components/MultiCurrencyGrid';
import { RateHistoryChart } from './components/RateHistoryChart';
import { ArrowLeftRight, Coins, HelpCircle, AlertCircle, Sparkles, LineChart } from 'lucide-react';

export default function App() {
  // Default: Convert TWD to JPY (very popular for Asian travelers)
  const [fromCurrency, setFromCurrency] = useState<Currency>(CURRENCIES[0]); // TWD
  const [toCurrency, setToCurrency] = useState<Currency>(CURRENCIES[2]); // JPY
  const [amount, setAmount] = useState<string>('10000');

  const [feeConfig, setFeeConfig] = useState<FeeConfig>({ type: 'none', customRate: 0 });
  const [customRate, setCustomRate] = useState<number | null>(null);

  const [rates, setRates] = useState<ExchangeRates>({
    base: 'USD',
    rates: DEFAULT_USD_RATES,
    lastUpdated: '載入中...',
  });
  const [isLoadingRates, setIsLoadingRates] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'history' | 'converter' | 'table'>('history');
  const [showTips, setShowTips] = useState<boolean>(false);

  // Load live rates on mount
  const loadRates = async () => {
    setIsLoadingRates(true);
    const liveData = await fetchLiveExchangeRates();
    setRates(liveData);
    setIsLoadingRates(false);
  };

  useEffect(() => {
    loadRates();
  }, []);

  // Swap currencies
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    // Reset custom rate on swap as rate direction changed
    setCustomRate(null);
  };

  const parsedAmount = useMemo(() => {
    const num = parseFloat(amount.replace(/,/g, ''));
    return isNaN(num) || num < 0 ? 0 : num;
  }, [amount]);

  // Single exchange rate
  const singleRate = useMemo(() => {
    return getSingleRate(fromCurrency.code, toCurrency.code, rates.rates, customRate);
  }, [fromCurrency.code, toCurrency.code, rates.rates, customRate]);

  // Gross conversion result
  const rawConverted = useMemo(() => {
    return convertCurrency(parsedAmount, fromCurrency.code, toCurrency.code, rates.rates, customRate);
  }, [parsedAmount, fromCurrency.code, toCurrency.code, rates.rates, customRate]);

  // Fee calculation breakdown
  const feeDetails = useMemo(() => {
    if (feeConfig.type === 'none' || feeConfig.customRate <= 0) {
      return { feePercent: 0, feeAmount: 0, netConverted: rawConverted };
    }
    const feeAmount = rawConverted * (feeConfig.customRate / 100);
    const netConverted = Math.max(0, rawConverted - feeAmount);
    return {
      feePercent: feeConfig.customRate,
      feeAmount,
      netConverted,
    };
  }, [rawConverted, feeConfig]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-between p-4 sm:p-6 font-sans">
      {/* Background Glow Accent */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-xl mx-auto space-y-5 relative z-10 my-auto">
        {/* App Header */}
        <header className="text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-semibold mb-1">
            <Coins className="w-3.5 h-3.5" />
            <span>即時匯率換算器</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            多國幣別換算工具
          </h1>
          <p className="text-xs text-slate-400">
            支援 18+ 種國際主要貨幣 · 即時匯率更新 · 海外刷卡手續費試算
          </p>
        </header>

        {/* Main Card */}
        <main className="bg-slate-800/90 backdrop-blur-md border border-slate-700/80 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
          {/* Currency Pair Selectors with Swap */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <CurrencySelect
              label="持有幣別 (From)"
              selectedCurrency={fromCurrency}
              onSelect={setFromCurrency}
            />

            {/* Swap Button */}
            <div className="flex justify-center -my-2 sm:my-0 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-20">
              <button
                type="button"
                id="swap-currencies-btn"
                onClick={handleSwap}
                className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-slate-800"
                title="互相對換幣別"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <CurrencySelect
              label="欲換幣別 (To)"
              selectedCurrency={toCurrency}
              onSelect={setToCurrency}
            />
          </div>

          {/* Amount Input */}
          <AmountInput
            amount={amount}
            onChange={setAmount}
            currency={fromCurrency}
          />

          {/* Prominent Result Display Banner */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 relative overflow-hidden shadow-inner">
            <div className="absolute right-3 top-3 text-emerald-500/10 pointer-events-none">
              <Sparkles className="w-24 h-24" />
            </div>

            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              換算結果 ({toCurrency.code})
            </div>

            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono tracking-tight">
                {toCurrency.symbol}{' '}
                {feeDetails.netConverted.toLocaleString(undefined, {
                  maximumFractionDigits: toCurrency.decimalDigits,
                  minimumFractionDigits: toCurrency.decimalDigits,
                })}
              </span>
              <span className="text-sm font-semibold text-slate-400">
                {toCurrency.name} ({toCurrency.code})
              </span>
            </div>

            {/* Fee Breakdown Info if fee applied */}
            {feeConfig.type !== 'none' && feeConfig.customRate > 0 && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>原本全額: {toCurrency.symbol}{rawConverted.toLocaleString(undefined, { maximumFractionDigits: toCurrency.decimalDigits })}</span>
                <span className="text-amber-400 font-mono">
                  扣除手續費 ({feeDetails.feePercent}%): -{toCurrency.symbol}{feeDetails.feeAmount.toLocaleString(undefined, { maximumFractionDigits: toCurrency.decimalDigits })}
                </span>
              </div>
            )}
          </div>

          {/* Exchange Rate Info Bar */}
          <RateInfoBar
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            singleRate={singleRate}
            rates={rates}
            isLoading={isLoadingRates}
            onRefresh={loadRates}
            customRate={customRate}
            onSetCustomRate={setCustomRate}
          />

          {/* Optional Fee Calculator */}
          <FeeCalculator feeConfig={feeConfig} onChange={setFeeConfig} />

          {/* Auxiliary Tools Switcher Tabs */}
          <div className="pt-2 border-t border-slate-700/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 p-1 bg-slate-900/80 rounded-xl text-xs">
                <button
                  type="button"
                  id="tab-history"
                  onClick={() => setActiveTab('history')}
                  className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'history'
                      ? 'bg-emerald-600 text-white font-medium shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LineChart className="w-3.5 h-3.5" />
                  <span>7天趨勢</span>
                </button>

                <button
                  type="button"
                  id="tab-converter"
                  onClick={() => setActiveTab('converter')}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    activeTab === 'converter'
                      ? 'bg-emerald-600 text-white font-medium shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  多國比價
                </button>

                <button
                  type="button"
                  id="tab-table"
                  onClick={() => setActiveTab('table')}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    activeTab === 'table'
                      ? 'bg-emerald-600 text-white font-medium shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  面額對照表
                </button>
              </div>

              <button
                type="button"
                id="toggle-tips-btn"
                onClick={() => setShowTips(!showTips)}
                className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">換匯錦囊</span>
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'history' && (
              <RateHistoryChart
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                singleRate={singleRate}
              />
            )}

            {activeTab === 'converter' && (
              <MultiCurrencyGrid
                amount={parsedAmount}
                fromCurrency={fromCurrency}
                rates={rates.rates}
                onSelectTarget={(curr) => setToCurrency(curr)}
              />
            )}

            {activeTab === 'table' && (
              <ConversionTable
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                rates={rates.rates}
                customRate={customRate}
              />
            )}

            {/* Tips Section */}
            {showTips && (
              <div className="p-4 bg-slate-900/90 border border-amber-500/30 rounded-2xl space-y-2 text-xs text-slate-300 animate-in fade-in duration-200">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>實用換匯小知識</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-400 leading-relaxed">
                  <li><strong className="text-slate-200">即期匯率 vs 現金匯率：</strong> 網銀線上換匯通常使用「即期匯率」，價格較優惠；臨櫃領實體鈔票則適用「現金匯率」。</li>
                  <li><strong className="text-slate-200">海外刷卡手續費：</strong> 台灣信用卡海外消費一般會收取 1.5% 手續費，建議選擇高海外現金回饋（&gt;1.5%）的信用卡。</li>
                  <li><strong className="text-slate-200">自訂匯率功能：</strong> 若您在銀行或當地換匯所拿到特殊牌告價，可點擊匯率列的「編輯」按鈕進行精確試算。</li>
                </ul>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500 py-2">
          即時匯率僅供參考，實際交易請以各金融機構牌告為準
        </footer>
      </div>
    </div>
  );
}
