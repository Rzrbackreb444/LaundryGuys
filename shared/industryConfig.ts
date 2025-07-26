import { z } from 'zod';

// Industry configuration schema for white-label deployment
export const industryConfigSchema = z.object({
  id: z.string(),
  name: z.string(),
  domain: z.string(),
  expert: z.object({
    name: z.string(),
    age: z.number(),
    experienceYears: z.number(),
    credentials: z.array(z.string()),
    bio: z.string(),
    photoUrl: z.string(),
    consultationRate: z.number(),
    successRate: z.number(),
    responseTime: z.string()
  }),
  branding: z.object({
    primaryColor: z.string(),
    secondaryColor: z.string(),
    logoUrl: z.string(),
    faviconUrl: z.string(),
    heroImage: z.string(),
    industryTagline: z.string(),
    metaDescription: z.string(),
    socialMedia: z.object({
      facebook: z.string().optional(),
      twitter: z.string().optional(),
      linkedin: z.string().optional(),
      instagram: z.string().optional()
    })
  }),
  marketData: z.object({
    marketSize: z.string(),
    growthRate: z.string(),
    revenuePotential: z.string(),
    keyTrends: z.array(z.string()),
    competitorGaps: z.array(z.string()),
    searchVolume: z.object({
      primaryKeywords: z.record(z.number()),
      longTailKeywords: z.array(z.string())
    })
  }),
  categories: z.array(z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    subcategories: z.array(z.string()),
    averagePrice: z.object({
      min: z.number(),
      max: z.number()
    }),
    tokenCost: z.number()
  })),
  trustTiers: z.object({
    basic: z.object({
      price: z.number(),
      features: z.array(z.string()),
      limitations: z.array(z.string())
    }),
    verified: z.object({
      price: z.number(), 
      features: z.array(z.string()),
      limitations: z.array(z.string())
    }),
    premium: z.object({
      price: z.number(),
      features: z.array(z.string()),
      limitations: z.array(z.string())
    }),
    enterprise: z.object({
      price: z.number(),
      features: z.array(z.string()),
      limitations: z.array(z.string())
    })
  }),
  escrowSettings: z.object({
    standardPeriod: z.number(), // days
    extendedPeriod: z.number(), // days
    inspectionRequirements: z.array(z.string()),
    insuranceRequired: z.boolean(),
    minimumTransactionAmount: z.number()
  }),
  licensing: z.object({
    setupFee: z.number(),
    monthlyLicense: z.number(),
    revenueShareTier1: z.number(), // percentage
    revenueShareTier2: z.number(),
    revenueShareTier3: z.number(),
    supportFee: z.number() // annual percentage
  })
});

export type IndustryConfig = z.infer<typeof industryConfigSchema>;

// Pre-configured industry templates
export const industryTemplates: Record<string, IndustryConfig> = {
  laundromat: {
    id: 'laundromat',
    name: 'Laundry Guys',
    domain: 'laundryguys.net',
    expert: {
      name: 'Nicholas Kremers',
      age: 43,
      experienceYears: 25,
      credentials: [
        'Commercial Financing Consultant',
        'Laundromat Industry Expert', 
        'Multi-Tier Lending Network Partner',
        'Community Leader (65.1K Facebook Group)'
      ],
      bio: 'Independent commercial financing consultant specializing in laundromat businesses through multi-tier lending network partnerships including Levr, LendingClub, and Lendflow.',
      photoUrl: '/assets/nick-kremers.jpg',
      consultationRate: 399,
      successRate: 96.7,
      responseTime: '<1 hour'
    },
    branding: {
      primaryColor: '#0ea5e9', // sky-500
      secondaryColor: '#0f766e', // teal-700
      logoUrl: '/assets/tlfg-logo.png',
      faviconUrl: '/assets/favicon.ico',
      heroImage: '/assets/laundromat-hero.jpg',
      industryTagline: '#1 Laundromat Business Platform | FREE Equipment Listings',
      metaDescription: 'Revolutionary laundromat marketplace with FREE listings, escrow protection, and expert guidance. Join 65K+ laundromat professionals.',
      socialMedia: {
        facebook: 'https://facebook.com/groups/laundryguys',
        twitter: 'https://twitter.com/laundryguys',
        linkedin: 'https://linkedin.com/company/laundryguys'
      }
    },
    marketData: {
      marketSize: '$14.2B by 2033',
      growthRate: '6.9% CAGR',
      revenuePotential: '$1.26M proven annually',
      keyTrends: [
        'Energy-efficient washers and dryers',
        'Smart laundry technology integration', 
        'Contactless payment systems',
        'Automated chemical dispensing',
        'Water recycling systems'
      ],
      competitorGaps: [
        'No industry expertise on generic platforms',
        'Zero escrow protection on Facebook/Craigslist',
        'High upfront fees on eBay (3-12%)',
        'Poor search functionality for specialized equipment'
      ],
      searchVolume: {
        primaryKeywords: {
          'commercial laundry equipment': 8100,
          'laundromat for sale': 4400,
          'Speed Queen washers': 3600,
          'commercial dryers': 2900
        },
        longTailKeywords: [
          'laundromat equipment financing',
          'used commercial washers for sale',
          'laundromat business for sale near me',
          'commercial laundry equipment auction'
        ]
      }
    },
    categories: [
      {
        id: 'washers',
        name: 'Commercial Washers',
        description: 'Front-load and top-load commercial washing machines',
        subcategories: ['Front-Load Washers', 'Top-Load Washers', 'Continuous Batch Washers'],
        averagePrice: { min: 15000, max: 45000 },
        tokenCost: 25
      },
      {
        id: 'dryers', 
        name: 'Commercial Dryers',
        description: 'Gas and electric commercial dryers',
        subcategories: ['Gas Dryers', 'Electric Dryers', 'Stack Dryers'],
        averagePrice: { min: 8000, max: 25000 },
        tokenCost: 20
      },
      {
        id: 'folding',
        name: 'Folding Equipment',
        description: 'Commercial folding and finishing equipment',
        subcategories: ['Folding Machines', 'Ironing Equipment', 'Pressing Machines'],
        averagePrice: { min: 5000, max: 35000 },
        tokenCost: 30
      }
    ],
    trustTiers: {
      basic: {
        price: 0,
        features: ['Email verification', 'Browse all listings', 'Basic messaging'],
        limitations: ['Cannot create listings', 'No escrow protection']
      },
      verified: {
        price: 49,
        features: ['Identity verification', 'Create equipment listings', 'Basic escrow protection'],
        limitations: ['Max 10 listings per month', '7-day escrow periods only']
      },
      premium: {
        price: 149,
        features: ['Business verification', 'Unlimited listings', 'Extended escrow (14-30 days)', 'Featured listing priority'],
        limitations: ['Some enterprise features reserved']
      },
      enterprise: {
        price: 299,
        features: ['Full KYB verification', 'Custom escrow terms', 'API access', 'Dedicated account manager'],
        limitations: []
      }
    },
    escrowSettings: {
      standardPeriod: 7,
      extendedPeriod: 30,
      inspectionRequirements: [
        'Physical inspection of equipment',
        'Operational testing verification',
        'Documentation review'
      ],
      insuranceRequired: true,
      minimumTransactionAmount: 1000
    },
    licensing: {
      setupFee: 75000,
      monthlyLicense: 2500,
      revenueShareTier1: 10, // first $500K
      revenueShareTier2: 15, // $500K-2M  
      revenueShareTier3: 20, // $2M+
      supportFee: 15 // 15% annually
    }
  },

  auto: {
    id: 'auto',
    name: 'Auto Pros',
    domain: 'autopros.net',
    expert: {
      name: 'TBD - Auto Industry Expert',
      age: 45,
      experienceYears: 20,
      credentials: [
        'ASE Master Technician',
        'Automotive Equipment Specialist',
        'ADAS Calibration Expert',
        'EV Service Technology Leader'
      ],
      bio: 'Master automotive technician and equipment specialist with expertise in ADAS calibration, EV service technology, and diagnostic equipment.',
      photoUrl: '/assets/auto-expert.jpg',
      consultationRate: 299,
      successRate: 94.2,
      responseTime: '<2 hours'
    },
    branding: {
      primaryColor: '#dc2626', // red-600
      secondaryColor: '#1f2937', // gray-800
      logoUrl: '/assets/autopros-logo.png', 
      faviconUrl: '/assets/autopros-favicon.ico',
      heroImage: '/assets/auto-shop-hero.jpg',
      industryTagline: '#1 Automotive Equipment Marketplace | Professional Tools & Diagnostics',
      metaDescription: 'Professional automotive equipment marketplace with ADAS calibration tools, EV service equipment, and diagnostic technology.',
      socialMedia: {
        facebook: 'https://facebook.com/groups/autopros',
        twitter: 'https://twitter.com/autopros'
      }
    },
    marketData: {
      marketSize: '$23.13B by 2032',
      growthRate: '8.9% CAGR',
      revenuePotential: '$800K-1.5M annually',
      keyTrends: [
        'ADAS calibration equipment demand',
        'EV service tool requirements',
        'Advanced diagnostic technology',
        'Hybrid vehicle specialization',
        'Mobile diagnostic solutions'
      ],
      competitorGaps: [
        'No specialized ADAS equipment focus',
        'Limited EV service tool availability',
        'Generic platforms lack automotive expertise',
        'No professional verification systems'
      ],
      searchVolume: {
        primaryKeywords: {
          'automotive diagnostic equipment': 5400,
          'car lift for sale': 3600,
          'ADAS calibration tools': 1300,
          'automotive scan tools': 4800
        },
        longTailKeywords: [
          'professional automotive diagnostic equipment',
          'used car lifts for sale',
          'ADAS calibration equipment financing',
          'EV service tools and equipment'
        ]
      }
    },
    categories: [
      {
        id: 'diagnostic',
        name: 'Diagnostic Equipment',
        description: 'Professional automotive diagnostic tools and scanners',
        subcategories: ['OBD Scanners', 'Oscilloscopes', 'Multimeters', 'ADAS Calibration'],
        averagePrice: { min: 2000, max: 25000 },
        tokenCost: 20
      },
      {
        id: 'lifts',
        name: 'Vehicle Lifts',
        description: 'Two-post, four-post, and specialty automotive lifts',
        subcategories: ['Two-Post Lifts', 'Four-Post Lifts', 'Scissor Lifts', 'Mobile Lifts'],
        averagePrice: { min: 8000, max: 50000 },
        tokenCost: 35
      },
      {
        id: 'ev-equipment',
        name: 'EV Service Equipment',
        description: 'Electric vehicle service and diagnostic equipment',
        subcategories: ['EV Charging Stations', 'Battery Testers', 'Insulation Testers'],
        averagePrice: { min: 5000, max: 75000 },
        tokenCost: 40
      }
    ],
    trustTiers: {
      basic: {
        price: 0,
        features: ['Browse equipment listings', 'Basic search filters', 'Contact sellers'],
        limitations: ['Cannot create listings', 'No warranty verification']
      },
      verified: {
        price: 49,
        features: ['ASE verification', 'Create listings', 'Basic equipment warranty'],
        limitations: ['Max 15 listings per month', 'Standard escrow only']
      },
      premium: {
        price: 149,
        features: ['Business license verification', 'Unlimited listings', 'Extended warranties'],
        limitations: ['Some specialized tools reserved']
      },
      enterprise: {
        price: 299,
        features: ['Dealership verification', 'Bulk import tools', 'Custom payment terms'],
        limitations: []
      }
    },
    escrowSettings: {
      standardPeriod: 10,
      extendedPeriod: 21,
      inspectionRequirements: [
        'Operational testing required',
        'Calibration verification',
        'Software license validation'
      ],
      insuranceRequired: true,
      minimumTransactionAmount: 2500
    },
    licensing: {
      setupFee: 75000,
      monthlyLicense: 2500,
      revenueShareTier1: 10,
      revenueShareTier2: 15,
      revenueShareTier3: 20,
      supportFee: 15
    }
  }
};

// Helper functions for industry configuration
export function getIndustryConfig(industryId: string): IndustryConfig | null {
  return industryTemplates[industryId] || null;
}

export function validateIndustryConfig(config: unknown): IndustryConfig {
  return industryConfigSchema.parse(config);
}

export function getAvailableIndustries(): string[] {
  return Object.keys(industryTemplates);
}

export function calculateRevenuePotential(industryId: string, transactionVolume: number): number {
  const config = getIndustryConfig(industryId);
  if (!config) return 0;
  
  // Calculate based on tier structure
  let totalRevenue = 0;
  let remainingVolume = transactionVolume;
  
  // Tier 1: First $500K at tier 1 rate
  const tier1Volume = Math.min(remainingVolume, 500000);
  totalRevenue += tier1Volume * (config.licensing.revenueShareTier1 / 100);
  remainingVolume -= tier1Volume;
  
  // Tier 2: Next $1.5M at tier 2 rate  
  if (remainingVolume > 0) {
    const tier2Volume = Math.min(remainingVolume, 1500000);
    totalRevenue += tier2Volume * (config.licensing.revenueShareTier2 / 100);
    remainingVolume -= tier2Volume;
  }
  
  // Tier 3: Remaining at tier 3 rate
  if (remainingVolume > 0) {
    totalRevenue += remainingVolume * (config.licensing.revenueShareTier3 / 100);
  }
  
  return totalRevenue;
}