export interface ReturnData {
  date: string;
  value: number;
}

export interface ReturnsResponse {
  symbol: string;
  data: ReturnData[];
}

export interface VarMethod {
  method: string;
  value: number;
  description: string;
}

export interface VarResults {
  historical: VarMethod;
  parametric: VarMethod;
}

export interface VarResponse {
  symbol: string;
  confidence_level: number;
  var_results: VarResults;
}

export interface ChartDataPoint {
  date: string;
  return: string;
}

export interface StockOption {
  value: string;
  label: string;
}

export interface ConfidenceLevelOption {
  value: string;
  label: string;
}
