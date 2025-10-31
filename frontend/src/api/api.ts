import type { ReturnsResponse, VarResponse } from '../types';

const API_BASE = 'http://127.0.0.1:8000/api';

export const fetchReturnsData = async (
  symbol: string
): Promise<ReturnsResponse> => {
  const response = await fetch(`${API_BASE}/returns/${symbol}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch returns data: ${response.statusText}`);
  }

  return response.json();
};

export const fetchVarData = async (
  symbol: string,
  confidenceLevel: string
): Promise<VarResponse> => {
  const response = await fetch(
    `${API_BASE}/var/${symbol}?level=${confidenceLevel}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch VaR data: ${response.statusText}`);
  }

  return response.json();
};

/**
 * Fetch both returns and VaR data in parallel
 */
export const fetchAllData = async (
  symbol: string,
  confidenceLevel: string
): Promise<{ returns: ReturnsResponse; var: VarResponse }> => {
  const [returns, varData] = await Promise.all([
    fetchReturnsData(symbol),
    fetchVarData(symbol, confidenceLevel),
  ]);

  return { returns, var: varData };
};
