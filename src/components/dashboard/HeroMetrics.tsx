import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, DollarSign, Leaf, Target } from 'lucide-react';
import { mockFarmData } from '../../data/mockData';

const MetricCard: React.FC<{
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: React.ReactNode;
  color: string;
}> = ({ title, value, change, changeType, icon, color }) => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <div className="flex items-center mt-2">
          <Badge 
            variant={changeType === 'positive' ? 'success' : 'error'} 
            size="sm"
            className="mr-2"
          >
            {change}
          </Badge>
          <span className="text-sm text-gray-500">vs last month</span>
        </div>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        {icon}
      </div>
    </div>
  </Card>
);

export const HeroMetrics: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <MetricCard
        title="Total Carbon Credits (YTD)"
        value={mockFarmData.carbonCreditsEarned.toLocaleString()}
        change="+12.5%"
        changeType="positive"
        icon={<Leaf className="w-6 h-6 text-primary-600" />}
        color="bg-primary-50"
      />
      
      <MetricCard
        title="Estimated Revenue"
        value={`$${mockFarmData.estimatedRevenue.toLocaleString()}`}
        change="+8.2%"
        changeType="positive"
        icon={<DollarSign className="w-6 h-6 text-green-600" />}
        color="bg-green-50"
      />
      
      <MetricCard
        title="Carbon Footprint Reduction"
        value={`${mockFarmData.carbonFootprintReduction}%`}
        change="+2.1%"
        changeType="positive"
        icon={<TrendingUp className="w-6 h-6 text-secondary-600" />}
        color="bg-secondary-50"
      />
      
      <MetricCard
        title="Active Sustainable Practices"
        value={mockFarmData.sustainablePractices.toString()}
        change="+1"
        changeType="positive"
        icon={<Target className="w-6 h-6 text-primary-600" />}
        color="bg-primary-50"
      />
    </div>
  );
};