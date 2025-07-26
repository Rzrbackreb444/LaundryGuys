// Editable Token Values for White Label Partners
// Simple dollar-based pricing that partners can customize

export interface TokenPackage {
  tokens: number;
  price: number;           // Partner sets this value
  bonus: number;           // Extra tokens included
  title: string;
  description: string;
  popular?: boolean;
}

export interface ServicePricing {
  equipmentListing: number;    // Dollars per listing
  locationAnalysis: number;    // Dollars per analysis
  consultation: number;        // Dollars per consultation
  premiumSupport: number;      // Dollars per support session
  featuredListing: number;     // Dollars for featured placement
}

export interface WhiteLabelTokenConfig {
  partnerName: string;
  industry: string;
  
  // Partner-editable token packages
  tokenPackages: TokenPackage[];
  
  // Direct dollar pricing (no tokens)
  directPricing: ServicePricing;
  
  // Partner can choose token model or direct pricing
  pricingModel: 'tokens' | 'direct' | 'hybrid';
  
  // White label setup
  setupFee: number;
  monthlyFee: number;
  transactionPercentage: number;
}

// Default configurations for different industries
export const DEFAULT_CONFIGS: { [industry: string]: WhiteLabelTokenConfig } = {
  laundromat: {
    partnerName: "Laundry Guys",
    industry: "laundromat",
    tokenPackages: [
      { tokens: 100, price: 29, bonus: 0, title: "Starter", description: "Basic access" },
      { tokens: 500, price: 129, bonus: 50, title: "Professional", description: "Full access", popular: true },
      { tokens: 1000, price: 219, bonus: 150, title: "Enterprise", description: "Premium access" }
    ],
    directPricing: {
      equipmentListing: 0,     // FREE listings
      locationAnalysis: 299,   // $299 per analysis
      consultation: 399,       // $399 per consultation
      premiumSupport: 149,     // $149 per support
      featuredListing: 49      // $49 for featured
    },
    pricingModel: 'hybrid',
    setupFee: 0,
    monthlyFee: 0,
    transactionPercentage: 1.5
  },
  
  autorepair: {
    partnerName: "Auto Pros Network",
    industry: "autorepair",
    tokenPackages: [
      { tokens: 100, price: 39, bonus: 0, title: "Starter", description: "Basic access" },
      { tokens: 500, price: 169, bonus: 50, title: "Professional", description: "Full access", popular: true },
      { tokens: 1000, price: 299, bonus: 150, title: "Enterprise", description: "Premium access" }
    ],
    directPricing: {
      equipmentListing: 0,     // FREE listings
      locationAnalysis: 399,   // $399 per analysis
      consultation: 499,       // $499 per consultation
      premiumSupport: 199,     // $199 per support
      featuredListing: 79      // $79 for featured
    },
    pricingModel: 'hybrid',
    setupFee: 50000,
    monthlyFee: 2500,
    transactionPercentage: 2.0
  },
  
  restaurant: {
    partnerName: "Restaurant Pros",
    industry: "restaurant",
    tokenPackages: [
      { tokens: 100, price: 49, bonus: 0, title: "Starter", description: "Basic access" },
      { tokens: 500, price: 199, bonus: 75, title: "Professional", description: "Full access", popular: true },
      { tokens: 1000, price: 349, bonus: 200, title: "Enterprise", description: "Premium access" }
    ],
    directPricing: {
      equipmentListing: 0,     // FREE listings
      locationAnalysis: 499,   // $499 per analysis
      consultation: 699,       // $699 per consultation
      premiumSupport: 249,     // $249 per support
      featuredListing: 99      // $99 for featured
    },
    pricingModel: 'hybrid',
    setupFee: 75000,
    monthlyFee: 3500,
    transactionPercentage: 2.5
  }
};

// Utility functions for partners to edit their pricing
export function updateTokenPackage(
  config: WhiteLabelTokenConfig, 
  packageIndex: number, 
  updates: Partial<TokenPackage>
): WhiteLabelTokenConfig {
  const newConfig = { ...config };
  newConfig.tokenPackages[packageIndex] = { 
    ...newConfig.tokenPackages[packageIndex], 
    ...updates 
  };
  return newConfig;
}

export function updateDirectPricing(
  config: WhiteLabelTokenConfig, 
  updates: Partial<ServicePricing>
): WhiteLabelTokenConfig {
  return {
    ...config,
    directPricing: { ...config.directPricing, ...updates }
  };
}

export function switchPricingModel(
  config: WhiteLabelTokenConfig, 
  model: 'tokens' | 'direct' | 'hybrid'
): WhiteLabelTokenConfig {
  return { ...config, pricingModel: model };
}

// Calculate total value of a token package
export function calculatePackageValue(pkg: TokenPackage): number {
  const totalTokens = pkg.tokens + pkg.bonus;
  const valuePerToken = pkg.price / pkg.tokens;
  return totalTokens * valuePerToken;
}

// Get effective price per token
export function getTokenValue(pkg: TokenPackage): number {
  const totalTokens = pkg.tokens + pkg.bonus;
  return pkg.price / totalTokens;
}

// Validate pricing configuration
export function validateConfig(config: WhiteLabelTokenConfig): string[] {
  const errors: string[] = [];
  
  if (!config.partnerName) {
    errors.push("Partner name is required");
  }
  
  if (config.tokenPackages.length === 0) {
    errors.push("At least one token package is required");
  }
  
  config.tokenPackages.forEach((pkg, index) => {
    if (pkg.price <= 0) {
      errors.push(`Token package ${index + 1} must have positive price`);
    }
    if (pkg.tokens <= 0) {
      errors.push(`Token package ${index + 1} must have positive token count`);
    }
  });
  
  return errors;
}