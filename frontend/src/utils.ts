import type { ReturnData, ChartDataPoint } from './types';

//  Format returns data for recharts
export const formatChartData = (data: ReturnData[]): ChartDataPoint[] => {
  return data
    .map((item) => ({
      date: item.date,
      return: (item.value * 100).toFixed(2),
    }))
    .reverse();
};

export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(2)}%`;
};

export const calculateStats = (data: ReturnData[]) => {
  const values = data.map((item) => item.value);
  const sum = values.reduce((acc, val) => acc + val, 0);
  const mean = sum / values.length;

  const squaredDiffs = values.map((val) => Math.pow(val - mean, 2));
  const variance =
    squaredDiffs.reduce((acc, val) => acc + val, 0) / values.length;
  const stdDev = Math.sqrt(variance);

  const min = Math.min(...values);
  const max = Math.max(...values);

  return {
    mean,
    stdDev,
    min,
    max,
    count: values.length,
  };
};
