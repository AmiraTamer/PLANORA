export type FuelType = 'diesel' | 'gasoline';

export interface CarbonEstimateInput {
  electricityKwh: number;
  fuelLiters: number;
  fuelType: FuelType;
}

/** ILLUSTRATIVE result only — not an official carbon accounting calculation. */
export interface CarbonEstimate {
  electricityKg: number; // Scope 2
  fuelKg: number; // Scope 1
  totalKg: number;
  electricityShare: number; // 0..100
  fuelShare: number; // 0..100
  largestSource: 'electricity' | 'fuel';
}
