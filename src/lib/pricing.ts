import type { Locale } from './i18n';
import { LOCALE_META } from './i18n';

export type VehicleType = 'sedan' | 'minivan' | 'minibus';
export type CurrencyCode = 'USD' | 'EUR' | 'EGP';

export interface VehiclePricing {
  sedan: number;
  minivan: number;
  minibus: number;
}

export const VEHICLE_CAPACITY: Record<VehicleType, { min: number; max: number }> = {
  sedan: { min: 1, max: 3 },
  minivan: { min: 1, max: 7 },
  minibus: { min: 1, max: 14 },
};

// Indicative exchange rates for display estimates only.
// Providers confirm the final local rate on WhatsApp.
export const USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  EGP: 49,
};

export interface PriceEstimateInput {
  baseUsd: number;
  roundTrip?: boolean;
  withGuide?: boolean;
  guideUsd?: number;
}

export function calculateEstimateUsd(input: PriceEstimateInput): number {
  const tripMultiplier = input.roundTrip ? 1.85 : 1;
  const guideCost = input.withGuide ? (input.guideUsd ?? 35) : 0;
  return Math.round(input.baseUsd * tripMultiplier + guideCost);
}

export function formatMoney(
  usdAmount: number,
  lang: Locale,
  currency: CurrencyCode = 'USD',
): string {
  const converted = Math.round(usdAmount * USD_RATES[currency]);
  try {
    return new Intl.NumberFormat(LOCALE_META[lang].bcp47, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(converted);
  } catch {
    return `${currency} ${converted}`;
  }
}

export function recommendedVehicleForPassengers(passengers: number): VehicleType {
  if (passengers <= 3) return 'sedan';
  if (passengers <= 7) return 'minivan';
  return 'minibus';
}

