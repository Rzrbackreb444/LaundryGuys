// Multi-tier qualification system with automated partner routing
export interface QualificationInput {
  annualRevenue: number;
  timeInBusiness: number; // in months
  creditScore: number;
  businessType: string;
  loanAmount?: number;
  hasAssets?: boolean;
  hasDailyCreditCardSales?: boolean;
  hasB2BInvoices?: boolean;
}

export interface QualificationProgram {
  name: string;
  amount: string;
  approval: string;
  status: 'QUALIFIED' | 'NOT_QUALIFIED' | 'CONSULTATION_NEEDED';
  requirements: string[];
  applicationUrl?: string;
  tier: number;
  partnerType: 'bank' | 'alternative' | 'mca' | 'factoring' | 'abl';
  commissionRate?: string;
  routingPriority: number;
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
  
  // TIER 1: Primary Bank Partners (Best Terms)
  
  // Levr.ai - 100% Commission Retention (Highest Priority)
  if (input.annualRevenue >= 100000 && input.timeInBusiness >= 6 && input.creditScore >= 650) {
    programs.push({
      name: 'Levr.ai Premium Banking Network',
      amount: '$100,000 - $5,000,000',
      approval: '50+ Lenders, 100% Commission Retention',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 1,
      commissionRate: '100% retention (0.5-2%)',
      requirements: [
        '$100,000+ annual revenue',
        '6+ months in business',
        '650+ credit score preferred',
        'Automated API integration, 24-48 hour decisions'
      ],
      applicationUrl: `https://levr.ai/apply?partner=tlfg&industry=commercial_laundry`
    });
  }

  // LendingClub API Integration (Developer Program)
  if (input.annualRevenue >= 75000 && input.timeInBusiness >= 12 && input.creditScore >= 600) {
    programs.push({
      name: 'LendingClub Developer Network',
      amount: '$25,000 - $500,000',
      approval: 'API Integration, Real-time Decisions',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 2,
      commissionRate: 'Performance-based',
      requirements: [
        '$75,000+ annual revenue',
        '12+ months in business',
        '600+ credit score',
        'Automated underwriting through API'
      ],
      applicationUrl: `https://www.lendingclub.com/apply?ref=tlfg_api`
    });
  }

  // Lendflow Embedded Credit (75+ Lender Network)
  if (input.annualRevenue >= 60000 && input.timeInBusiness >= 6 && input.creditScore >= 580) {
    programs.push({
      name: 'Lendflow Multi-Lender Network',
      amount: '$10,000 - $2,000,000',
      approval: '75+ Lenders, 42% Faster Funding',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 3,
      commissionRate: 'Revenue share',
      requirements: [
        '$60,000+ annual revenue',
        '6+ months in business',
        '580+ credit score',
        'Embedded credit infrastructure'
      ],
      applicationUrl: `https://lendflow.com/apply?partner=tlfg`
    });
  }

  // TIER 2: Alternative Lending (Secondary Options)
  
  // Fora Financial - MCA Specialist
  if (input.annualRevenue >= 120000 && input.timeInBusiness >= 6 && input.creditScore >= 500 && input.hasDailyCreditCardSales) {
    programs.push({
      name: 'Fora Financial - Merchant Cash Advance',
      amount: '$10,000 - $1,500,000',
      approval: 'Daily Credit Card Sales Required',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'mca',
      routingPriority: 4,
      commissionRate: 'Revenue share',
      requirements: [
        '$10,000+ monthly revenue',
        '6+ months in business',
        '500+ credit score',
        'Daily credit card processing required'
      ],
      applicationUrl: `https://forafinancial.com/apply?broker=tlfg`
    });
  }

  // Business Factors - Asset-Based Lending
  if (input.annualRevenue >= 500000 && input.timeInBusiness >= 12 && input.hasAssets) {
    programs.push({
      name: 'Business Factors - Asset-Based Lending',
      amount: '$500,000 - $20,000,000',
      approval: 'Equipment & Inventory Collateral',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'abl',
      routingPriority: 5,
      commissionRate: '0.5-1% of facility',
      requirements: [
        '$500,000+ annual revenue',
        '12+ months in business',
        'Substantial equipment/inventory assets',
        'Credit facility secured by business assets'
      ],
      applicationUrl: `https://businessfactors.com/apply?ref=tlfg`
    });
  }

  // TIER 3: Invoice-Based Financing
  
  // Advance Credit Funding - Factoring (25% Commission)
  if (input.annualRevenue >= 100000 && input.timeInBusiness >= 6 && input.hasB2BInvoices) {
    programs.push({
      name: 'Advance Credit Funding - Invoice Factoring',
      amount: '$10,000 - $10,000,000 monthly volume',
      approval: 'B2B Invoices Required - 25% Broker Commission',
      status: 'QUALIFIED',
      tier: 3,
      partnerType: 'factoring',
      routingPriority: 6,
      commissionRate: '25% of factor fee (ongoing)',
      requirements: [
        'B2B commercial invoices',
        '6+ months in business',
        'Creditworthy customers',
        'Ongoing revenue stream per invoice'
      ],
      applicationUrl: `https://advancecredit.com/apply?broker=tlfg`
    });
  }

  // Legacy Partners (Maintained for comparison)
  
  // Eastern Funding Direct Lender
  if (input.annualRevenue >= 75000 && input.timeInBusiness >= 6 && input.creditScore >= 500) {
    programs.push({
      name: 'Eastern Funding - Commercial Laundry Specialist',
      amount: '$25,000 - $500,000',
      approval: '27 Years Industry Experience - Direct Lender',
      status: 'QUALIFIED',
      tier: 1,
      partnerType: 'bank',
      routingPriority: 7,
      commissionRate: '1-3%',
      requirements: [
        '$75,000+ annual revenue',
        '6+ months in business',
        '500+ credit score',
        '24-hour XPRESS-APP approvals'
      ],
      applicationUrl: `https://www.easternfunding.com/xpress-app/?referral=tlfg`
    });
  }

  // ROK Financial Network (Legacy Secondary Option)
  if (input.annualRevenue >= 60000 && input.timeInBusiness >= 6 && input.creditScore >= 450) {
    programs.push({
      name: 'ROK Financial Partner Network',
      amount: '$10,000 - $5,000,000',
      approval: '72% Approval Rate - 75+ Lending Partners',
      status: 'QUALIFIED',
      tier: 2,
      partnerType: 'alternative',
      routingPriority: 8,
      commissionRate: '2-4%',
      requirements: [
        '$60,000 annual revenue minimum',
        '6 months minimum in business',
        'Bad credit accepted (450+ FICO)',
        'Equipment financing specialist - 2-5 day funding, up to 7-year terms'
      ],
      applicationUrl: `https://www.rok.biz/?partner=tlfg_commercial_laundry`
    });
  }

  // Lendio Personal Loans (Startup Friendly)
  if (input.timeInBusiness < 12 && input.creditScore >= 580) {
    programs.push({
      name: 'Lendio Personal Loan Options',
      amount: '$1,000 - $100,000',
      approval: 'Personal Credit Network',
      status: 'QUALIFIED',
      requirements: [
        'Personal credit score 580+',
        'No business credit required',
        'Personal income verification',
        'Perfect for startup funding'
      ],
      applicationUrl: `https://www.lendio.com/apply?broker=nicholas_kremers&program=personal_startup`
    });
  }

  // Clean Laundry Funding (Laundromat Specialists)
  if (input.annualRevenue >= 120000 && input.timeInBusiness >= 6 && input.creditScore >= 550) {
    programs.push({
      name: 'Clean Laundry Funding Specialist',
      amount: '$25,000 - $2,000,000',
      approval: 'Laundromat Industry Expert',
      status: 'QUALIFIED',
      requirements: [
        '$10,000 monthly revenue minimum',
        '6 months minimum in business',
        '550+ FICO score required',
        'Laundromat equipment and acquisition specialist'
      ],
      applicationUrl: `https://cleanlaundryfunding.com/apply?broker=nicholas_kremers&industry=laundromat`
    });
  }

  // SBA Business Term Loans (LendFoundry platform)
  if (input.annualRevenue >= 200000 && input.timeInBusiness >= 18 && input.creditScore >= 650) {
    programs.push({
      name: 'SBA Business Term Loan',
      amount: '$30,000 - $500,000',
      approval: '3-5 days with Real-time Tracking',
      status: 'QUALIFIED',
      requirements: [
        '$200,000 annual revenue minimum',
        '18 months minimum in business',
        '650+ FICO score required',
        'Real-time application tracking',
        'Up to 10 years, monthly payments'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&program=sba&industry=commercial_laundry`
    });
  }

  // Startup Personal Credit Loans (Taycor Financial - best for startups)
  if (input.timeInBusiness < 12 && input.creditScore >= 600) {
    programs.push({
      name: 'Startup Personal Credit Loan',
      amount: '$10,000 - $500,000',
      approval: '24-48 hours approval',
      status: 'QUALIFIED',
      requirements: [
        'Personal credit score 600+ (no business credit required)',
        'Personal income verification ($50K+ annual)',
        'No minimum time in business required',
        'No minimum revenue requirements',
        '4 months - 5 years, monthly payments'
      ],
      applicationUrl: `https://www.taycorfinancial.com/apply?broker=nicholas_kremers&program=startup`
    });
  }

  // Business Line of Credit (LendFoundry platform)
  if (input.annualRevenue >= 200000 && input.timeInBusiness >= 12 && input.creditScore >= 550) {
    programs.push({
      name: 'Business Line of Credit',
      amount: '$5,000 - $250,000',
      approval: '24-48 hours with Real-time Dashboard',
      status: 'QUALIFIED',
      requirements: [
        '$200,000 annual revenue minimum',
        '12 months minimum in business',
        '550+ FICO score minimum',
        'Real-time credit line monitoring',
        'Flexible draw and repayment terms'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&program=line_of_credit&industry=commercial_laundry`
    });
  }

  // Hard Money/Fix & Flip (GoKapital's exact requirements)
  if (input.creditScore >= 640) {
    programs.push({
      name: 'Hard Money/Fix & Flip',
      amount: '$100,000 - $50,000,000',
      approval: '2-4 weeks closing',
      status: 'QUALIFIED',
      requirements: [
        '$150,000 minimum property value',
        '640+ for experienced investors, higher for beginners',
        '65-80% LTV (up to 100% rehab funds)',
        '6-24 months, interest-only payments',
        '7-14% depending on experience and risk'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=hard_money`
    });
  }

  // Commercial Real Estate Mortgages (GoKapital's exact requirements)
  if (input.creditScore >= 650) {
    programs.push({
      name: 'Commercial Real Estate Mortgage',
      amount: '$100,000 - $50,000,000',
      approval: '3-4 weeks closing',
      status: 'QUALIFIED',
      requirements: [
        '$150,000 minimum property value',
        '650+ for experienced investors',
        '70-75% LTV for income-producing properties',
        '5-30 years terms',
        '7-14% depending on property type'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=commercial_mortgage`
    });
  }

  // If no programs qualify, suggest consultation
  if (programs.length === 0) {
    programs.push({
      name: 'Custom Financing Solutions',
      amount: 'Tailored to your needs',
      approval: 'Contact for personalized review',
      status: 'CONSULTATION_NEEDED',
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
