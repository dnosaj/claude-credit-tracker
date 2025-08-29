import React, { useState } from 'react';
import { Dashboard } from './dashboard/Dashboard';
import { CarbonCalculator } from './calculator/CarbonCalculator';
import { RegenerativeScoring } from './scoring/RegenerativeScoring';
import { RevenueEstimator } from './revenue/RevenueEstimator';
import { SupplyChainReports } from './reports/SupplyChainReports';
import { 
  LayoutDashboard, 
  Calculator, 
  Target, 
  DollarSign, 
  Truck, 
  Leaf,
  Menu,
  X
} from 'lucide-react';
import { clsx } from 'clsx';

type TabType = 'dashboard' | 'calculator' | 'scoring' | 'revenue' | 'reports';

const tabs = [
  { id: 'dashboard' as TabType, name: 'Dashboard', icon: LayoutDashboard },
  { id: 'calculator' as TabType, name: 'Carbon Calculator', icon: Calculator },
  { id: 'scoring' as TabType, name: 'Regenerative Scoring', icon: Target },
  { id: 'revenue' as TabType, name: 'Revenue Estimator', icon: DollarSign },
  { id: 'reports' as TabType, name: 'Supply Chain', icon: Truck },
];

export const Layout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'calculator':
        return <CarbonCalculator />;
      case 'scoring':
        return <RegenerativeScoring />;
      case 'revenue':
        return <RevenueEstimator />;
      case 'reports':
        return <SupplyChainReports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center ml-4 lg:ml-0">
                <div className="p-2 bg-primary-500 rounded-lg mr-3">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    AgTech Carbon Credit Tracker
                  </h1>
                  <p className="text-sm text-gray-500 hidden sm:block">
                    Agricultural Sustainability Platform
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                Live Market Data
              </div>
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                GV
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={clsx(
          'fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}>
          <div className="flex flex-col h-full pt-16 lg:pt-0">
            <nav className="flex-1 px-4 py-6 space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={clsx(
                      'w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200',
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    )}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
            
            <div className="p-4 border-t border-gray-200">
              <div className="bg-gradient-to-r from-primary-500 to-green-500 p-4 rounded-lg text-white">
                <h3 className="font-semibold mb-1">Sustainability Score</h3>
                <div className="flex items-center">
                  <span className="text-2xl font-bold mr-2">74</span>
                  <span className="text-sm opacity-90">/100</span>
                </div>
                <p className="text-xs opacity-75 mt-1">Keep up the great work!</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-10 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};