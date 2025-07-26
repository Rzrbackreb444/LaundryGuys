// Unified token pricing: percentage of listing value
// 1 token = $0.10, so pricing is based on percentage of listing value

export function calculateListingTokens(value: number, type: 'equipment' | 'real_estate' | 'parts'): number {
  if (type === 'parts') {
    return 10; // Flat $1.00 for parts regardless of value
  }
  
  // Unified pricing: 0.05% of listing value (5 cents per $100)
  // Minimum 10 tokens ($1.00), Maximum 200 tokens ($20.00)
  const percentageTokens = Math.round(value * 0.0005); // 0.05% as tokens
  
  return Math.max(10, Math.min(200, percentageTokens));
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
  const tokens = calculateListingTokens(value, type);
  const cost = (tokens * 0.1).toFixed(2);
  
  if (type === 'parts') {
    return `10 tokens ($1.00) for any parts listing`;
  }
  
  const percentage = ((tokens * 0.1) / value * 100).toFixed(3);
  return `${tokens} tokens ($${cost}) for $${value.toLocaleString()} ${type.replace('_', ' ')} (${percentage}% of value)`;
}

export function getUnifiedPricingExplanation(): string {
  return "Unified pricing: 0.05% of listing value (5 cents per $100). Minimum $1.00, Maximum $20.00 per listing.";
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