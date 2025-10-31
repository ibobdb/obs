import React from 'react';
import { TrendingUp } from 'lucide-react';
import type { StockOption, ConfidenceLevelOption } from '../types';

interface StockSelectorProps {
  symbol: string;
  confidenceLevel: string;
  stockOptions: StockOption[];
  confidenceLevelOptions: ConfidenceLevelOption[];
  loading: boolean;
  onSymbolChange: (symbol: string) => void;
  onConfidenceLevelChange: (level: string) => void;
  onAnalyze: () => void;
}

const StockSelector: React.FC<StockSelectorProps> = ({
  symbol,
  confidenceLevel,
  stockOptions,
  confidenceLevelOptions,
  loading,
  onSymbolChange,
  onConfidenceLevelChange,
  onAnalyze,
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8 shadow-2xl border border-white/20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-white font-medium mb-2">
            Stock Symbol
          </label>
          <select
            value={symbol}
            onChange={(e) => onSymbolChange(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800/80 border border-blue-400 text-white focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-500 shadow-lg transition-all duration-150"
          >
            {stockOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-slate-900 text-white"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-white font-medium mb-2">
            Confidence Level (%)
          </label>
          <select
            value={confidenceLevel}
            onChange={(e) => onConfidenceLevelChange(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800/80 border border-blue-400 text-white focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-blue-500 shadow-lg transition-all duration-150"
          >
            {confidenceLevelOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-slate-900 text-white"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={onAnalyze}
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Loading...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Analyze
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockSelector;
