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
  
  // GoKapital Working Capital (Established Partnership)
  if (input.annualRevenue >= 360000 && input.timeInBusiness >= 6 && input.creditScore >= 500) {
    programs.push({
      name: 'GoKapital Working Capital Loan',
      amount: '$30,000 - $50,000,000',
      approval: '95% Approval Rate, 24-Hour Decisions',
      status: 'QUALIFIED',
      requirements: [
        '$30,000 monthly revenue minimum',
        '6 months minimum in business',
        'Any credit score accepted',
        'Cash business expertise'
      ],
      applicationUrl: `https://www.gokapital.com/apply?broker=nicholas_kremers&industry=laundromat`
    });
  }

  // GoKapital Equipment Financing (Established Partnership)
  if (input.annualRevenue >= 150000 && input.timeInBusiness >= 6 && input.creditScore >= 500) {
    programs.push({
      name: 'GoKapital Equipment Financing',
      amount: '$20,000 - $5,000,000',
      approval: 'Laundromat Equipment Specialist',
      status: 'QUALIFIED',
      requirements: [
        '$12,500 monthly revenue minimum',
        '6 months minimum in business',
        'Any credit score accepted',
        'Up to 7 years, rates from 7%'
      ],
      applicationUrl: `https://www.gokapital.com/apply?broker=nicholas_kremers&program=equipment`
    });
  }

  // Eastern Funding Direct Lender (Primary Partner)
  if (input.annualRevenue >= 75000 && input.timeInBusiness >= 6 && input.creditScore >= 500) {
    programs.push({
      name: 'Eastern Funding - Commercial Laundry Specialist',
      amount: '$25,000 - $500,000',
      approval: '27 Years Industry Experience - Direct Lender',
      status: 'QUALIFIED',
      requirements: [
        '$75,000 annual revenue minimum',
        '6 months minimum in business',
        '500+ credit score required',
        'Industry-leading commercial laundry lender - 24-hour XPRESS-APP approvals'
      ],
      applicationUrl: `https://www.easternfunding.com/xpress-app/?referral=tlfg`
    });
  }

  // ROK Financial Network (Secondary Option)
  if (input.annualRevenue >= 60000 && input.timeInBusiness >= 6 && input.creditScore >= 450) {
    programs.push({
      name: 'ROK Financial Partner Network',
      amount: '$10,000 - $5,000,000',
      approval: '72% Approval Rate - 75+ Lending Partners',
      status: 'QUALIFIED',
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

  const qualifiedPrograms = programs.filter(p => p.status === 'QUALIFIED');
  
  return {
    programs,
    overallQualified: qualifiedPrograms.length > 0,
    recommendedPrograms: qualifiedPrograms.slice(0, 3), // Top 3 recommendations
  };
}
