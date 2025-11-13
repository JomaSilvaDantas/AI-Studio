import React from 'react';
import { type View } from '../types';
import { LogoIcon, ProfileIcon } from './icons/Icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItems: { id: View; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'heatmap', label: 'Market Heatmap' },
    { id: 'research', label: 'AI Research' },
    { id: 'news', label: 'Market News' },
  ];

  return (
    <header className="bg-secondary-blue shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <LogoIcon className="h-8 w-auto text-primary-red" />
            <span className="text-white font-bold text-xl hidden sm:block">QuantumLeap</span>
          </div>
          <nav className="hidden md:flex md:space-x-4 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ease-in-out
                  ${currentView === item.id 
                    ? 'bg-primary-red text-white' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center">
            <button className="p-2 rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary-blue focus:ring-white">
              <ProfileIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <nav className="md:hidden bg-secondary-blue/80 backdrop-blur-sm">
        <div className="flex justify-around px-2 pt-2 pb-3 space-x-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full px-3 py-2 rounded-md text-center text-sm font-medium transition-colors duration-200 ease-in-out
                  ${currentView === item.id 
                    ? 'bg-primary-red text-white' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {item.label}
              </button>
            ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;