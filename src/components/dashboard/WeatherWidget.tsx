import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Cloud, Droplets, Wind, Thermometer, AlertTriangle } from 'lucide-react';
import { mockWeatherData } from '../../data/mockData';

export const WeatherWidget: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Cloud className="w-5 h-5 mr-2 text-secondary-600" />
          Weather & Climate Impact
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Thermometer className="w-4 h-4 text-orange-500 mr-1" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{mockWeatherData.temperature}°F</p>
            <p className="text-sm text-gray-500">Temperature</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Droplets className="w-4 h-4 text-blue-500 mr-1" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{mockWeatherData.humidity}%</p>
            <p className="text-sm text-gray-500">Humidity</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Wind className="w-4 h-4 text-gray-500 mr-1" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{mockWeatherData.windSpeed} mph</p>
            <p className="text-sm text-gray-500">Wind Speed</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Droplets className="w-4 h-4 text-blue-600 mr-1" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{mockWeatherData.precipitation}"</p>
            <p className="text-sm text-gray-500">Precipitation</p>
          </div>
        </div>

        <div className="bg-secondary-50 p-3 rounded-lg mb-4">
          <p className="text-sm font-medium text-secondary-800 mb-1">Current Conditions</p>
          <p className="text-secondary-700">{mockWeatherData.conditions}</p>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium text-gray-900 flex items-center">
            <AlertTriangle className="w-4 h-4 text-primary-600 mr-2" />
            Climate Impact Alerts
          </h4>
          {mockWeatherData.alerts.map((alert, index) => (
            <Badge key={index} variant="success" className="mr-2 mb-2">
              {alert}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};