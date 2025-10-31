// components/ReturnsChart.tsx
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import type { ChartDataPoint } from '../types';

interface ReturnsChartProps {
  data: ChartDataPoint[];
  symbol: string;
}

const ReturnsChart: React.FC<ReturnsChartProps> = ({ data, symbol }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-2xl border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <TrendingUp className="w-6 h-6" />
        Historical Returns - {symbol}
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="date"
            stroke="#fff"
            tick={{ fill: '#fff' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            stroke="#fff"
            tick={{ fill: '#fff' }}
            label={{
              value: 'Return (%)',
              angle: -90,
              position: 'insideLeft',
              fill: '#fff',
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend wrapperStyle={{ color: '#fff' }} />
          <Line
            type="monotone"
            dataKey="return"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 3 }}
            activeDot={{ r: 6 }}
            name="Daily Return (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReturnsChart;
