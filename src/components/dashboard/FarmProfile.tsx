import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Edit3, MapPin, Crop, Square } from 'lucide-react';
import { mockFarmData } from '../../data/mockData';

export const FarmProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [farmData, setFarmData] = useState(mockFarmData);

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to an API
  };

  return (
    <Card className="mb-6">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Farm Profile</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={handleEdit}
          className="flex items-center"
        >
          <Edit3 className="w-4 h-4 mr-2" />
          {isEditing ? 'Cancel' : 'Edit'}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Farm Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={farmData.name}
                  onChange={(e) => setFarmData({ ...farmData, name: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <p className="text-lg font-semibold text-gray-900">{farmData.name}</p>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{farmData.location}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Square className="w-4 h-4 mr-1" />
                <span className="text-sm">{farmData.acres.toLocaleString()} acres</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Crops
              </label>
              <div className="flex flex-wrap gap-2">
                {farmData.primaryCrops.map((crop, index) => (
                  <Badge key={index} variant="success">
                    <Crop className="w-3 h-3 mr-1" />
                    {crop}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Sustainability Summary</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary-600">
                    {farmData.carbonCreditsEarned.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Carbon Credits</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    ${farmData.estimatedRevenue.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Est. Revenue</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary-600">
                    {farmData.carbonFootprintReduction}%
                  </p>
                  <p className="text-sm text-gray-600">CO₂ Reduction</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary-600">
                    {farmData.sustainablePractices}
                  </p>
                  <p className="text-sm text-gray-600">Active Practices</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};