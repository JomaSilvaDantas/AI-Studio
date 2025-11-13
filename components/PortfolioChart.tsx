import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { type PortfolioDataPoint } from '../types';

const mockData: PortfolioDataPoint[] = [
  { name: 'Jan', value: 980000 },
  { name: 'Feb', value: 1010000 },
  { name: 'Mar', value: 990000 },
  { name: 'Apr', value: 1050000 },
  { name: 'May', value: 1100000 },
  { name: 'Jun', value: 1150000 },
  { name: 'Jul', value: 1210000 },
  { name: 'Aug', value: 1250000 },
];

const PortfolioChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={mockData}
        margin={{
          top: 10,
          right: 30,
          left: 20,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" stroke="#6b7280" />
        <YAxis 
            stroke="#6b7280" 
            tickFormatter={(value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(value as number)}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            border: '1px solid #e0e0e0',
            borderRadius: '0.5rem',
          }}
          formatter={(value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value as number)}
        />
        <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#002D56" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#002D56" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke="#002D56" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default PortfolioChart;
