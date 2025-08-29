import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Calculator, Leaf, TrendingDown, TrendingUp, Info } from 'lucide-react';
import { mockPractices, type PracticeData } from '../../data/mockData';

interface CarbonImpact {
  current: number;
  potential: number;
  reduction: number;
  costSavings: number;
}

export const CarbonCalculator: React.FC = () => {
  const [selectedPractices, setSelectedPractices] = useState<PracticeData[]>(
    mockPractices.filter(p => p.implemented)
  );
  const [potentialPractices, setPotentialPractices] = useState<PracticeData[]>(
    mockPractices.filter(p => !p.implemented)
  );

  const calculateImpact = (): CarbonImpact => {
    const currentImpact = selectedPractices.reduce((sum, p) => sum + p.carbonImpact, 0);
    const potentialImpact = currentImpact + potentialPractices.reduce((sum, p) => sum + p.carbonImpact, 0);
    const reduction = ((potentialImpact - currentImpact) / currentImpact) * 100;
    const costSavings = potentialPractices.reduce((sum, p) => sum + Math.abs(p.costImpact), 0);

    return {
      current: currentImpact,
      potential: potentialImpact,
      reduction: reduction,
      costSavings: costSavings
    };
  };

  const impact = calculateImpact();

  const togglePractice = (practice: PracticeData, isSelected: boolean) => {
    if (isSelected) {
      setSelectedPractices(prev => prev.filter(p => p.id !== practice.id));
      setPotentialPractices(prev => [...prev, practice]);
    } else {
      setPotentialPractices(prev => prev.filter(p => p.id !== practice.id));
      setSelectedPractices(prev => [...prev, practice]);
    }
  };

  const PracticeCard: React.FC<{ practice: PracticeData; isSelected: boolean }> = ({ 
    practice, 
    isSelected 
  }) => (
    <Card 
      className={`cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : 'hover:shadow-md'
      }`}
      onClick={() => togglePractice(practice, isSelected)}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-medium text-gray-900">{practice.name}</h4>
          <Badge variant={isSelected ? 'success' : 'default'} size="sm">
            {practice.category}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 mb-3">{practice.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm">
            <Leaf className="w-4 h-4 text-primary-600 mr-1" />
            <span className="text-primary-600 font-medium">
              +{practice.carbonImpact.toFixed(1)} tCO₂e/year
            </span>
          </div>
          <div className={`flex items-center text-sm ${
            practice.costImpact < 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {practice.costImpact < 0 ? 
              <TrendingDown className="w-4 h-4 mr-1" /> : 
              <TrendingUp className="w-4 h-4 mr-1" />
            }
            <span className="font-medium">
              {practice.costImpact < 0 ? '-' : '+'}${Math.abs(practice.costImpact).toLocaleString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <Calculator className="w-6 h-6 mr-3" />
            <h2 className="text-2xl font-bold">Carbon Footprint Calculator</h2>
          </div>
          <p className="text-primary-100 mb-6">
            Select farming practices to calculate your carbon impact and potential revenue from carbon credits.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Current Impact</h3>
              <p className="text-2xl font-bold">{impact.current.toFixed(1)} tCO₂e</p>
              <p className="text-sm text-primary-100">per year sequestered</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Potential Impact</h3>
              <p className="text-2xl font-bold">{impact.potential.toFixed(1)} tCO₂e</p>
              <p className="text-sm text-primary-100">with all practices</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-semibold mb-2">Cost Savings</h3>
              <p className="text-2xl font-bold">${impact.costSavings.toLocaleString()}</p>
              <p className="text-sm text-primary-100">potential annual savings</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-primary-600">Current Practices</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedPractices.length > 0 ? (
                <div className="space-y-4">
                  {selectedPractices.map(practice => (
                    <PracticeCard 
                      key={practice.id} 
                      practice={practice} 
                      isSelected={true} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Leaf className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No practices selected yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary-600">Available Practices</CardTitle>
            </CardHeader>
            <CardContent>
              {potentialPractices.length > 0 ? (
                <div className="space-y-4">
                  {potentialPractices.map(practice => (
                    <PracticeCard 
                      key={practice.id} 
                      practice={practice} 
                      isSelected={false} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Info className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>All available practices are implemented</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Impact Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-semibold text-gray-900 mb-4">Recommendations</h4>
            <div className="space-y-3">
              {potentialPractices.slice(0, 3).map((practice, index) => (
                <div key={practice.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{practice.name}</p>
                    <p className="text-sm text-gray-600">{practice.description}</p>
                  </div>
                  <Badge variant="info" size="sm">
                    Priority {index + 1}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};