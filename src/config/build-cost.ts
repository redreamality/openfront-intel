// Standard prices verified in EngineConfig.unitCost at OpenFrontIO v0.37.3.
export const buildCosts = {
  City: { count: 'City', pricing: 'double', base: 125_000, cap: 1_000_000 },
  Port: { count: 'Trade', pricing: 'double', base: 125_000, cap: 1_000_000 },
  Factory: { count: 'Trade', pricing: 'double', base: 125_000, cap: 1_000_000 },
  DefensePost: { count: 'DefensePost', pricing: 'linear', base: 50_000, cap: 250_000 },
  SAMLauncher: { count: 'SAMLauncher', pricing: 'linear', base: 1_500_000, cap: 3_000_000 },
  MissileSilo: { count: null, pricing: 'fixed', base: 1_000_000, cap: 1_000_000 },
} as const;

export type Building = keyof typeof buildCosts;

export function isBuilding(value: string): value is Building {
  return Object.prototype.hasOwnProperty.call(buildCosts, value);
}

export function nextBuildingCost(id: Building, count: number): number {
  const { pricing, base, cap } = buildCosts[id];
  if (pricing === 'fixed') return base;
  if (pricing === 'double') return Math.min(cap, base * 2 ** Math.min(count, 3));
  return Math.min(cap, base * (count + 1));
}
