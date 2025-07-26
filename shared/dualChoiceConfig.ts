// DUAL CHOICE SYSTEM: Real Capital OR Token-Based Pricing
// White label partners can choose and edit either model

export type PricingModel = 'capital' | 'tokens' | 'hybrid';

export interface RealCapitalConfig {
  availableCapital: number;         // Actual cash available
  minimumDeal: number;              // Minimum investment
  maximumDeal: number;              // Maximum single deal
  interestRates: {
    equipment: number;              // % annual rate
    business: number;               // % annual rate
    realEstate: number;             // % annual rate
    inventory: number;              // % annual rate
  };
  fees: {
    originationFee: number;         // % upfront
    platformFee: number;            // % to platform
    successFee: number;             // % when deal closes
  };
}

export interface TokenPricingConfig {
  packages: {
    tokens: number;
    price: number;                  // Editable by partner
    bonus: number;
    title: string;
  }[];
  serviceCosts: {
    equipmentListing: number;       // Tokens required
    locationAnalysis: number;       // Tokens required
    consultation: number;           // Tokens required
    premiumSupport: number;         // Tokens required
  };
}

export interface DualChoiceConfig {
  partnerName: string;
  industry: string;
  pricingModel: PricingModel;
  
  // Real Capital Option (editable values)
  capitalOption: RealCapitalConfig;
  
  // Token Option (editable values)
  tokenOption: TokenPricingConfig;
  
  // Partnership terms
  partnership: {
    setupFee: number;               // Editable
    monthlyFee: number;             // Editable
    platformPercentage: number;     // Editable
  };
}

// Default configurations partners can customize
export const INDUSTRY_TEMPLATES: { [key: string]: DualChoiceConfig } = {
  laundromat: {
    partnerName: "Laundry Guys Network",
    industry: "laundromat",
    pricingModel: 'hybrid',
    
    capitalOption: {
      availableCapital: 2000000,    // $2M available
      minimumDeal: 50000,           // $50K minimum
      maximumDeal: 500000,          // $500K maximum
      interestRates: {
        equipment: 12.5,            // 12.5% annual
        business: 15.0,             // 15% annual
        realEstate: 10.5,           // 10.5% annual
        inventory: 14.0             // 14% annual
      },
      fees: {
        originationFee: 3.0,        // 3% upfront
        platformFee: 15.0,          // 15% to platform
        successFee: 2.0             // 2% on exit
      }
    },
    
    tokenOption: {
      packages: [
        { tokens: 100, price: 29, bonus: 0, title: "Starter" },
        { tokens: 500, price: 129, bonus: 50, title: "Professional" },
        { tokens: 1000, price: 219, bonus: 150, title: "Enterprise" }
      ],
      serviceCosts: {
        equipmentListing: 0,        // FREE listings
        locationAnalysis: 100,      // 100 tokens
        consultation: 150,          // 150 tokens
        premiumSupport: 75          // 75 tokens
      }
    },
    
    partnership: {
      setupFee: 25000,              // $25K setup
      monthlyFee: 2500,             // $2.5K monthly
      platformPercentage: 15        // 15% of transactions
    }
  },
  
  autorepair: {
    partnerName: "Auto Pros Capital",
    industry: "autorepair",
    pricingModel: 'capital',
    
    capitalOption: {
      availableCapital: 5000000,    // $5M available
      minimumDeal: 75000,           // $75K minimum
      maximumDeal: 1000000,         // $1M maximum
      interestRates: {
        equipment: 13.5,            // 13.5% annual
        business: 16.0,             // 16% annual
        realEstate: 11.5,           // 11.5% annual
        inventory: 15.0             // 15% annual
      },
      fees: {
        originationFee: 3.5,        // 3.5% upfront
        platformFee: 20.0,          // 20% to platform
        successFee: 2.5             // 2.5% on exit
      }
    },
    
    tokenOption: {
      packages: [
        { tokens: 100, price: 39, bonus: 0, title: "Starter" },
        { tokens: 500, price: 169, bonus: 50, title: "Professional" },
        { tokens: 1000, price: 299, bonus: 150, title: "Enterprise" }
      ],
      serviceCosts: {
        equipmentListing: 0,        // FREE listings
        locationAnalysis: 125,      // 125 tokens
        consultation: 200,          // 200 tokens
        premiumSupport: 100         // 100 tokens
      }
    },
    
    partnership: {
      setupFee: 50000,              // $50K setup
      monthlyFee: 5000,             // $5K monthly
      platformPercentage: 20        // 20% of transactions
    }
  }
};

// Utility functions for editing configurations
export function updateCapitalRates(
  config: DualChoiceConfig,
  updates: Partial<RealCapitalConfig['interestRates']>
): DualChoiceConfig {
  return {
    ...config,
    capitalOption: {
      ...config.capitalOption,
      interestRates: { ...config.capitalOption.interestRates, ...updates }
    }
  };
}

export function updateTokenPricing(
  config: DualChoiceConfig,
  packageIndex: number,
  updates: Partial<TokenPricingConfig['packages'][0]>
): DualChoiceConfig {
  const newPackages = [...config.tokenOption.packages];
  newPackages[packageIndex] = { ...newPackages[packageIndex], ...updates };
  
  return {
    ...config,
    tokenOption: { ...config.tokenOption, packages: newPackages }
  };
}

export function updateServiceCosts(
  config: DualChoiceConfig,
  updates: Partial<TokenPricingConfig['serviceCosts']>
): DualChoiceConfig {
  return {
    ...config,
    tokenOption: {
      ...config.tokenOption,
      serviceCosts: { ...config.tokenOption.serviceCosts, ...updates }
    }
  };
}

export function switchPricingModel(
  config: DualChoiceConfig,
  model: PricingModel
): DualChoiceConfig {
  return { ...config, pricingModel: model };
}

export function updatePartnershipTerms(
  config: DualChoiceConfig,
  updates: Partial<DualChoiceConfig['partnership']>
): DualChoiceConfig {
  return {
    ...config,
    partnership: { ...config.partnership, ...updates }
  };
}

// Calculate potential returns for either model
export function calculateCapitalReturn(
  dealAmount: number,
  termMonths: number,
  config: RealCapitalConfig,
  dealType: keyof RealCapitalConfig['interestRates']
): {
  monthlyPayment: number;
  totalReturn: number;
  platformFee: number;
  partnerProfit: number;
} {
  const annualRate = config.interestRates[dealType] / 100;
  const monthlyRate = annualRate / 12;
  const monthlyPayment = (dealAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
                        (Math.pow(1 + monthlyRate, termMonths) - 1);
  
  const totalReturn = monthlyPayment * termMonths;
  const profit = totalReturn - dealAmount;
  const platformFee = profit * (config.fees.platformFee / 100);
  const partnerProfit = profit - platformFee;
  
  return { monthlyPayment, totalReturn, platformFee, partnerProfit };
}

export function calculateTokenValue(
  tokensUsed: number,
  config: TokenPricingConfig
): number {
  // Find the best package for this token amount
  const sortedPackages = config.packages.sort((a, b) => b.tokens - a.tokens);
  let totalCost = 0;
  let remainingTokens = tokensUsed;
  
  for (const pkg of sortedPackages) {
    if (remainingTokens >= pkg.tokens) {
      const packageCount = Math.floor(remainingTokens / pkg.tokens);
      totalCost += packageCount * pkg.price;
      remainingTokens -= packageCount * (pkg.tokens + pkg.bonus);
    }
  }
  
  // Handle remaining tokens at base rate
  if (remainingTokens > 0) {
    totalCost += remainingTokens * 1; // $1 per token
  }
  
  return totalCost;
}

// Validation functions
export function validateCapitalConfig(config: RealCapitalConfig): string[] {
  const errors: string[] = [];
  
  if (config.availableCapital <= 0) {
    errors.push("Available capital must be positive");
  }
  
  if (config.minimumDeal >= config.maximumDeal) {
    errors.push("Minimum deal must be less than maximum deal");
  }
  
  Object.entries(config.interestRates).forEach(([type, rate]) => {
    if (rate <= 0 || rate > 50) {
      errors.push(`${type} interest rate must be between 0% and 50%`);
    }
  });
  
  return errors;
}

export function validateTokenConfig(config: TokenPricingConfig): string[] {
  const errors: string[] = [];
  
  if (config.packages.length === 0) {
    errors.push("At least one token package is required");
  }
  
  config.packages.forEach((pkg, index) => {
    if (pkg.price <= 0) {
      errors.push(`Package ${index + 1} price must be positive`);
    }
    if (pkg.tokens <= 0) {
      errors.push(`Package ${index + 1} tokens must be positive`);
    }
  });
  
  return errors;
}