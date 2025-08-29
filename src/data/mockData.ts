export interface FarmData {
  id: string;
  name: string;
  acres: number;
  location: string;
  primaryCrops: string[];
  carbonCreditsEarned: number;
  estimatedRevenue: number;
  carbonFootprintReduction: number;
  sustainablePractices: number;
}

export interface CarbonCreditPrice {
  marketplace: string;
  price: number;
  change: number;
  volume: number;
}

export interface PracticeData {
  id: string;
  name: string;
  category: string;
  carbonImpact: number;
  costImpact: number;
  description: string;
  implemented: boolean;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  conditions: string;
  alerts: string[];
}

export interface MonthlyData {
  month: string;
  carbonCredits: number;
  revenue: number;
  footprintReduction: number;
}

export interface ScoringMetrics {
  soilHealth: number;
  biodiversity: number;
  waterConservation: number;
  carbonSequestration: number;
}

export interface SupplyChainData {
  category: string;
  emissions: number;
  percentage: number;
  recommendations: string[];
}

export const mockFarmData: FarmData = {
  id: "farm-001",
  name: "Green Valley Organic Farm",
  acres: 1250,
  location: "Iowa, USA",
  primaryCrops: ["Corn", "Soybeans", "Cover Crops"],
  carbonCreditsEarned: 2847,
  estimatedRevenue: 142350,
  carbonFootprintReduction: 23.5,
  sustainablePractices: 8
};

export const mockCarbonPrices: CarbonCreditPrice[] = [
  { marketplace: "Verra VCS", price: 12.45, change: 2.3, volume: 15420 },
  { marketplace: "Gold Standard", price: 15.20, change: -1.2, volume: 8930 },
  { marketplace: "Climate Action Reserve", price: 11.80, change: 0.8, volume: 12100 },
  { marketplace: "American Carbon Registry", price: 13.90, change: 1.5, volume: 6750 }
];

export const mockPractices: PracticeData[] = [
  {
    id: "practice-001",
    name: "No-Till Farming",
    category: "Tillage",
    carbonImpact: 0.8,
    costImpact: -1200,
    description: "Eliminates soil disturbance, preserving soil carbon",
    implemented: true
  },
  {
    id: "practice-002",
    name: "Cover Crops",
    category: "Soil Management",
    carbonImpact: 1.2,
    costImpact: -800,
    description: "Plants grown to protect and improve soil between seasons",
    implemented: true
  },
  {
    id: "practice-003",
    name: "Precision Fertilizer Application",
    category: "Fertilization",
    carbonImpact: 0.6,
    costImpact: -2100,
    description: "GPS-guided application reduces nitrogen use and emissions",
    implemented: false
  },
  {
    id: "practice-004",
    name: "Crop Rotation",
    category: "Crop Management",
    carbonImpact: 0.4,
    costImpact: 500,
    description: "Rotating between different crop types improves soil health",
    implemented: true
  },
  {
    id: "practice-005",
    name: "Livestock Integration",
    category: "Grazing",
    carbonImpact: 0.9,
    costImpact: -1500,
    description: "Managed grazing improves soil carbon sequestration",
    implemented: false
  }
];

export const mockWeatherData: WeatherData = {
  temperature: 72,
  humidity: 65,
  precipitation: 0.8,
  windSpeed: 12,
  conditions: "Partly Cloudy",
  alerts: [
    "Optimal planting conditions for next 3 days",
    "Low drought risk this month"
  ]
};

export const mockMonthlyData: MonthlyData[] = [
  { month: "Jan", carbonCredits: 180, revenue: 9000, footprintReduction: 15 },
  { month: "Feb", carbonCredits: 195, revenue: 9750, footprintReduction: 16 },
  { month: "Mar", carbonCredits: 220, revenue: 11000, footprintReduction: 18 },
  { month: "Apr", carbonCredits: 280, revenue: 14000, footprintReduction: 22 },
  { month: "May", carbonCredits: 340, revenue: 17000, footprintReduction: 25 },
  { month: "Jun", carbonCredits: 380, revenue: 19000, footprintReduction: 28 },
  { month: "Jul", carbonCredits: 420, revenue: 21000, footprintReduction: 30 },
  { month: "Aug", carbonCredits: 390, revenue: 19500, footprintReduction: 29 },
  { month: "Sep", carbonCredits: 310, revenue: 15500, footprintReduction: 24 },
  { month: "Oct", carbonCredits: 265, revenue: 13250, footprintReduction: 21 },
  { month: "Nov", carbonCredits: 210, revenue: 10500, footprintReduction: 18 },
  { month: "Dec", carbonCredits: 190, revenue: 9500, footprintReduction: 16 }
];

export const mockScoringMetrics: ScoringMetrics = {
  soilHealth: 78,
  biodiversity: 65,
  waterConservation: 82,
  carbonSequestration: 74
};

export const mockSupplyChainData: SupplyChainData[] = [
  {
    category: "Transportation",
    emissions: 850,
    percentage: 35,
    recommendations: [
      "Optimize delivery routes",
      "Switch to electric vehicles for short distances",
      "Consolidate shipments"
    ]
  },
  {
    category: "Processing",
    emissions: 620,
    percentage: 26,
    recommendations: [
      "Upgrade to energy-efficient equipment",
      "Implement waste heat recovery",
      "Use renewable energy sources"
    ]
  },
  {
    category: "Packaging",
    emissions: 480,
    percentage: 20,
    recommendations: [
      "Switch to biodegradable materials",
      "Reduce packaging volume",
      "Use recycled content"
    ]
  },
  {
    category: "Storage",
    emissions: 290,
    percentage: 12,
    recommendations: [
      "Improve insulation",
      "Use smart climate control",
      "Solar power integration"
    ]
  },
  {
    category: "Other",
    emissions: 160,
    percentage: 7,
    recommendations: [
      "Digital documentation",
      "Remote monitoring systems",
      "Efficient lighting"
    ]
  }
];