// Partner routing and management system
import { QualificationInput, QualificationResults } from './qualification-logic';

export interface PartnerConfig {
  id: string;
  name: string;
  tier: number;
  type: 'bank' | 'alternative' | 'mca' | 'factoring' | 'abl';
  apiEndpoint?: string;
  commissionRate: number;
  retentionRate: number; // For Levr.ai 100% retention
  minCreditScore?: number;
  minRevenue?: number;
  minTimeInBusiness?: number;
  maxDealSize?: number;
  isActive: boolean;
  setupComplete: boolean;
}

export interface RoutingResult {
  primaryPartner: PartnerConfig | null;
  backupPartners: PartnerConfig[];
  routingReason: string;
  expectedCommission: number;
}

// Default partner configurations based on your research
export const DEFAULT_PARTNERS: PartnerConfig[] = [
  // TIER 1: Primary Bank Partners
  {
    id: 'levr-ai',
    name: 'Levr.ai Premium Banking Network',
    tier: 1,
    type: 'bank',
    commissionRate: 0.015, // 1.5% average
    retentionRate: 1.0, // 100% retention
    minCreditScore: 650,
    minRevenue: 100000,
    minTimeInBusiness: 6,
    maxDealSize: 5000000,
    isActive: true,
    setupComplete: false
  },
  {
    id: 'lending-club',
    name: 'LendingClub Developer Network',
    tier: 1,
    type: 'bank',
    commissionRate: 0.012, // 1.2% average
    retentionRate: 1.0,
    minCreditScore: 600,
    minRevenue: 75000,
    minTimeInBusiness: 12,
    maxDealSize: 500000,
    isActive: true,
    setupComplete: false
  },
  {
    id: 'lendflow',
    name: 'Lendflow Multi-Lender Network',
    tier: 1,
    type: 'bank',
    commissionRate: 0.01, // 1% average
    retentionRate: 1.0,
    minCreditScore: 580,
    minRevenue: 60000,
    minTimeInBusiness: 6,
    maxDealSize: 2000000,
    isActive: true,
    setupComplete: false
  },
  
  // TIER 2: Alternative Lending
  {
    id: 'fora-financial',
    name: 'Fora Financial - Merchant Cash Advance',
    tier: 2,
    type: 'mca',
    commissionRate: 0.025, // 2.5% average
    retentionRate: 1.0,
    minCreditScore: 500,
    minRevenue: 120000,
    minTimeInBusiness: 6,
    maxDealSize: 1500000,
    isActive: true,
    setupComplete: false
  },
  {
    id: 'business-factors',
    name: 'Business Factors - Asset-Based Lending',
    tier: 2,
    type: 'abl',
    commissionRate: 0.0075, // 0.75% of facility
    retentionRate: 1.0,
    minCreditScore: 600,
    minRevenue: 500000,
    minTimeInBusiness: 12,
    maxDealSize: 20000000,
    isActive: true,
    setupComplete: false
  },
  
  // TIER 3: Invoice-Based
  {
    id: 'advance-credit',
    name: 'Advance Credit Funding - Invoice Factoring',
    tier: 3,
    type: 'factoring',
    commissionRate: 0.0075, // 25% of 3% factor fee = 0.75%
    retentionRate: 1.0,
    minCreditScore: 550,
    minRevenue: 100000,
    minTimeInBusiness: 6,
    maxDealSize: 10000000,
    isActive: true,
    setupComplete: false
  },
  
  // Legacy Partners
  {
    id: 'eastern-funding',
    name: 'Eastern Funding - Commercial Laundry Specialist',
    tier: 1,
    type: 'bank',
    commissionRate: 0.02, // 2% average
    retentionRate: 1.0,
    minCreditScore: 500,
    minRevenue: 75000,
    minTimeInBusiness: 6,
    maxDealSize: 500000,
    isActive: true,
    setupComplete: false
  }
];

export class PartnerRouter {
  private partners: PartnerConfig[];

  constructor(partners: PartnerConfig[] = DEFAULT_PARTNERS) {
    this.partners = partners.filter(p => p.isActive);
  }

  routeLead(input: QualificationInput, results: QualificationResults): RoutingResult {
    const eligiblePartners = this.getEligiblePartners(input);
    
    if (eligiblePartners.length === 0) {
      return {
        primaryPartner: null,
        backupPartners: [],
        routingReason: 'No partners match qualification criteria',
        expectedCommission: 0
      };
    }

    // Sort by tier (1 first), then by commission rate (higher first)
    eligiblePartners.sort((a, b) => {
      if (a.tier !== b.tier) return a.tier - b.tier;
      return (b.commissionRate * b.retentionRate) - (a.commissionRate * a.retentionRate);
    });

    const primaryPartner = eligiblePartners[0];
    const backupPartners = eligiblePartners.slice(1, 4); // Top 3 backups

    const expectedDealSize = this.estimateDealSize(input);
    const expectedCommission = expectedDealSize * primaryPartner.commissionRate * primaryPartner.retentionRate;

    return {
      primaryPartner,
      backupPartners,
      routingReason: `Tier ${primaryPartner.tier} routing: ${primaryPartner.name} offers ${(primaryPartner.commissionRate * primaryPartner.retentionRate * 100).toFixed(1)}% effective commission`,
      expectedCommission
    };
  }

  private getEligiblePartners(input: QualificationInput): PartnerConfig[] {
    return this.partners.filter(partner => {
      // Check basic qualification criteria
      if (partner.minCreditScore && input.creditScore < partner.minCreditScore) return false;
      if (partner.minRevenue && input.annualRevenue < partner.minRevenue) return false;
      if (partner.minTimeInBusiness && input.timeInBusiness < partner.minTimeInBusiness) return false;
      
      // Check deal size limits
      const estimatedDeal = this.estimateDealSize(input);
      if (partner.maxDealSize && estimatedDeal > partner.maxDealSize) return false;
      
      // Check specific requirements
      if (partner.type === 'mca' && !input.hasDailyCreditCardSales) return false;
      if (partner.type === 'abl' && !input.hasAssets) return false;
      if (partner.type === 'factoring' && !input.hasB2BInvoices) return false;
      
      return true;
    });
  }

  private estimateDealSize(input: QualificationInput): number {
    if (input.loanAmount) return input.loanAmount;
    
    // Estimate based on annual revenue
    if (input.annualRevenue >= 1000000) return 500000;
    if (input.annualRevenue >= 500000) return 250000;
    if (input.annualRevenue >= 200000) return 150000;
    return 75000;
  }

  getPartnerById(id: string): PartnerConfig | undefined {
    return this.partners.find(p => p.id === id);
  }

  updatePartnerStatus(id: string, setupComplete: boolean): void {
    const partner = this.getPartnerById(id);
    if (partner) {
      partner.setupComplete = setupComplete;
    }
  }

  getSetupProgress(): { total: number; completed: number; percentage: number } {
    const total = this.partners.length;
    const completed = this.partners.filter(p => p.setupComplete).length;
    return {
      total,
      completed,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }
}

// Singleton instance for the app
export const partnerRouter = new PartnerRouter();

// Commission calculation utilities
export function calculateExpectedMonthlyRevenue(
  leadsPerMonth: number,
  averageDealSize: number,
  conversionRate: number,
  averageCommissionRate: number
): number {
  const fundeDealsPerMonth = leadsPerMonth * (conversionRate / 100);
  return fundeDealsPerMonth * averageDealSize * averageCommissionRate;
}

export function getRevenueProjections(setupMonth: number = 1): {
  month: number;
  leads: number;
  funded: number;
  revenue: number;
}[] {
  const projections = [];
  const baseLeads = 20;
  const growthRate = 1.5;
  const conversionRate = 0.25; // 25%
  const averageDealSize = 300000;
  const averageCommission = 0.015; // 1.5%

  for (let month = setupMonth; month <= setupMonth + 11; month++) {
    const leads = Math.round(baseLeads * Math.pow(growthRate, month - setupMonth));
    const funded = Math.round(leads * conversionRate);
    const revenue = funded * averageDealSize * averageCommission;
    
    projections.push({
      month: month - setupMonth + 1,
      leads,
      funded,
      revenue: Math.round(revenue)
    });
  }

  return projections;
}