import React from 'react';
import { Currency } from '../types';
import { get7DayHistory } from '../services/currencyApi';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { TrendingUp, TrendingDown, Sparkles, AlertCircle, CheckCircle2, Minus } from 'lucide-react';

interface RateHistoryChartProps {
  fromCurrency: Currency;
  toCurrency: Currency;
  singleRate: number;
}

export const RateHistoryChart: React.FC<RateHistoryChartProps> = ({
  fromCurrency,
  toCurrency,
  singleRate,
}) => {
  const history = get7DayHistory(fromCurrency.code, toCurrency.code, singleRate);

  const {
    points,
    minRate,
    maxRate,
    avgRate,
    changePercent,
    recommendation,
    recommendationText,
  } = history;

  // Domain for Y axis with padding
  const yMin = Math.max(0, minRate - (maxRate - minRate) * 0.15 || minRate * 0.99);
  const yMax = maxRate + (maxRate - minRate) * 0.15 || maxRate * 1.01;

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 space-y-4 shadow-sm">
      {/* Header & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              7 天匯率趨勢分析
            </span>
            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold rounded-full">
              {fromCurrency.code} / {toCurrency.code}
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            1 {fromCurrency.code} 換算 {toCurrency.code} 過去 7 日走勢
          </div>
        </div>

        {/* Change % Badge */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-xs text-slate-400">近 7 天變動:</span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold font-mono ${
              changePercent >= 0
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
            }`}
          >
            {changePercent >= 0 ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            {changePercent >= 0 ? '+' : ''}
            {changePercent}%
          </span>
        </div>
      </div>

      {/* Smart Advice / Recommendation Banner */}
      <div
        className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
          recommendation === 'buy'
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
            : recommendation === 'wait'
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
            : 'bg-blue-500/10 border-blue-500/30 text-blue-800 dark:text-blue-200'
        }`}
      >
        <div className="p-1 rounded-lg shrink-0 mt-0.5">
          {recommendation === 'buy' ? (
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
          ) : recommendation === 'wait' ? (
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          )}
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold flex items-center gap-2">
            <span>
              換匯評估:
              {recommendation === 'buy'
                ? ' 🌟 適合換匯好時機！'
                : recommendation === 'wait'
                ? ' ⏳ 匯率偏高，建議觀望'
                : ' ⚖️ 匯率平穩，按需選擇'}
            </span>
          </div>
          <p className="text-xs opacity-90 leading-relaxed">{recommendationText}</p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-white dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[10px] text-slate-400 font-medium">7 天最高</div>
          <div className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
            {maxRate.toFixed(toCurrency.decimalDigits === 0 ? 2 : 4)}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[10px] text-slate-400 font-medium">7 天均價</div>
          <div className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200 mt-0.5">
            {avgRate.toFixed(toCurrency.decimalDigits === 0 ? 2 : 4)}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[10px] text-slate-400 font-medium">7 天最低</div>
          <div className="text-xs font-bold font-mono text-rose-500 dark:text-rose-400 mt-0.5">
            {minRate.toFixed(toCurrency.decimalDigits === 0 ? 2 : 4)}
          </div>
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="h-56 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={points} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <YAxis
              domain={[yMin, yMax]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              tickFormatter={(val) => val.toFixed(toCurrency.decimalDigits === 0 ? 0 : 2)}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-xl shadow-xl text-xs space-y-1 font-mono text-slate-100">
                      <div className="text-slate-400 text-[10px] font-sans">{data.fullDate}</div>
                      <div className="font-bold text-emerald-400">
                        1 {fromCurrency.code} = {data.rate} {toCurrency.code}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine
              y={avgRate}
              stroke="#64748b"
              strokeDasharray="3 3"
              label={{
                value: '均價',
                fill: '#94a3b8',
                fontSize: 10,
                position: 'insideTopRight',
              }}
            />
            <Area
              type="monotone"
              dataKey="rate"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#rateGradient)"
              activeDot={{ r: 6, fill: '#10b981', stroke: '#ffffff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
