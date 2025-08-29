import React from 'react';
import { HeroMetrics } from './HeroMetrics';
import { CarbonPriceTicker } from './CarbonPriceTicker';
import { CarbonTrendsChart } from './CarbonTrendsChart';
import { FarmProfile } from './FarmProfile';
import { WeatherWidget } from './WeatherWidget';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <HeroMetrics />
      <CarbonPriceTicker />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CarbonTrendsChart />
        </div>
        <div>
          <WeatherWidget />
        </div>
      </div>
      <FarmProfile />
    </div>
  );
};