import React, { useState } from 'react';
import { BarChart3, AlertCircle } from 'lucide-react';
import StockSelector from './components/selector';
import ReturnsChart from './components/chart';
import VarResultsCard from './components/card';
import AnalysisText from './components/analysis';
import { fetchAllData } from './api/api';
import { formatChartData } from './utils';
import { stockOptions, confidenceLevelOptions } from './data/mock';
import type { ReturnsResponse, VarResponse } from './types';

const App: React.FC = () => {
  const [symbol, setSymbol] = useState('AAPL');
  const [confidenceLevel, setConfidenceLevel] = useState('99');
  const [loading, setLoading] = useState(false);
  const [returnsData, setReturnsData] = useState<ReturnsResponse | null>(null);
  const [varData, setVarData] = useState<VarResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);

    try {
      const { returns, var: varResults } = await fetchAllData(
        symbol,
        confidenceLevel
      );
      setReturnsData(returns);
      setVarData(varResults);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <BarChart3 className="w-10 h-10" />
            Stock VaR Analyzer
          </h1>
        </div>
        <StockSelector
          symbol={symbol}
          confidenceLevel={confidenceLevel}
          stockOptions={stockOptions}
          confidenceLevelOptions={confidenceLevelOptions}
          loading={loading}
          onSymbolChange={setSymbol}
          onConfidenceLevelChange={setConfidenceLevel}
          onAnalyze={handleAnalyze}
        />

        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 mb-8 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-300" />
            <p className="text-red-100">Error: {error}</p>
          </div>
        )}

        {returnsData && varData && (
          <div className="space-y-8">
            <ReturnsChart
              data={formatChartData(returnsData.data)}
              symbol={returnsData.symbol}
            />

            <VarResultsCard varResults={varData.var_results} />

            <AnalysisText varData={varData} />
          </div>
        )}

        {!returnsData && !loading && (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-12 text-center border border-white/20">
            <BarChart3 className="w-16 h-16 text-blue-300 mx-auto mb-4" />
            <p className="text-xl text-white">
              Select a stock and confidence level, then click "Analyze" to start
              the analysis
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
