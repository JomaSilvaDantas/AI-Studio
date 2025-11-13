import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ResearchTool from './components/ResearchTool';
import NewsFeed from './components/NewsFeed';
import Heatmap from './components/Heatmap';
import { type View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = useCallback(() => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'heatmap':
        return <Heatmap />;
      case 'research':
        return <ResearchTool />;
      case 'news':
        return <NewsFeed />;
      default:
        return <Dashboard />;
    }
  }, [currentView]);

  return (
    <div className="min-h-screen bg-light-gray font-sans text-dark-text">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;