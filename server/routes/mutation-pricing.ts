import { Router } from 'express';
import { db } from '../db';
import { 
  pricingControls,
  laundromatListings,
  type InsertPricingControl
} from '@shared/schema';
import { eq, and } from 'drizzle-orm';

const router = Router();

// =====================================================================
// MUTATION-GRADE SLIDING SCALE PRICING SYSTEM
// =====================================================================

// Calculate listing fee based on asking price and tier completeness
export function calculateListingFee(askingPrice: number, listingTier: string): number {
  // BASE SLIDING SCALE by asking price
  let baseFee = 0;
  
  if (askingPrice <= 100000) {
    baseFee = 299; // $299 for under $100K listings
  } else if (askingPrice <= 250000) {
    baseFee = 499; // $499 for $100K-$250K listings  
  } else if (askingPrice <= 500000) {
    baseFee = 799; // $799 for $250K-$500K listings
  } else if (askingPrice <= 1000000) {
    baseFee = 1299; // $1,299 for $500K-$1M listings
  } else {
    baseFee = 1999; // $1,999 for $1M+ listings (premium properties)
  }

  // TIER MULTIPLIERS for value-added intelligence
  let tierMultiplier = 1.0;
  
  switch (listingTier) {
    case 'basic':
      tierMultiplier = 1.0; // Base price - minimum required fields only
      break;
    case 'strategic':
      tierMultiplier = 1.4; // 40% premium - strategic intelligence included
      break;
    case 'mutation_grade':
      tierMultiplier = 2.0; // 100% premium - full mutation intelligence
      break;
    default:
      tierMultiplier = 1.0;
  }

  return Math.round(baseFee * tierMultiplier);
}

// Calculate mutation scoring based on field completeness and data quality
export function calculateMutationScore(listingData: any): {
  mutationGrade: string;
  survivabilityScore: number;
  doctrineEmbedScore: number;
  contradictionSaturation: number;
  mutationRoiForecast: number;
} {
  let totalScore = 0;
  let maxScore = 0;

  // ✅ REQUIRED FIELDS SCORING (40% of total score)
  const requiredFields = [
    'businessName', 'askingPrice', 'businessOnlyOrRealEstate', 'yearsInOperation',
    'openHours', 'totalMachines', 'washers', 'dryers', 'equipmentAge',
    'paymentSystem', 'selfServiceOnly', 'washDryFold', 'attendantOnSite',
    'monthlyRevenue', 'monthlyExpenses', 'netProfit', 'leaseTerms',
    'rentAmount', 'parkingAvailability', 'zoningPermits', 'brokerContactInfo'
  ];
  
  maxScore += requiredFields.length * 2; // 2 points each
  requiredFields.forEach(field => {
    if (listingData[field] !== null && listingData[field] !== undefined && listingData[field] !== '') {
      totalScore += 2;
    }
  });

  // ⚙️ STRATEGIC FIELDS SCORING (35% of total score)
  const strategicFields = [
    'reasonForSelling', 'ownershipType', 'equipmentBrands', 'waterHeaterHvacDetails',
    'utilityCosts', 'pickupDelivery', 'commercialAccounts', 'realEstateOwnershipDetails',
    'streetVisibilitySignage', 'footTrafficEstimate', 'nearbyHousingDensity',
    'competitorProximity', 'escrowOptionAvailable', 'fundingOptionsAvailable'
  ];
  
  maxScore += strategicFields.length * 3; // 3 points each for strategic intel
  strategicFields.forEach(field => {
    if (listingData[field] !== null && listingData[field] !== undefined && listingData[field] !== '') {
      totalScore += 3;
    }
  });

  // 🔮 MUTATION FUEL SCORING (25% of total score)
  const mutationFields = [
    'uniqueLocationTraits', 'survivalHistorySetbacks', 'contradictionsFaced',
    'idealBuyerProfile', 'ritualsSystemsInPlace', 'doctrineEmbedPotential',
    'maintenanceHistoryServiceContracts', 'dropOffLockersSmartTech',
    'ownerVoiceover', 'listingFeaturedInFbGroup'
  ];
  
  maxScore += mutationFields.length * 5; // 5 points each for mutation intelligence
  mutationFields.forEach(field => {
    if (listingData[field] !== null && listingData[field] !== undefined && listingData[field] !== '') {
      totalScore += 5;
    }
  });

  // Calculate percentage scores
  const completionPercentage = Math.round((totalScore / maxScore) * 100);
  
  // MUTATION GRADE CALCULATION
  let mutationGrade = 'D';
  if (completionPercentage >= 95) mutationGrade = 'A+';
  else if (completionPercentage >= 90) mutationGrade = 'A';
  else if (completionPercentage >= 85) mutationGrade = 'B+';
  else if (completionPercentage >= 80) mutationGrade = 'B';
  else if (completionPercentage >= 75) mutationGrade = 'C+';
  else if (completionPercentage >= 70) mutationGrade = 'C';
  else mutationGrade = 'D';

  // INDIVIDUAL SCORING COMPONENTS
  const survivabilityScore = Math.round(completionPercentage * 0.8 + (listingData.yearsInOperation || 0) * 2);
  const doctrineEmbedScore = Math.round(completionPercentage * 0.9);
  const contradictionSaturation = listingData.contradictionsFaced ? 
    Math.min(100, Math.round(listingData.contradictionsFaced.length / 10)) : 0;
  
  // ROI FORECAST based on completeness and financial data
  const mutationRoiForecast = completionPercentage >= 90 ? 
    Math.round(((listingData.netProfit || 0) / (listingData.askingPrice || 1)) * 100 * 100) / 100 : 0;

  return {
    mutationGrade,
    survivabilityScore: Math.min(100, survivabilityScore),
    doctrineEmbedScore: Math.min(100, doctrineEmbedScore),
    contradictionSaturation: Math.min(100, contradictionSaturation),
    mutationRoiForecast
  };
}

// GET pricing for a specific listing tier and asking price
router.get("/api/pricing/calculate", async (req, res) => {
  try {
    const { askingPrice, listingTier = 'basic' } = req.query;
    
    if (!askingPrice) {
      return res.status(400).json({ message: "Asking price is required" });
    }

    const price = Number(askingPrice);
    const fee = calculateListingFee(price, listingTier as string);
    
    // Calculate all tier options
    const tierPricing = {
      basic: calculateListingFee(price, 'basic'),
      strategic: calculateListingFee(price, 'strategic'),
      mutation_grade: calculateListingFee(price, 'mutation_grade')
    };

    res.json({
      askingPrice: price,
      selectedTier: listingTier,
      fee,
      tierPricing,
      savings: {
        strategic_vs_basic: tierPricing.strategic - tierPricing.basic,
        mutation_vs_strategic: tierPricing.mutation_grade - tierPricing.strategic,
        mutation_vs_basic: tierPricing.mutation_grade - tierPricing.basic
      }
    });

  } catch (error) {
    console.error("Error calculating pricing:", error);
    res.status(500).json({ message: "Failed to calculate pricing" });
  }
});

// GET pricing table for display purposes
router.get("/api/pricing/table", async (req, res) => {
  try {
    const pricingTable = [
      {
        priceRange: "Under $100K",
        basic: calculateListingFee(75000, 'basic'),
        strategic: calculateListingFee(75000, 'strategic'),
        mutation_grade: calculateListingFee(75000, 'mutation_grade'),
        description: "Starter laundromats and smaller operations"
      },
      {
        priceRange: "$100K - $250K", 
        basic: calculateListingFee(175000, 'basic'),
        strategic: calculateListingFee(175000, 'strategic'),
        mutation_grade: calculateListingFee(175000, 'mutation_grade'),
        description: "Established neighborhood laundromats"
      },
      {
        priceRange: "$250K - $500K",
        basic: calculateListingFee(375000, 'basic'),
        strategic: calculateListingFee(375000, 'strategic'),
        mutation_grade: calculateListingFee(375000, 'mutation_grade'),
        description: "High-volume prime location operations"
      },
      {
        priceRange: "$500K - $1M",
        basic: calculateListingFee(750000, 'basic'),
        strategic: calculateListingFee(750000, 'strategic'),
        mutation_grade: calculateListingFee(750000, 'mutation_grade'),
        description: "Premium multi-unit or high-revenue locations"
      },
      {
        priceRange: "$1M+",
        basic: calculateListingFee(1500000, 'basic'),
        strategic: calculateListingFee(1500000, 'strategic'),
        mutation_grade: calculateListingFee(1500000, 'mutation_grade'),
        description: "Portfolio sales and luxury operations"
      }
    ];

    res.json({
      pricingTable,
      tierBenefits: {
        basic: [
          "Basic listing with required fields only",
          "30-day visibility",
          "Standard search placement",
          "Basic contact inquiries"
        ],
        strategic: [
          "Enhanced listing with strategic intelligence",
          "60-day visibility",
          "Priority search placement", 
          "Equipment & financial details",
          "Market analysis included",
          "40% premium for 140% more value"
        ],
        mutation_grade: [
          "Full mutation-grade intelligence",
          "90-day visibility + renewals",
          "Top search placement",
          "Complete business DNA analysis",
          "Facebook group featuring",
          "Buyer matching algorithm",
          "Premium badge & verification",
          "100% premium for maximum exposure"
        ]
      }
    });

  } catch (error) {
    console.error("Error fetching pricing table:", error);
    res.status(500).json({ message: "Failed to fetch pricing table" });
  }
});

// SETUP default pricing controls
router.post("/api/setup/pricing-controls", async (req, res) => {
  try {
    const defaultControls: InsertPricingControl[] = [
      {
        controlType: "listing_fee",
        controlName: "Basic Tier Base Fee",
        basePrice: "299.00",
        minListingPrice: "0.00",
        maxListingPrice: "100000.00",
        userType: "regular",
        active: true
      },
      {
        controlType: "listing_fee",
        controlName: "Strategic Tier Multiplier",
        percentage: "40.00", // 40% premium over basic
        userType: "regular",
        active: true
      },
      {
        controlType: "listing_fee", 
        controlName: "Mutation Grade Multiplier",
        percentage: "100.00", // 100% premium over basic
        userType: "regular",
        active: true
      },
      {
        controlType: "transaction_fee",
        controlName: "Marketplace Transaction Fee",
        percentage: "2.50", // 2.5% of final sale price
        minListingPrice: "0.00",
        maxListingPrice: "10000000.00",
        userType: "regular",
        active: true
      }
    ];

    const createdControls = [];
    for (const control of defaultControls) {
      const [created] = await db.insert(pricingControls).values(control).returning();
      createdControls.push(created);
    }

    res.json({
      message: "MUTATION-GRADE pricing controls deployed!",
      controls: createdControls,
      revenue_potential: {
        basic_listings_monthly: "50-100 listings × $299-$1,999 = $15K-$200K",
        strategic_upgrades: "30% upgrade rate × 40% premium = Additional $6K-$80K",
        mutation_grade_premium: "15% premium listings × 100% premium = Additional $4K-$60K",
        total_monthly_potential: "$25K-$340K from listing fees alone"
      }
    });

  } catch (error) {
    console.error("Error setting up pricing controls:", error);
    res.status(500).json({ message: "Failed to setup pricing controls" });
  }
});

export default router;