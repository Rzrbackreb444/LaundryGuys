// GoKapital's exact qualification requirements based on web-sourced data
export interface QualificationInput {
  annualRevenue: number;
  timeInBusiness: number; // in months
  creditScore: number;
  businessType: string;
}

export interface QualificationProgram {
  name: string;
  amount: string;
  approval: string;
  status: 'QUALIFIED' | 'NOT_QUALIFIED' | 'CONSULTATION_NEEDED';
  requirements: string[];
  applicationUrl?: string;
}

export interface QualificationResults {
  programs: QualificationProgram[];
  overallQualified: boolean;
  recommendedPrograms: QualificationProgram[];
}

export function qualifyLead(input: QualificationInput): QualificationResults {
  const programs: QualificationProgram[] = [];
  
  // Revenue-Based Business Loans (LendFoundry primary platform)
  if (input.annualRevenue >= 200000 && input.timeInBusiness >= 6) {
    programs.push({
      name: 'Revenue-Based Business Loan',
      amount: '$10,000 - $5,000,000',
      approval: '24-48 Hours with Real-time Dashboard',
      status: 'QUALIFIED',
      requirements: [
        '$200,000 annual revenue minimum',
        '6 months minimum in business',
        'AI-powered credit assessment',
        'Real-time loan tracking dashboard'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&program=revenue_based&industry=commercial_laundry`
    });
  }

  // Equipment Financing (LendFoundry primary platform)
  if (input.annualRevenue >= 200000 && input.timeInBusiness >= 6 && input.creditScore >= 550) {
    programs.push({
      name: 'Equipment Financing',
      amount: '$15,000 - $5,000,000',
      approval: '1-3 days with Real-time Tracking',
      status: 'QUALIFIED',
      requirements: [
        '$200,000 annual revenue minimum',
        '6 months minimum in business',
        '550+ FICO score required',
        'Real-time equipment monitoring dashboard'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&program=equipment&industry=commercial_laundry`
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

  // Startup Personal Credit Loans (LendFoundry platform)
  if (input.timeInBusiness < 12 && input.creditScore >= 620) {
    programs.push({
      name: 'Startup Personal Credit Loan',
      amount: '$20,000 - $750,000',
      approval: '24-48 hours with AI Assessment',
      status: 'QUALIFIED',
      requirements: [
        'Personal credit score 620+ (no business credit required)',
        'Personal income verification ($50K+ annual)',
        'No collateral required for amounts under $100K',
        'Real-time personal creditworthiness tracking',
        '1-7 years, monthly payments'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&program=personal_credit_startup&industry=commercial_laundry`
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

  const qualifiedPrograms = programs.filter(p => p.status === 'QUALIFIED');
  
  return {
    programs,
    overallQualified: qualifiedPrograms.length > 0,
    recommendedPrograms: qualifiedPrograms.slice(0, 3), // Top 3 recommendations
  };
}
