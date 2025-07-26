// Private Capital White Label Configuration System
// Editable token values and capital deployment settings

export interface PrivateCapitalConfig {
  partnerName: string;
  capitalAvailable: number;  // Actual cash available for deployment
  tokenEconomy: {
    packages: TokenPackage[];
    capitalAccessPricing: CapitalAccessPricing;
    customBonusStructure: BonusStructure;
  };
  capitalDeployment: {
    minimumDeal: number;     // Minimum cash deployment
    maximumDeal: number;     // Maximum single transaction
    interestRates: {         // Paper money lending rates
      equipment: number;     // % for equipment purchases
      business: number;      // % for business acquisitions  
      realEstate: number;    // % for property deals
      inventory: number;     // % for inventory financing
    };
    termLengths: {
      shortTerm: number;     // 6-12 months
      mediumTerm: number;    // 1-3 years
      longTerm: number;      // 3-7 years
    };
  };
  commissionStructure: {
    platformFee: number;     // % to platform
    originationFee: number;  // % upfront fee
    successFee: number;      // % when deal closes
  };
}

export interface TokenPackage {
  tokens: number;
  price: number;           // Editable by white label partner
  bonus: number;           // Additional tokens included
  title: string;
  description: string;
  capitalAccess: number;   // Maximum capital access with this package
}

export interface CapitalAccessPricing {
  dealSourcing: number;        // Tokens to access deal flow
  dueDiligence: number;        // Tokens for business analysis
  capitalDeployment: number;   // Tokens to deploy private capital
  dealManagement: number;      // Tokens for ongoing deal management
  exitStrategy: number;        // Tokens for exit planning
}

export interface BonusStructure {
  volumeBonus: {
    threshold: number;       // Capital deployment threshold
    bonusPercentage: number; // Additional tokens earned
  };
  loyaltyBonus: {
    monthsActive: number;    // Months as active partner
    bonusTokens: number;     // Monthly bonus tokens
  };
  performanceBonus: {
    successRate: number;     // % of successful deals
    bonusMultiplier: number; // Token earning multiplier
  };
}

// Default configurations for different capital levels
export const CAPITAL_TIERS = {
  STARTER: {
    capitalRequired: 500000,    // $500K minimum
    setupFee: 25000,           // $25K setup
    monthlyFee: 2500,          // $2.5K monthly
    tokenMultiplier: 1.0       // Standard token pricing
  },
  GROWTH: {
    capitalRequired: 2000000,   // $2M minimum
    setupFee: 50000,           // $50K setup
    monthlyFee: 5000,          // $5K monthly
    tokenMultiplier: 0.8       // 20% discount on tokens
  },
  ENTERPRISE: {
    capitalRequired: 10000000,  // $10M minimum
    setupFee: 100000,          // $100K setup
    monthlyFee: 10000,         // $10K monthly
    tokenMultiplier: 0.6       // 40% discount on tokens
  }
};

// Example white label configurations
export const SAMPLE_CONFIGS: PrivateCapitalConfig[] = [
  {
    partnerName: "AutoPros Capital",
    capitalAvailable: 5000000,
    tokenEconomy: {
      packages: [
        { tokens: 100, price: 80, bonus: 10, title: "Starter", description: "Basic deal access", capitalAccess: 250000 },
        { tokens: 500, price: 350, bonus: 75, title: "Professional", description: "Full deal flow", capitalAccess: 1000000 },
        { tokens: 1000, price: 600, bonus: 200, title: "Enterprise", description: "Premium access", capitalAccess: 2500000 }
      ],
      capitalAccessPricing: {
        dealSourcing: 25,      // 25 tokens to see deals
        dueDiligence: 50,      // 50 tokens for analysis
        capitalDeployment: 100, // 100 tokens to deploy capital
        dealManagement: 30,    // 30 tokens per month management
        exitStrategy: 75       // 75 tokens for exit planning
      },
      customBonusStructure: {
        volumeBonus: { threshold: 1000000, bonusPercentage: 15 },
        loyaltyBonus: { monthsActive: 12, bonusTokens: 50 },
        performanceBonus: { successRate: 80, bonusMultiplier: 1.2 }
      }
    },
    capitalDeployment: {
      minimumDeal: 50000,
      maximumDeal: 2000000,
      interestRates: {
        equipment: 12.5,       // 12.5% annual
        business: 15.0,        // 15% annual
        realEstate: 10.5,      // 10.5% annual
        inventory: 14.0        // 14% annual
      },
      termLengths: {
        shortTerm: 12,         // 12 months max
        mediumTerm: 36,        // 36 months max
        longTerm: 84           // 84 months max
      }
    },
    commissionStructure: {
      platformFee: 15,         // 15% to platform
      originationFee: 3,       // 3% upfront
      successFee: 2            // 2% on successful exit
    }
  }
];

export function calculateCapitalAccess(tokens: number, config: PrivateCapitalConfig): number {
  const package = config.tokenEconomy.packages.find(p => tokens >= p.tokens);
  return package?.capitalAccess || 0;
}

export function calculateTokenCost(tokens: number, config: PrivateCapitalConfig): number {
  let totalCost = 0;
  let remainingTokens = tokens;
  
  // Apply package pricing with bonuses
  for (const pkg of config.tokenEconomy.packages.sort((a, b) => b.tokens - a.tokens)) {
    if (remainingTokens >= pkg.tokens) {
      const packages = Math.floor(remainingTokens / pkg.tokens);
      totalCost += packages * pkg.price;
      remainingTokens -= packages * (pkg.tokens + pkg.bonus);
    }
  }
  
  // Any remaining tokens at base rate
  if (remainingTokens > 0) {
    totalCost += remainingTokens * 1; // $1 per token base rate
  }
  
  return totalCost;
}

export function validateCapitalDeployment(
  amount: number, 
  config: PrivateCapitalConfig
): { valid: boolean; reason?: string } {
  if (amount < config.capitalDeployment.minimumDeal) {
    return { valid: false, reason: `Minimum deployment is $${config.capitalDeployment.minimumDeal.toLocaleString()}` };
  }
  
  if (amount > config.capitalDeployment.maximumDeal) {
    return { valid: false, reason: `Maximum deployment is $${config.capitalDeployment.maximumDeal.toLocaleString()}` };
  }
  
  if (amount > config.capitalAvailable) {
    return { valid: false, reason: `Insufficient capital available` };
  }
  
  return { valid: true };
}