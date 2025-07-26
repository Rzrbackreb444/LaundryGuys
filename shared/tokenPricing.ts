// FREE LISTINGS STRATEGY: Build marketplace dominance, monetize backend services
// All listings are free to demonstrate confidence in platform value

export function calculateListingTokens(value: number, type: 'equipment' | 'real_estate' | 'parts'): number {
  // ALL LISTINGS ARE FREE - we win on backend services
  return 0;
}

export function calculateEquipmentTokens(value: number): number {
  return calculateListingTokens(value, 'equipment');
}

export function calculateRealEstateTokens(value: number): number {
  return calculateListingTokens(value, 'real_estate');
}

export function calculatePartsTokens(value: number): number {
  return calculateListingTokens(value, 'parts');
}

export function calculateFeaturedUpgrade(baseTokens: number): number {
  return Math.ceil(baseTokens * 0.5); // 50% upgrade fee
}

export function getTokenValueDescription(type: 'equipment' | 'real_estate' | 'parts', value: number): string {
  return `FREE to list - we're confident you'll love our platform and services!`;
}

export function getFreePricingExplanation(): string {
  return "All listings are completely FREE. We make money when you succeed through our premium services, consultations, and successful transactions.";
}

// Token package pricing with bonuses
export const TOKEN_PACKAGES = [
  {
    tokens: 100,
    price: 10,
    bonus: 0,
    title: 'Starter Pack',
    description: 'Perfect for getting started',
    popular: false,
    savings: '0%'
  },
  {
    tokens: 250,
    price: 20,
    bonus: 25,
    title: 'Business Pack',
    description: 'Great for active users',
    popular: true,
    savings: '10%'
  },
  {
    tokens: 500,
    price: 35,
    bonus: 75,
    title: 'Professional Pack',
    description: 'For serious professionals',
    popular: false,
    savings: '15%'
  },
  {
    tokens: 1000,
    price: 60,
    bonus: 200,
    title: 'Enterprise Pack',
    description: 'Maximum value for businesses',
    popular: false,
    savings: '20%'
  },
  {
    tokens: 2500,
    price: 125,
    bonus: 625,
    title: 'Industry Leader',
    description: 'For market dominators',
    popular: false,
    savings: '25%'
  }
];

// Calculate effective price per token with bonuses
export function getEffectiveTokenPrice(packageIndex: number): number {
  const pkg = TOKEN_PACKAGES[packageIndex];
  const totalTokens = pkg.tokens + pkg.bonus;
  return pkg.price / totalTokens;
}

// Calculate how much a user saves with bulk purchase
export function calculateSavings(packageIndex: number): number {
  const basePrice = 0.10; // 10 cents per token
  const effectivePrice = getEffectiveTokenPrice(packageIndex);
  return ((basePrice - effectivePrice) / basePrice) * 100;
}