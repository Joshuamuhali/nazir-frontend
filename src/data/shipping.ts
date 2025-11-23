export interface ShippingOption {
  maxWeight: number;
  region: string;
  cost: number;
  warning?: boolean;
}

export const shippingOptions: ShippingOption[] = [
  // Up to 1kg
  { maxWeight: 1000, region: "South Africa", cost: 50 },
  { maxWeight: 1000, region: "Rest of Africa", cost: 57 },
  { maxWeight: 1000, region: "Europe", cost: 60 },
  { maxWeight: 1000, region: "USA/Canada/Mexico", cost: 75 },
  { maxWeight: 1000, region: "Asia/Pacific/Middle East", cost: 80 },
  
  // Up to 2kg
  { maxWeight: 2000, region: "South Africa", cost: 55 },
  { maxWeight: 2000, region: "Rest of Africa", cost: 70 },
  { maxWeight: 2000, region: "Europe", cost: 80 },
  { maxWeight: 2000, region: "USA/Canada/Mexico", cost: 100 },
  { maxWeight: 2000, region: "Asia/Pacific/Middle East", cost: 120 },
  
  // Up to 5kg
  { maxWeight: 5000, region: "South Africa", cost: 68 },
  { maxWeight: 5000, region: "Rest of Africa", cost: 97 },
  { maxWeight: 5000, region: "Europe", cost: 144 },
  { maxWeight: 5000, region: "USA/Canada/Mexico", cost: 157 },
  { maxWeight: 5000, region: "Asia/Pacific/Middle East", cost: 160 },
  
  // War-affected areas (all weights)
  { maxWeight: 5000, region: "War-Affected Areas", cost: 200, warning: true },
];

export const regions = [
  "South Africa",
  "Rest of Africa",
  "Europe",
  "USA/Canada/Mexico",
  "Asia/Pacific/Middle East",
  "War-Affected Areas"
];
