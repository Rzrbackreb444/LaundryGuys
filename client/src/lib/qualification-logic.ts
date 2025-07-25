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
  
  // Revenue-Based Business Loans (GoKapital primary, LendFoundry alternative)
  if (input.annualRevenue >= 360000 && input.timeInBusiness >= 12) {
    programs.push({
      name: 'Revenue-Based Business Loan',
      amount: '$20,000 - $5,000,000',
      approval: '24 Hours (Same-day funding available)',
      status: 'QUALIFIED',
      requirements: [
        '$360,000 annual revenue ($30K monthly minimum)',
        '1 year minimum in business',
        'No minimum FICO requirement',
        '3-18 months, daily/weekly payments'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=revenue_based`
    });
  } else if (input.annualRevenue >= 200000 && input.timeInBusiness >= 6) {
    // LendFoundry alternative for lower revenue businesses
    programs.push({
      name: 'LendFoundry Alternative Lending',
      amount: '$10,000 - $2,000,000',
      approval: '24-48 Hours with Real-time Dashboard',
      status: 'QUALIFIED',
      requirements: [
        '$200,000 annual revenue minimum',
        '6 months minimum in business',
        'AI-powered credit assessment',
        'Real-time loan tracking dashboard'
      ],
      applicationUrl: `https://lendfoundry.com/apply?broker=nicholas_kremers&industry=commercial_laundry`
    });
  }

  // Equipment Financing (GoKapital's exact requirements)
  if (input.annualRevenue >= 360000 && input.timeInBusiness >= 12 && input.creditScore >= 580) {
    programs.push({
      name: 'Equipment Financing',
      amount: '$20,000 - $5,000,000',
      approval: '1-2 days approval, 1-3 days funding',
      status: 'QUALIFIED',
      requirements: [
        '$360,000 annual revenue ($30K monthly minimum)',
        '1 year minimum in business',
        '580+ FICO score required',
        '1-5 years, monthly payments, 60-95% financing'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=equipment`
    });
  } else if (input.annualRevenue >= 200000 && input.timeInBusiness >= 6 && input.creditScore >= 550) {
    // LendFoundry equipment financing alternative
    programs.push({
      name: 'LendFoundry Equipment Financing',
      amount: '$15,000 - $3,000,000',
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

  // SBA Business Term Loans (GoKapital's exact requirements)
  if (input.annualRevenue >= 240000 && input.timeInBusiness >= 24 && input.creditScore >= 680) {
    programs.push({
      name: 'SBA Business Term Loan',
      amount: '$30,000 - $150,000',
      approval: '1-2 business days, 1-2 weeks funding',
      status: 'QUALIFIED',
      requirements: [
        '$240,000 annual revenue ($20K monthly minimum)',
        '2 years minimum in business',
        '680+ FICO score required',
        'Must show at least 10% profit on taxes',
        'Up to 10 years, monthly payments'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=sba`
    });
  }

  // Startup Personal Loans (GoKapital's exact requirements)
  if (input.timeInBusiness < 12 && input.creditScore >= 680 && input.annualRevenue >= 50000) {
    programs.push({
      name: 'Startup Personal Loan',
      amount: '$20,000 - $500,000',
      approval: '24 hours, 1-2 weeks funding',
      status: 'QUALIFIED',
      requirements: [
        '$50,000+ annual income (taxes or paystubs)',
        '680+ Experian FICO score',
        'Strong credit history, less than 35% utilization',
        'Minimal recent inquiries',
        '1-5 years, monthly payments'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=startup`
    });
  }

  // Business Line of Credit (GoKapital's exact requirements)
  if (input.annualRevenue >= 240000 && input.timeInBusiness >= 24 && input.creditScore >= 550) {
    programs.push({
      name: 'Business Line of Credit',
      amount: '$5,000 - $55,000',
      approval: '24 hours, same-day funding',
      status: 'QUALIFIED',
      requirements: [
        '$240,000 annual revenue ($20K monthly minimum)',
        '2 years minimum in business',
        '550+ FICO score minimum',
        '6, 9, or 12 months, weekly payments'
      ],
      applicationUrl: `https://www.gokapital.com/apply?affiliate=nicholas_kremers&program=line_of_credit`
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
