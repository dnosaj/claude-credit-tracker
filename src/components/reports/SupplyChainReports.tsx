import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import { Truck, Package, Zap, Factory, FileText, Download, Share, AlertCircle } from 'lucide-react';
import { mockSupplyChainData } from '../../data/mockData';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'];

export const SupplyChainReports: React.FC = () => {

  const totalEmissions = mockSupplyChainData.reduce((sum, item) => sum + item.emissions, 0);

  const pieChartData = mockSupplyChainData.map((item, index) => ({
    ...item,
    color: COLORS[index % COLORS.length]
  }));

  const emissionsTrendData = [
    { month: 'Jan', transportation: 820, processing: 650, packaging: 510, storage: 310, other: 180 },
    { month: 'Feb', transportation: 850, processing: 630, packaging: 490, storage: 290, other: 160 },
    { month: 'Mar', transportation: 830, processing: 620, packaging: 480, storage: 285, other: 165 },
    { month: 'Apr', transportation: 870, processing: 610, packaging: 470, storage: 295, other: 155 },
    { month: 'May', transportation: 850, processing: 625, packaging: 485, storage: 290, other: 160 },
    { month: 'Jun', transportation: 840, processing: 615, packaging: 475, storage: 288, other: 158 }
  ];

  const suppliersData = [
    {
      name: 'GreenTrans Logistics',
      category: 'Transportation',
      score: 85,
      emissions: 320,
      certifications: ['ISO 14001', 'SmartWay'],
      improvements: ['Electric fleet pilot', 'Route optimization']
    },
    {
      name: 'EcoProcess Mills',
      category: 'Processing',
      score: 78,
      emissions: 280,
      certifications: ['LEED Gold', 'Energy Star'],
      improvements: ['Solar installation', 'Waste heat recovery']
    },
    {
      name: 'Sustainable Packaging Co',
      category: 'Packaging',
      score: 92,
      emissions: 180,
      certifications: ['FSC Certified', 'Cradle to Cradle'],
      improvements: ['100% recycled content', 'Compostable options']
    },
    {
      name: 'ColdStore Solutions',
      category: 'Storage',
      score: 73,
      emissions: 150,
      certifications: ['ENERGY STAR'],
      improvements: ['LED lighting', 'Smart temperature control']
    }
  ];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      Transportation: <Truck className="w-5 h-5" />,
      Processing: <Factory className="w-5 h-5" />,
      Packaging: <Package className="w-5 h-5" />,
      Storage: <Zap className="w-5 h-5" />,
      Other: <AlertCircle className="w-5 h-5" />
    };
    return icons[category] || <AlertCircle className="w-5 h-5" />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-2">
                <Truck className="w-6 h-6 mr-3" />
                <h2 className="text-2xl font-bold">Supply Chain Sustainability</h2>
              </div>
              <p className="text-orange-100 mb-4">
                Track and optimize emissions across your entire supply chain
              </p>
              <div className="flex items-center space-x-6">
                <div>
                  <span className="text-3xl font-bold">{totalEmissions.toLocaleString()}</span>
                  <span className="text-lg ml-1">tCO₂e</span>
                  <p className="text-sm text-orange-100">Total annual emissions</p>
                </div>
                <div>
                  <span className="text-3xl font-bold">-12.3%</span>
                  <p className="text-sm text-orange-100">vs last year</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Emissions by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="emissions"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`${value} tCO₂e`, 'Emissions']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieChartData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">
                    {item.category} ({item.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Emissions Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={emissionsTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="transportation" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="processing" stroke="#f97316" strokeWidth={2} />
                <Line type="monotone" dataKey="packaging" stroke="#eab308" strokeWidth={2} />
                <Line type="monotone" dataKey="storage" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="other" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Supplier Sustainability Scorecards</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {suppliersData.map((supplier, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-gray-100 rounded-lg mr-3">
                      {getCategoryIcon(supplier.category)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{supplier.name}</h4>
                      <p className="text-sm text-gray-600">{supplier.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(supplier.score)}`}>
                        {supplier.score}/100
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Sustainability Score</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900">{supplier.emissions}</p>
                      <p className="text-xs text-gray-500">tCO₂e/year</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Certifications</h5>
                    <div className="flex flex-wrap gap-2">
                      {supplier.certifications.map((cert, certIndex) => (
                        <Badge key={certIndex} variant="success" size="sm">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Recent Improvements</h5>
                    <ul className="space-y-1">
                      {supplier.improvements.map((improvement, impIndex) => (
                        <li key={impIndex} className="text-sm text-gray-600 flex items-center">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2" />
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Optimization Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSupplyChainData.slice(0, 3).map((item, index) => (
                <div key={index} className="border-l-4 border-primary-500 pl-4">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {item.category} Optimization
                  </h4>
                  <ul className="space-y-1">
                    {item.recommendations.map((rec, recIndex) => (
                      <li key={recIndex} className="text-sm text-gray-600 flex items-start">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2 mt-1.5" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2">
                    <Badge variant="info" size="sm">
                      Potential: -{Math.floor(item.emissions * 0.15)} tCO₂e
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance & Reporting</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <FileText className="w-5 h-5 text-green-600 mr-2" />
                  <h4 className="font-semibold text-green-800">GHG Protocol Compliance</h4>
                </div>
                <p className="text-sm text-green-700 mb-2">
                  Supply chain emissions tracking meets Scope 3 requirements
                </p>
                <Badge variant="success" size="sm">Compliant</Badge>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <FileText className="w-5 h-5 text-blue-600 mr-2" />
                  <h4 className="font-semibold text-blue-800">CDP Supply Chain</h4>
                </div>
                <p className="text-sm text-blue-700 mb-2">
                  Data ready for CDP supply chain reporting
                </p>
                <Badge variant="info" size="sm">Ready to Submit</Badge>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <FileText className="w-5 h-5 text-yellow-600 mr-2" />
                  <h4 className="font-semibold text-yellow-800">TCFD Alignment</h4>
                </div>
                <p className="text-sm text-yellow-700 mb-2">
                  Climate risk assessment in progress
                </p>
                <Badge variant="warning" size="sm">In Progress</Badge>
              </div>

              <div className="mt-4">
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Generate Compliance Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};