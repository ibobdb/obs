// components/AnalysisText.tsx
import React from 'react';
import type { VarResponse } from '../types';

interface AnalysisTextProps {
  varData: VarResponse;
}

const AnalysisText: React.FC<AnalysisTextProps> = ({ varData }) => {
  const hist = varData.var_results.historical;
  const param = varData.var_results.parametric;

  const analysisText = `Analisis Value at Risk (VaR) untuk ${varData.symbol}:

Pada tingkat kepercayaan ${varData.confidence_level}%:

1. Historical VaR: ${(hist.value * 100).toFixed(2)}%
   ${hist.description}

2. Parametric VaR: ${(param.value * 100).toFixed(2)}%
   ${param.description}
`;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-2xl border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-4">
        Analysis Description
      </h2>
      <div className="text-white whitespace-pre-line leading-relaxed">
        {analysisText}
      </div>
    </div>
  );
};

export default AnalysisText;
