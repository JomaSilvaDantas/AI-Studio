import React from 'react';
import Card from './shared/Card';
import PortfolioChart from './PortfolioChart';
import { ChartIcon, DollarIcon, UpTrendIcon } from './icons/Icons';

const Dashboard: React.FC = () => {
    const portfolioValue = "$1,250,430.88";
    const dailyChange = "+1.25%";
    const topPerformer = { name: "NVIDIA Corp (NVDA)", change: "+5.8%" };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-text">Welcome, Investor</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
            <div className="flex items-center space-x-4">
                <div className="bg-secondary-blue/10 p-3 rounded-full">
                    <DollarIcon className="h-6 w-6 text-secondary-blue"/>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Total Portfolio Value</p>
                    <p className="text-2xl font-bold text-dark-text">{portfolioValue}</p>
                </div>
            </div>
        </Card>
        <Card>
            <div className="flex items-center space-x-4">
                <div className="bg-green-500/10 p-3 rounded-full">
                    <UpTrendIcon className="h-6 w-6 text-green-600"/>
                </div>
                <div>
                    <p className="text-sm text-gray-500">24h Change</p>
                    <p className="text-2xl font-bold text-green-600">{dailyChange}</p>
                </div>
            </div>
        </Card>
        <Card>
            <div className="flex items-center space-x-4">
                <div className="bg-accent-orange/10 p-3 rounded-full">
                     <ChartIcon className="h-6 w-6 text-accent-orange"/>
                </div>
                <div>
                    <p className="text-sm text-gray-500">Top Performer (24h)</p>
                    <p className="text-lg font-bold text-dark-text">{topPerformer.name} <span className="text-green-600">{topPerformer.change}</span></p>
                </div>
            </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4 text-dark-text">Portfolio Performance (YTD)</h2>
        <div className="h-80 w-full">
            <PortfolioChart />
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
