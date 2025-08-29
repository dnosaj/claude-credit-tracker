import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { mockCarbonPrices } from '../../data/mockData';

export const CarbonPriceTicker: React.FC = () => {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
          Live Carbon Credit Prices
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockCarbonPrices.map((price) => (
            <div key={price.marketplace} className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-1">{price.marketplace}</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl font-bold text-gray-900">
                  ${price.price.toFixed(2)}
                </span>
                <Badge 
                  variant={price.change >= 0 ? 'success' : 'error'}
                  size="sm"
                  className="flex items-center"
                >
                  {price.change >= 0 ? 
                    <TrendingUp className="w-3 h-3 mr-1" /> : 
                    <TrendingDown className="w-3 h-3 mr-1" />
                  }
                  {price.change >= 0 ? '+' : ''}{price.change.toFixed(1)}%
                </Badge>
              </div>
              <p className="text-sm text-gray-500">
                Vol: {price.volume.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};