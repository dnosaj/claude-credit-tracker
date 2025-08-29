import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, Target, Globe, Zap } from 'lucide-react';
import { mockCarbonPrices } from '../../data/mockData';

interface ScenarioData {
  name: string;
  carbonCredits: number;
  revenue: number;
  practices: string[];
  timeframe: string;
}

export const RevenueEstimator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<string>('current');
  const [investmentAmount, setInvestmentAmount] = useState<number>(50000);

  const scenarios: ScenarioData[] = [
    {
      name: 'Current Practices',
      carbonCredits: 2847,
      revenue: 142350,
      practices: ['No-till farming', 'Cover crops', 'Crop rotation'],
      timeframe: '12 months'
    },
    {
      name: 'Enhanced Regenerative',
      carbonCredits: 4200,
      revenue: 210000,
      practices: ['All current', 'Precision fertilization', 'Livestock integration', 'Agroforestry'],
      timeframe: '18 months'
    },
    {
      name: 'Maximum Impact',
      carbonCredits: 5800,
      revenue: 290000,
      practices: ['All enhanced', 'Biochar application', 'Wetland restoration', 'Solar integration'],
      timeframe: '24 months'
    }
  ];

  const projectionData = [
    { year: 'Year 1', current: 142, enhanced: 180, maximum: 220 },
    { year: 'Year 2', current: 148, enhanced: 210, maximum: 290 },
    { year: 'Year 3', current: 155, enhanced: 245, maximum: 380 },
    { year: 'Year 4', current: 162, enhanced: 285, maximum: 480 },
    { year: 'Year 5', current: 170, enhanced: 330, maximum: 590 },
  ];

  const roiData = scenarios.map(scenario => ({
    scenario: scenario.name.replace(' Practices', '').replace(' Impact', ''),
    investment: investmentAmount * (scenario.name === 'Current Practices' ? 0 : 
                 scenario.name === 'Enhanced Regenerative' ? 0.6 : 1),
    returns: scenario.revenue,
    roi: ((scenario.revenue - (investmentAmount * (scenario.name === 'Current Practices' ? 0 : 
          scenario.name === 'Enhanced Regenerative' ? 0.6 : 1))) / 
          (investmentAmount * (scenario.name === 'Current Practices' ? 1 : 
           scenario.name === 'Enhanced Regenerative' ? 0.6 : 1))) * 100
  }));

  const currentPrice = mockCarbonPrices.find(p => p.marketplace === 'Verra VCS')?.price || 12.45;

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <DollarSign className="w-6 h-6 mr-3" />
            <h2 className="text-2xl font-bold">Carbon Credit Revenue Estimator</h2>
          </div>
          <p className="text-green-100 mb-6">
            Model different scenarios and track market opportunities for carbon credit monetization.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Current Market Price</h3>
              <p className="text-3xl font-bold">${currentPrice}</p>
              <p className="text-sm text-green-100">per tCO₂e credit</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">5-Year Projection</h3>
              <p className="text-3xl font-bold">$18.50</p>
              <p className="text-sm text-green-100">estimated price growth</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Market Opportunity</h3>
              <p className="text-3xl font-bold">$2.1M+</p>
              <p className="text-sm text-green-100">potential lifetime value</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {scenarios.map((scenario, index) => (
          <Card 
            key={index}
            className={`cursor-pointer transition-all duration-200 ${
              selectedScenario === scenario.name.toLowerCase().replace(' ', '') 
                ? 'ring-2 ring-primary-500 bg-primary-50' 
                : 'hover:shadow-lg'
            }`}
            onClick={() => setSelectedScenario(scenario.name.toLowerCase().replace(' ', ''))}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-900">{scenario.name}</h3>
                <Badge 
                  variant={index === 0 ? 'default' : index === 1 ? 'info' : 'success'}
                  size="sm"
                >
                  {scenario.timeframe}
                </Badge>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Annual Carbon Credits</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {scenario.carbonCredits.toLocaleString()}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600">Estimated Annual Revenue</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${scenario.revenue.toLocaleString()}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-2">Key Practices</p>
                  <div className="space-y-1">
                    {scenario.practices.slice(0, 3).map((practice, pIndex) => (
                      <div key={pIndex} className="text-xs text-gray-500 flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2" />
                        {practice}
                      </div>
                    ))}
                    {scenario.practices.length > 3 && (
                      <div className="text-xs text-gray-400">
                        +{scenario.practices.length - 3} more practices
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>5-Year Revenue Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip 
                  formatter={(value: number) => [`$${value}K`, '']}
                  labelFormatter={(label) => `Revenue in ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="#6b7280"
                  strokeWidth={2}
                  dot={{ fill: '#6b7280', strokeWidth: 2, r: 4 }}
                  name="Current Practices"
                />
                <Line
                  type="monotone"
                  dataKey="enhanced"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  name="Enhanced Regenerative"
                />
                <Line
                  type="monotone"
                  dataKey="maximum"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  name="Maximum Impact"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ROI Calculator</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Investment Amount
              </label>
              <div className="flex items-center">
                <span className="text-gray-500 mr-2">$</span>
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="50000"
                />
              </div>
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={roiData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="scenario" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    name === 'roi' ? `${value.toFixed(1)}%` : `$${value.toLocaleString()}`,
                    name === 'roi' ? 'ROI' : name === 'investment' ? 'Investment' : 'Returns'
                  ]}
                />
                <Bar dataKey="investment" fill="#ef4444" name="investment" />
                <Bar dataKey="returns" fill="#22c55e" name="returns" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Market Analysis & Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {mockCarbonPrices.map((market) => (
              <div key={market.marketplace} className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">{market.marketplace}</h4>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xl font-bold">${market.price}</span>
                  <Badge variant={market.change > 0 ? 'success' : 'error'} size="sm">
                    {market.change > 0 ? '+' : ''}{market.change}%
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">Vol: {market.volume.toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Globe className="w-5 h-5 text-blue-600 mr-2" />
                <h4 className="font-semibold text-blue-800">Market Outlook</h4>
              </div>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Demand increasing 15-25% annually</li>
                <li>• Corporate ESG commitments driving growth</li>
                <li>• New regulations expanding markets</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Target className="w-5 h-5 text-green-600 mr-2" />
                <h4 className="font-semibold text-green-800">Opportunities</h4>
              </div>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Premium prices for verified credits</li>
                <li>• Long-term contracts available</li>
                <li>• Co-benefits increase value</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Zap className="w-5 h-5 text-yellow-600 mr-2" />
                <h4 className="font-semibold text-yellow-800">Action Items</h4>
              </div>
              <ul className="space-y-1 text-sm text-yellow-700">
                <li>• Register with verification body</li>
                <li>• Establish baseline measurements</li>
                <li>• Explore forward contracts</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};