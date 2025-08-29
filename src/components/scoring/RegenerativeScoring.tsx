import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { Target, Award, TrendingUp, Leaf, Droplets, Sprout, TreePine } from 'lucide-react';
import { mockScoringMetrics } from '../../data/mockData';

const ScoreCard: React.FC<{
  title: string;
  score: number;
  target: number;
  icon: React.ReactNode;
  color: string;
  description: string;
}> = ({ title, score, target, icon, color, description }) => {
  const percentage = (score / 100) * 100;
  const isAboveTarget = score >= target;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className={`p-2 rounded-lg ${color} mr-3`}>
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
        <Badge variant={isAboveTarget ? 'success' : 'warning'} size="sm">
          {isAboveTarget ? 'On Track' : 'Needs Work'}
        </Badge>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-2xl font-bold text-gray-900">{score}/100</span>
          <span className="text-sm text-gray-500">Target: {target}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              isAboveTarget ? 'bg-primary-500' : 'bg-yellow-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center text-sm">
        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
        <span className="text-green-600">+{Math.floor(score * 0.1)} points this month</span>
      </div>
    </Card>
  );
};

export const RegenerativeScoring: React.FC = () => {
  const [targetScores] = useState({
    soilHealth: 85,
    biodiversity: 75,
    waterConservation: 90,
    carbonSequestration: 80
  });

  const radarData = [
    { subject: 'Soil Health', current: mockScoringMetrics.soilHealth, target: targetScores.soilHealth, fullMark: 100 },
    { subject: 'Biodiversity', current: mockScoringMetrics.biodiversity, target: targetScores.biodiversity, fullMark: 100 },
    { subject: 'Water Conservation', current: mockScoringMetrics.waterConservation, target: targetScores.waterConservation, fullMark: 100 },
    { subject: 'Carbon Sequestration', current: mockScoringMetrics.carbonSequestration, target: targetScores.carbonSequestration, fullMark: 100 },
  ];

  const overallScore = Object.values(mockScoringMetrics).reduce((sum, score) => sum + score, 0) / 4;

  const certificationPaths = [
    {
      name: 'USDA Organic',
      currentProgress: 75,
      requirements: ['Soil health score > 80', 'No synthetic fertilizers', '3-year transition period'],
      status: 'In Progress'
    },
    {
      name: 'Regenerative Organic Certified',
      currentProgress: 45,
      requirements: ['All organic requirements', 'Animal welfare standards', 'Social fairness'],
      status: 'Planning'
    },
    {
      name: 'Carbon Verified',
      currentProgress: 68,
      requirements: ['Carbon sequestration > 70', 'Third-party verification', 'Annual monitoring'],
      status: 'In Progress'
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-primary-500 to-green-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-2">
                <Award className="w-6 h-6 mr-3" />
                <h2 className="text-2xl font-bold">Regenerative Agriculture Score</h2>
              </div>
              <p className="text-primary-100 mb-4">
                Track your sustainability metrics and certification progress
              </p>
              <div className="flex items-center">
                <span className="text-4xl font-bold mr-2">{overallScore.toFixed(0)}</span>
                <div>
                  <span className="text-lg">/ 100</span>
                  <p className="text-sm text-primary-100">Overall Score</p>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <Target className="w-12 h-12" />
              </div>
              <Badge variant="success" className="bg-white/20 text-white">
                Excellent Progress
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ScoreCard
          title="Soil Health"
          score={mockScoringMetrics.soilHealth}
          target={targetScores.soilHealth}
          icon={<Sprout className="w-5 h-5 text-brown-600" />}
          color="bg-yellow-100"
          description="Organic matter & structure"
        />
        
        <ScoreCard
          title="Biodiversity"
          score={mockScoringMetrics.biodiversity}
          target={targetScores.biodiversity}
          icon={<TreePine className="w-5 h-5 text-green-600" />}
          color="bg-green-100"
          description="Species diversity & habitat"
        />
        
        <ScoreCard
          title="Water Conservation"
          score={mockScoringMetrics.waterConservation}
          target={targetScores.waterConservation}
          icon={<Droplets className="w-5 h-5 text-blue-600" />}
          color="bg-blue-100"
          description="Efficiency & retention"
        />
        
        <ScoreCard
          title="Carbon Sequestration"
          score={mockScoringMetrics.carbonSequestration}
          target={targetScores.carbonSequestration}
          icon={<Leaf className="w-5 h-5 text-primary-600" />}
          color="bg-primary-100"
          description="Soil carbon storage"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Radar</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid gridType="polygon" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  className="text-sm"
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]}
                  className="text-xs"
                />
                <Radar
                  name="Current"
                  dataKey="current"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.3}
                  strokeWidth={3}
                />
                <Radar
                  name="Target"
                  dataKey="target"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.1}
                  strokeDasharray="5 5"
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Certification Pathways</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {certificationPaths.map((cert, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{cert.name}</h4>
                    <Badge 
                      variant={cert.status === 'In Progress' ? 'info' : 'default'}
                      size="sm"
                    >
                      {cert.status}
                    </Badge>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm font-medium">{cert.currentProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 bg-primary-500 rounded-full transition-all duration-500"
                        style={{ width: `${cert.currentProgress}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Requirements:</p>
                    <ul className="space-y-1">
                      {cert.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="text-xs text-gray-500 flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Improvement Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Priority Actions</h4>
              <ul className="space-y-2">
                <li className="text-sm text-yellow-700">• Increase pollinator habitats to boost biodiversity score</li>
                <li className="text-sm text-yellow-700">• Implement buffer strips along waterways</li>
                <li className="text-sm text-yellow-700">• Add mycorrhizal inoculants for soil health</li>
              </ul>
            </div>
            
            <div className="bg-primary-50 p-4 rounded-lg">
              <h4 className="font-semibold text-primary-800 mb-2">Next Steps</h4>
              <ul className="space-y-2">
                <li className="text-sm text-primary-700">• Schedule third-party soil testing</li>
                <li className="text-sm text-primary-700">• Plan winter cover crop rotation</li>
                <li className="text-sm text-primary-700">• Research carbon credit verification</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};