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
  
  // ROK Financial - Primary Personal Credit Partner (Proven 72% Approval Rate)
  if (input.creditScore >= 550 && (input.personalIncome || 0) >= 40000) {
    programs.push({
      name: 'ROK Financial - Personal Credit Startup Funding',
      amount: '$25,000 - $150,000',
      approval: 'Proven 72% Approval Rate - No Business History Required',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'personal_credit',
      routingPriority: 1,
      commissionRate: '1.5-3% ($750-$4,500 per deal)',
      fundingSpeed: '5-10 days',
      maxAmount: 150000,
      loanPurpose: ['startup', 'equipment', 'working_capital'],
      requirements: [
        '550+ personal credit score',
        '$40,000+ personal income',
        'Debt-to-income under 40%',
        'Perfect for first-time laundromat owners'
      ],
      applicationUrl: `https://rokfinancial.com/apply?ref=tlfg`
    });
  }

  // Preferred Funding Group - Premium Personal Credit (Higher Amounts)
  if (input.creditScore >= 600 && (input.personalIncome || 0) >= 50000) {
    programs.push({
      name: 'Preferred Funding Group - Premium Personal Credit',
      amount: '$50,000 - $250,000',
      approval: 'Higher Amounts, No Business History Required',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'personal_credit',
      routingPriority: 2,
      commissionRate: '2-4% ($2,000-$10,000 per deal)',
      fundingSpeed: '3-7 days',
      maxAmount: 250000,
      loanPurpose: ['startup', 'equipment'],
      requirements: [
        '600+ personal credit score',
        '$50,000+ personal income',
        'Higher loan amounts available',
        'Premium equipment packages'
      ],
      applicationUrl: `https://preferredfunding.com/apply?broker=tlfg`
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
  
  // Eastern Funding - Strategic Commercial Partner (27 Years Laundry Specialization)
  if (input.creditScore >= 500 && input.annualRevenue >= 75000) {
    programs.push({
      name: 'Eastern Funding - Commercial Laundry Specialist',
      amount: '$25,000 - $500,000',
      approval: '27 Years Industry Expertise - Equipment & Business Loans',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 3,
      commissionRate: '1.5-3% ($750-$15,000 per deal)',
      fundingSpeed: '24-48 hours XPRESS-APP',
      maxAmount: 500000,
      loanPurpose: ['equipment', 'expansion', 'working_capital'],
      requirements: [
        '500+ credit score',
        '$75,000+ annual revenue for business loans',
        'Industry-specific expertise',
        'Fastest approval in commercial laundry'
      ],
      applicationUrl: `https://easternfunding.com/xpress-app?ref=tlfg`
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