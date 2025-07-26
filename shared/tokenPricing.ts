// Dynamic token pricing calculations

export function calculateEquipmentTokens(value: number): number {
  if (value < 5000) return 15;
  if (value < 15000) return 25;
  if (value < 50000) return 50;
  if (value < 100000) return 75;
  return 100;
}

export function calculateRealEstateTokens(value: number): number {
  if (value < 100000) return 25;
  if (value < 300000) return 50;
  if (value < 500000) return 75;
  if (value < 1000000) return 100;
  return 150;
}

export function calculatePartsTokens(value: number): number {
  return 10; // Flat rate for all parts
}

export function calculateFeaturedUpgrade(baseTokens: number): number {
  return Math.ceil(baseTokens * 0.5); // 50% upgrade fee
}

export function getTokenValueDescription(type: 'equipment' | 'real_estate' | 'parts', value: number): string {
  switch (type) {
    case 'equipment':
      const equipTokens = calculateEquipmentTokens(value);
      return `${equipTokens} tokens ($${(equipTokens * 0.1).toFixed(2)}) for $${value.toLocaleString()} equipment`;
    
    case 'real_estate':
      const realEstateTokens = calculateRealEstateTokens(value);
      return `${realEstateTokens} tokens ($${(realEstateTokens * 0.1).toFixed(2)}) for $${value.toLocaleString()} property`;
    
    case 'parts':
      return `10 tokens ($1.00) for any parts listing`;
    
    default:
      return '';
  }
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