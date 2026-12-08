import { Injectable } from '@angular/core';
import { CarbonEstimate, CarbonEstimateInput, FuelType } from '../../features/landing/models/carbon-estimate.interface';

/**
 * ILLUSTRATIVE landing-page estimate — runs locally, NOT an official carbon accounting calculation.
 * Real Scope 1/2 calculations belong to the backend; this only demonstrates the idea to visitors.
 *
 * Factors:
 * - Grid electricity 0.46 kgCO2e/kWh and diesel 2.68 kgCO2e/L are the values shown in the Figma design.
 * - Gasoline 2.31 kgCO2e/L is a commonly used reference value — TODO: confirm with the backend/AI team.
 */
export const GRID_FACTOR_KG_PER_KWH = 0.46;
export const FUEL_FACTORS_KG_PER_LITER: Record<FuelType, number> = {
  diesel: 2.68,
  gasoline: 2.31,
};

@Injectable({ providedIn: 'root' })
export class CarbonEstimateService {
  estimate(input: CarbonEstimateInput): CarbonEstimate {
    const electricityKg = Math.max(0, input.electricityKwh) * GRID_FACTOR_KG_PER_KWH;
    const fuelKg = Math.max(0, input.fuelLiters) * FUEL_FACTORS_KG_PER_LITER[input.fuelType];
    const totalKg = electricityKg + fuelKg;
    const electricityShare = totalKg > 0 ? Math.round((electricityKg / totalKg) * 100) : 0;
    const fuelShare = totalKg > 0 ? 100 - electricityShare : 0;

    return {
      electricityKg,
      fuelKg,
      totalKg,
      electricityShare,
      fuelShare,
      largestSource: electricityKg >= fuelKg ? 'electricity' : 'fuel',
    };
  }
}
