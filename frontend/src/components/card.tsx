import React from 'react';
import type { VarResults } from '../types';

interface VarResultsCardProps {
  varResults: VarResults;
}

const VarResultsCard: React.FC<VarResultsCardProps> = ({ varResults }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-2xl border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-4">VaR Results</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-lg p-4 border border-red-500/30">
          <h3 className="text-lg font-semibold text-white mb-2">
            Historical VaR
          </h3>
          <p className="text-3xl font-bold text-red-300">
            {(varResults.historical.value * 100).toFixed(2)}%
          </p>
          <p className="text-sm text-red-200 mt-2">
            {varResults.historical.description}
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-lg p-4 border border-orange-500/30">
          <h3 className="text-lg font-semibold text-white mb-2">
            Parametric VaR
          </h3>
          <p className="text-3xl font-bold text-orange-300">
            {(varResults.parametric.value * 100).toFixed(2)}%
          </p>
          <p className="text-sm text-orange-200 mt-2">
            {varResults.parametric.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VarResultsCard;
