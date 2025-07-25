// Comprehensive financing platform: startup to $3M commercial deals
export interface QualificationInput {
  annualRevenue: number;
  timeInBusiness: number; // in months
  creditScore: number;
  businessType: string;
  loanAmount?: number;
  loanPurpose: 'startup' | 'equipment' | 'acquisition' | 'commercial_real_estate' | 'working_capital' | 'expansion';
  hasAssets?: boolean;
  hasDailyCreditCardSales?: boolean;
  hasB2BInvoices?: boolean;
  personalIncome?: number; // For startup funding
  downPaymentAvailable?: number; // For real estate/acquisitions
  propertyValue?: number; // For commercial real estate
  existingDebt?: number;
  liquidAssets?: number;
}

export interface QualificationProgram {
  name: string;
  amount: string;
  approval: string;
  status: 'QUALIFIED' | 'NOT_QUALIFIED' | 'CONSULTATION_NEEDED';
  requirements: string[];
  applicationUrl?: string;
  tier: number;
  partnerType: 'bank' | 'alternative' | 'mca' | 'factoring' | 'abl' | 'personal_credit' | 'hard_money' | 'sba' | 'commercial_re';
  commissionRate?: string;
  routingPriority: number;
  loanPurpose: string[];
  fundingSpeed: string;
  maxAmount: number;
}

export interface QualificationResults {
  programs: QualificationProgram[];
  overallQualified: boolean;
  recommendedPrograms: QualificationProgram[];
  tierAssignment: {
    primary: number;
    secondary: number[];
    reasoning: string;
  };
  routingStrategy: {
    tier1Partners: string[];
    tier2Partners: string[];
    tier3Partners: string[];
  };
}

export function qualifyLead(input: QualificationInput): QualificationResults {
  const programs: QualificationProgram[] = [];
  
  // STARTUP FUNDING - PRIMARY FOCUS (97K Combined Facebook Groups)
  
  // ROK Financial Partner Network - Business Financing
  if (input.annualRevenue >= 50000 && input.timeInBusiness >= 6 && input.creditScore >= 500) {
    programs.push({
      name: 'ROK Financial Partner Network - Business Financing',
      amount: '$25,000 - $2,000,000',
      approval: 'Established Business Financing Solutions',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 1,
      commissionRate: 'Performance-based commission',
      fundingSpeed: '7-14 days',
      maxAmount: 2000000,
      loanPurpose: ['working_capital', 'equipment', 'expansion'],
      requirements: [
        '$50,000+ annual revenue',
        '6+ months in business',
        '500+ credit score',
        'Business financing solutions'
      ],
      applicationUrl: `https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1`
    });
  }

  // Preferred Funding Group - Personal Credit Startup Funding
  if (input.creditScore >= 550 && (input.personalIncome || 0) >= 40000) {
    programs.push({
      name: 'Preferred Funding Group - Personal Credit Startup',
      amount: '$25,000 - $250,000',
      approval: 'Personal Credit, No Business History Required',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'personal_credit',
      routingPriority: 2,
      commissionRate: 'Commission-based',
      fundingSpeed: '5-10 days',
      maxAmount: 250000,
      loanPurpose: ['startup', 'equipment'],
      requirements: [
        '550+ personal credit score',
        '$40,000+ personal income',
        'Perfect for startup laundromats',
        'No business history required'
      ],
      applicationUrl: `https://preferredfundinggroup.wufoo.com/forms/z84eu6p0dp3x12/`
    });
  }

  // COMMERCIAL REAL ESTATE ($500K - $3M) - Premium Commission Deals
  
  // Eastern Funding Commercial Real Estate Division
  if (input.loanPurpose === 'commercial_real_estate' && (input.propertyValue || 0) >= 500000 && input.creditScore >= 650) {
    programs.push({
      name: 'Eastern Funding - Commercial Real Estate',
      amount: '$500,000 - $3,000,000',
      approval: 'Commercial Laundromat Properties & Acquisitions',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'commercial_re',
      routingPriority: 3,
      commissionRate: '1-2% ($10K-$60K per deal)',
      fundingSpeed: '30-45 days',
      maxAmount: 3000000,
      loanPurpose: ['commercial_real_estate', 'acquisition'],
      requirements: [
        '$500,000+ property value',
        '650+ credit score',
        '25% down payment available',
        'Commercial laundromat experience preferred'
      ],
      applicationUrl: `https://easternfunding.com/commercial-re?broker=tlfg`
    });
  }

  // Hard Money Lenders - Fast Commercial Real Estate
  if (input.loanPurpose === 'commercial_real_estate' && (input.downPaymentAvailable || 0) >= 100000 && input.creditScore >= 600) {
    programs.push({
      name: 'Commercial Hard Money Network',
      amount: '$250,000 - $5,000,000',
      approval: 'Asset-Based, Fast Closing (7-14 days)',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'hard_money',
      routingPriority: 4,
      commissionRate: '2-3% ($5K-$150K per deal)',
      fundingSpeed: '7-14 days',
      maxAmount: 5000000,
      loanPurpose: ['commercial_real_estate', 'acquisition'],
      requirements: [
        '$100,000+ down payment',
        '600+ credit score',
        '70% LTV maximum',
        'Exit strategy required'
      ],
      applicationUrl: `https://tlfg.com/hard-money-application`
    });
  }

  // BUSINESS ACQUISITIONS ($100K - $2M)
  
  // LendingClub Business Acquisition Program
  if (input.loanPurpose === 'acquisition' && input.annualRevenue >= 100000 && input.creditScore >= 680) {
    programs.push({
      name: 'LendingClub - Business Acquisition',
      amount: '$100,000 - $2,000,000',
      approval: 'Existing Business Acquisition Financing',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 5,
      commissionRate: '1.5-2.5%',
      fundingSpeed: '15-30 days',
      maxAmount: 2000000,
      loanPurpose: ['acquisition'],
      requirements: [
        '$100,000+ annual revenue',
        '680+ credit score',
        'Target business financials',
        'Industry experience preferred'
      ],
      applicationUrl: `https://lendingclub.com/business-acquisition?ref=tlfg`
    });
  }

  // EQUIPMENT FINANCING ($25K - $500K)
  
  // AAdvantage Laundry Systems - Equipment Financing Partner
  if (input.loanPurpose === 'equipment' || input.loanPurpose === 'startup') {
    programs.push({
      name: 'AAdvantage Laundry Systems - Equipment Financing',
      amount: '$50,000 - $1,000,000+',
      approval: 'Made in USA Equipment + Financing Solutions',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 3,
      commissionRate: 'Equipment + financing commission',
      fundingSpeed: 'Quote to approval process',
      maxAmount: 1000000,
      loanPurpose: ['equipment', 'startup', 'expansion'],
      requirements: [
        'Equipment purchase focus',
        'Made in USA commercial laundry equipment',
        'Comprehensive financing solutions',
        'Facebook group exclusive partnership'
      ],
      applicationUrl: `https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q`
    });
  }

  // WORKING CAPITAL & EXPANSION
  
  // Lendflow Multi-Lender Network
  if (input.annualRevenue >= 60000 && input.timeInBusiness >= 6 && input.creditScore >= 580) {
    programs.push({
      name: 'Lendflow - Multi-Lender Network',
      amount: '$10,000 - $2,000,000',
      approval: '75+ Lenders, Multiple Products',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 7,
      commissionRate: 'Revenue share',
      fundingSpeed: '5-15 days',
      maxAmount: 2000000,
      loanPurpose: ['working_capital', 'expansion', 'equipment'],
      requirements: [
        '$60,000+ annual revenue',
        '6+ months in business',
        '580+ credit score',
        'Multiple product options'
      ],
      applicationUrl: `https://lendflow.com/apply?partner=tlfg`
    });
  }

  // Fora Financial - MCA for High-Volume Locations
  if (input.annualRevenue >= 120000 && input.hasDailyCreditCardSales && input.creditScore >= 500) {
    programs.push({
      name: 'Fora Financial - Merchant Cash Advance',
      amount: '$10,000 - $1,500,000',
      approval: 'Daily Revenue-Based Funding',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'mca',
      routingPriority: 8,
      commissionRate: 'Revenue share',
      fundingSpeed: '1-3 days',
      maxAmount: 1500000,
      loanPurpose: ['working_capital', 'expansion'],
      requirements: [
        '$10,000+ monthly revenue',
        'Daily credit card processing',
        '500+ credit score',
        'High-volume locations'
      ],
      applicationUrl: `https://forafinancial.com/apply?broker=tlfg`
    });
  }

  // Business Factors - Asset-Based Lending for Large Deals
  if (input.annualRevenue >= 500000 && input.timeInBusiness >= 12 && input.hasAssets) {
    programs.push({
      name: 'Business Factors - Asset-Based Lending',
      amount: '$500,000 - $20,000,000',
      approval: 'Equipment & Inventory Collateral',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'abl',
      routingPriority: 9,
      commissionRate: '0.5-1% of facility',
      fundingSpeed: '15-30 days',
      maxAmount: 20000000,
      loanPurpose: ['working_capital', 'expansion', 'acquisition'],
      requirements: [
        '$500,000+ annual revenue',
        '12+ months in business',
        'Substantial equipment/inventory assets',
        'Credit facility secured by business assets'
      ],
      applicationUrl: `https://businessfactors.com/apply?ref=tlfg`
    });
  }

  // Advance Credit Funding - Invoice Factoring (25% Commission)
  if (input.annualRevenue >= 100000 && input.timeInBusiness >= 6 && input.hasB2BInvoices) {
    programs.push({
      name: 'Advance Credit Funding - Invoice Factoring',
      amount: '$10,000 - $10,000,000 monthly volume',
      approval: 'B2B Invoices Required - 25% Broker Commission',
      status: 'QUALIFIED',
      tier: 3,
      partnerType: 'factoring',
      routingPriority: 10,
      commissionRate: '25% of factor fee (ongoing)',
      fundingSpeed: '24-48 hours',
      maxAmount: 10000000,
      loanPurpose: ['working_capital'],
      requirements: [
        'B2B commercial invoices',
        '6+ months in business',
        'Creditworthy customers',
        'Ongoing revenue stream per invoice'
      ],
      applicationUrl: `https://advancecredit.com/apply?broker=tlfg`
    });
  }

  // If no programs qualify, suggest consultation
  if (programs.length === 0) {
    programs.push({
      name: 'Custom Financing Solutions',
      amount: 'Tailored to your needs',
      approval: 'Contact for personalized review',
      status: 'CONSULTATION_NEEDED',
      tier: 0,
      partnerType: 'bank',
      routingPriority: 99,
      fundingSpeed: 'Varies',
      maxAmount: 5000000,
      loanPurpose: ['startup', 'equipment', 'acquisition', 'commercial_real_estate', 'working_capital', 'expansion'],
      requirements: [
        'Professional consultation with Nicholas Kremers',
        'Custom financing solutions available',
        'Alternative lender network access',
        'Specialized industry expertise'
      ]
    });
  }

  const qualified = programs.filter(p => p.status === 'QUALIFIED');
  const overallQualified = qualified.length > 0;

  // Sort by routing priority (lower number = higher priority)
  qualified.sort((a, b) => (a.routingPriority || 99) - (b.routingPriority || 99));

  // Determine tier assignment based on qualification
  let primaryTier = 3;
  let reasoning = 'Alternative lending required';
  
  const tier1Qualified = qualified.filter(p => p.tier === 1);
  const tier2Qualified = qualified.filter(p => p.tier === 2);
  const tier3Qualified = qualified.filter(p => p.tier === 3);

  if (tier1Qualified.length > 0) {
    primaryTier = 1;
    reasoning = 'Qualified for premium banking with best terms';
  } else if (tier2Qualified.length > 0) {
    primaryTier = 2;
    reasoning = 'Alternative lending options available';
  }

  // Routing strategy
  const routingStrategy = {
    tier1Partners: tier1Qualified.map(p => p.name),
    tier2Partners: tier2Qualified.map(p => p.name),
    tier3Partners: tier3Qualified.map(p => p.name)
  };

  const tierAssignment = {
    primary: primaryTier,
    secondary: primaryTier === 1 ? [2, 3] : primaryTier === 2 ? [1, 3] : [1, 2],
    reasoning
  };

  return {
    programs,
    overallQualified,
    recommendedPrograms: qualified.slice(0, 5), // Top 5 recommendations
    tierAssignment,
    routingStrategy
  };
}