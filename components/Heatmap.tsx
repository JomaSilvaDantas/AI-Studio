import React, { useState, useEffect } from 'react';
import { getStoxx600HeatmapData } from '../services/geminiService';
import { type IndustryData, type StockData, type PerformancePeriod } from '../types';
import Card from './shared/Card';

const getPerformanceColor = (performance: number): string => {
  const textClass = 'text-white';
  if (performance > 2) return `bg-green-700 ${textClass}`;
  if (performance > 0.5) return `bg-green-600 ${textClass}`;
  if (performance > 0) return `bg-green-400 text-black`;
  if (performance < -2) return `bg-red-700 ${textClass}`;
  if (performance < -0.5) return `bg-red-600 ${textClass}`;
  if (performance < 0) return `bg-red-400 ${textClass}`;
  return 'bg-gray-400 text-white';
};

const StockCell: React.FC<{ stock: StockData }> = ({ stock }) => {
  return (
    <div className="relative group flex flex-col justify-center items-center p-2 rounded-lg h-24 text-center transition-transform duration-200 hover:scale-105 hover:z-10">
      <div className={`absolute inset-0 rounded-lg ${getPerformanceColor(stock.performance).split(' ')[0]}`}></div>
      <div className={`relative z-10 font-bold text-sm tracking-wide ${getPerformanceColor(stock.performance).split(' ')[1]}`}>{stock.ticker}</div>
      <div className={`relative z-10 text-xs font-medium ${getPerformanceColor(stock.performance).split(' ')[1]}`}>
        {stock.performance > 0 ? '+' : ''}{stock.performance.toFixed(2)}%
      </div>
      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max max-w-xs p-3 bg-dark-text text-white text-sm rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
        <p className="font-bold">{stock.companyName}</p>
        <p>Market Cap: ${stock.marketCap.toLocaleString()}B</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-b-8 border-b-dark-text"></div>
      </div>
    </div>
  );
};

const Heatmap: React.FC = () => {
  const [heatmapData, setHeatmapData] = useState<IndustryData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<PerformancePeriod>('daily');

  const calculateWeightedPerformance = (stocks: StockData[]): number => {
    const totalMarketCap = stocks.reduce((sum, stock) => sum + stock.marketCap, 0);
    if (totalMarketCap === 0) return 0;
    const weightedSum = stocks.reduce((sum, stock) => sum + stock.performance * stock.marketCap, 0);
    return weightedSum / totalMarketCap;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getStoxx600HeatmapData(period);
        if (data.length === 0) {
          setError("Could not fetch heatmap data. The API might be busy or returned no data. Please try again later.");
        } else {
          const sortedData = data.sort((a, b) => {
            const weightedPerfA = calculateWeightedPerformance(a.stocks);
            const weightedPerfB = calculateWeightedPerformance(b.stocks);
            return weightedPerfB - weightedPerfA;
          });
          setHeatmapData(sortedData);
        }
      } catch (err) {
        setError("An unexpected error occurred while fetching data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [period]);

  const renderSkeleton = () => (
    <div className="space-y-6">
      {[1, 2, 3].map(i => (
        <Card key={i} className="animate-pulse">
          <div className="h-7 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {Array.from({ length: 6 }).map((_, j) => (
              <div key={j} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
  
  const performancePeriods: { id: PerformancePeriod; label: string }[] = [
    { id: 'daily', label: 'Daily' },
    { id: 'monthly', label: 'Monthly' },
    { id: '6-monthly', label: '6-Monthly' },
    { id: 'ytd', label: 'YTD' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-text">STOXX 600 Market Heatmap</h1>
      <p className="text-gray-600 -mt-4">Visualizing performance of top European stocks by industry.</p>
      
      <Card className="!p-2">
        <div className="flex flex-wrap items-center gap-2">
          {performancePeriods.map(p => (
            <button
              key={p.id}
              onClick={() => setPeriod(p.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ease-in-out
                ${period === p.id 
                  ? 'bg-secondary-blue text-white shadow' 
                  : 'text-gray-600 hover:bg-gray-200'
                }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </Card>
      
      {loading && renderSkeleton()}

      {error && (
        <Card>
          <p className="text-center text-primary-red">{error}</p>
        </Card>
      )}

      {!loading && !error && (
        <div className="space-y-6">
          {heatmapData.map((industry) => {
            const weightedPerf = calculateWeightedPerformance(industry.stocks);
            const perfColor = weightedPerf > 0 ? 'text-green-600' : weightedPerf < 0 ? 'text-red-600' : 'text-gray-500';

            return (
              <Card key={industry.name}>
                <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                  <h2 className="text-xl font-bold text-secondary-blue">{industry.name}</h2>
                  <div className={`text-lg font-bold p-2 rounded-md ${weightedPerf > 0 ? 'bg-green-100' : weightedPerf < 0 ? 'bg-red-100' : 'bg-gray-100'}`}>
                      <span className={perfColor}>
                          {weightedPerf > 0 ? '+' : ''}{weightedPerf.toFixed(2)}%
                      </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                  {industry.stocks.map((stock) => (
                    <StockCell key={stock.ticker} stock={stock} />
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Heatmap;