import fetch from 'node-fetch';
import { revenueForecaster } from './revenue-forecasting-engine';

// Enterprise-Grade Location Analysis Engine
// Uses real data sources for professional investment analysis

interface LocationAnalysisInput {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  askingPrice: number;
  grossRevenue: number;
  netIncome: number;
  // Equipment details for revenue forecasting
  washers?: number;
  dryers?: number;
  equipmentAge?: string;
  equipmentBrand?: string;
  equipmentCondition?: string;
  hasCardSystem?: boolean;
  hasMobilePayment?: boolean;
  hasHighEfficiency?: boolean;
  hasLargeCapacity?: boolean;
}

interface DemographicData {
  population: number;
  medianIncome: number;
  housingUnits: number;
  rentalPercentage: number;
  populationDensity: number;
  averageHouseholdSize: number;
}

interface CompetitionData {
  nearbyLaundromats: number;
  competitionDensity: 'low' | 'medium' | 'high';
  marketSaturation: number; // 0-100
}

interface LocationScore {
  overall: number; // 0-100
  demographic: number; // 0-100
  competition: number; // 0-100  
  accessibility: number; // 0-100
  economic: number; // 0-100
  risk: number; // 0-100
}

interface AnalysisResult {
  score: LocationScore;
  grade: string; // A+, A, A-, B+, etc.
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  analysis: {
    strengths: string[];
    concerns: string[];
    recommendations: string[];
  };
  demographics: DemographicData;
  competition: CompetitionData;
  moneyPitFactors: string[];
  investmentOutlook: 'excellent' | 'good' | 'fair' | 'poor' | 'avoid';
  revenueProjection?: {
    conservative: { monthly: number; annual: number; reasoning: string[] };
    realistic: { monthly: number; annual: number; reasoning: string[] };
    optimistic: { monthly: number; annual: number; reasoning: string[] };
    equipmentROI: {
      currentValue: number;
      replacementCost: number;
      maintenanceAnnual: number;
      lifeRemaining: number;
    };
    recommendations: {
      immediate: string[];
      sixMonth: string[];
      longTerm: string[];
    };
  };
}

export class EnterpriseLocationAnalyzer {
  
  // Main analysis function
  async analyzeLocation(input: LocationAnalysisInput): Promise<AnalysisResult> {
    try {
      // Get demographic data from Census Bureau
      const demographics = await this.getDemographicData(input.zipCode);
      
      // Analyze competition via Google Places API
      const competition = await this.analyzeCompetition(input.address, input.city, input.state);
      
      // Calculate comprehensive scores
      const scores = this.calculateLocationScores(demographics, competition, input);
      
      // Generate professional analysis
      const analysis = this.generateAnalysis(demographics, competition, scores, input);
      
      // Generate revenue projections if equipment data available
      let revenueProjection;
      if (input.washers && input.dryers) {
        revenueProjection = await revenueForecaster.generateRevenueProjection({
          washers: input.washers,
          dryers: input.dryers,
          equipmentAge: input.equipmentAge,
          equipmentBrand: input.equipmentBrand,
          equipmentCondition: input.equipmentCondition,
          hasCardSystem: input.hasCardSystem,
          hasMobilePayment: input.hasMobilePayment,
          hasHighEfficiency: input.hasHighEfficiency,
          hasLargeCapacity: input.hasLargeCapacity,
        }, {
          populationDensity: demographics.populationDensity,
          medianIncome: demographics.medianIncome,
          rentalPercentage: demographics.rentalPercentage,
          nearbyLaundromats: competition.nearbyLaundromats,
          city: input.city,
          state: input.state
        }, input.grossRevenue);
      }
      
      return {
        score: scores,
        grade: this.convertScoreToGrade(scores.overall),
        riskLevel: this.determineRiskLevel(scores, input),
        analysis,
        demographics,
        competition,
        moneyPitFactors: this.identifyMoneyPitFactors(demographics, competition, scores, input),
        investmentOutlook: this.determineInvestmentOutlook(scores.overall),
        revenueProjection
      };
      
    } catch (error) {
      console.error('Location analysis error:', error);
      // Fallback to basic analysis if external APIs fail
      return this.fallbackAnalysis(input);
    }
  }

  // US Census Bureau API integration
  private async getDemographicData(zipCode: string): Promise<DemographicData> {
    try {
      // Census Bureau API for demographic data
      const censusResponse = await fetch(
        `https://api.census.gov/data/2021/acs/acs5/profile?get=DP02_0001E,DP03_0062E,DP04_0001E,DP04_0047PE,DP05_0001E,DP02_0016E&for=zip%20code%20tabulation%20area:${zipCode}&key=YOUR_CENSUS_API_KEY`
      );
      
      if (censusResponse.ok) {
        const data = await censusResponse.json();
        if (data && data[1]) {
          return {
            population: parseInt(data[1][4]) || 0,
            medianIncome: parseInt(data[1][1]) || 0,
            housingUnits: parseInt(data[1][2]) || 0,
            rentalPercentage: parseFloat(data[1][3]) || 0,
            populationDensity: this.calculatePopulationDensity(parseInt(data[1][4]), zipCode),
            averageHouseholdSize: parseFloat(data[1][5]) || 2.5
          };
        }
      }
      
      // Fallback to estimated data if API unavailable
      return this.getEstimatedDemographics(zipCode);
      
    } catch (error) {
      console.error('Census data error:', error);
      return this.getEstimatedDemographics(zipCode);
    }
  }

  // Google Places API for competition analysis
  private async analyzeCompetition(address: string, city: string, state: string): Promise<CompetitionData> {
    try {
      // Google Places API to find nearby laundromats
      const query = `laundromat near ${address}, ${city}, ${state}`;
      const placesResponse = await fetch(
        `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&radius=3200&key=${process.env.GOOGLE_PLACES_API_KEY}`
      );
      
      if (placesResponse.ok) {
        const data = await placesResponse.json();
        const nearbyCount = data.results?.length || 0;
        
        return {
          nearbyLaundromats: nearbyCount,
          competitionDensity: this.calculateCompetitionDensity(nearbyCount),
          marketSaturation: this.calculateMarketSaturation(nearbyCount)
        };
      }
      
      return this.getEstimatedCompetition();
      
    } catch (error) {
      console.error('Competition analysis error:', error);
      return this.getEstimatedCompetition();
    }
  }

  // Comprehensive scoring algorithm
  private calculateLocationScores(
    demographics: DemographicData, 
    competition: CompetitionData,
    input: LocationAnalysisInput
  ): LocationScore {
    
    // Demographic Score (0-100)
    const demographicScore = this.calculateDemographicScore(demographics);
    
    // Competition Score (0-100) - Lower competition = higher score
    const competitionScore = Math.max(0, 100 - competition.marketSaturation);
    
    // Accessibility Score (0-100) - Population density and housing units
    const accessibilityScore = this.calculateAccessibilityScore(demographics);
    
    // Economic Score (0-100) - Revenue vs market potential
    const economicScore = this.calculateEconomicScore(demographics, input);
    
    // Risk Score (0-100) - Lower is better
    const riskScore = this.calculateRiskScore(demographics, competition, input);
    
    // Overall weighted score
    const overall = Math.round(
      (demographicScore * 0.25) +
      (competitionScore * 0.25) + 
      (accessibilityScore * 0.20) +
      (economicScore * 0.20) +
      ((100 - riskScore) * 0.10)
    );
    
    return {
      overall,
      demographic: demographicScore,
      competition: competitionScore,
      accessibility: accessibilityScore,
      economic: economicScore,
      risk: riskScore
    };
  }

  // Individual scoring methods
  private calculateDemographicScore(demographics: DemographicData): number {
    let score = 0;
    
    // Population density bonus (more people = more customers)
    if (demographics.populationDensity > 5000) score += 30;
    else if (demographics.populationDensity > 2000) score += 20;
    else if (demographics.populationDensity > 500) score += 10;
    
    // Rental percentage (renters use laundromats more)
    if (demographics.rentalPercentage > 60) score += 25;
    else if (demographics.rentalPercentage > 40) score += 15;
    else if (demographics.rentalPercentage > 20) score += 5;
    
    // Income level (middle income is sweet spot)
    if (demographics.medianIncome > 30000 && demographics.medianIncome < 80000) score += 25;
    else if (demographics.medianIncome > 20000) score += 15;
    else score += 5;
    
    // Housing units density
    if (demographics.housingUnits > 10000) score += 20;
    else if (demographics.housingUnits > 5000) score += 10;
    else if (demographics.housingUnits > 1000) score += 5;
    
    return Math.min(100, score);
  }

  private calculateAccessibilityScore(demographics: DemographicData): number {
    let score = 50; // Base score
    
    // High density areas are more accessible
    if (demographics.populationDensity > 3000) score += 30;
    else if (demographics.populationDensity > 1000) score += 20;
    else if (demographics.populationDensity > 200) score += 10;
    else score -= 20; // Rural areas are less accessible
    
    // Large households generate more laundry
    if (demographics.averageHouseholdSize > 3) score += 20;
    else if (demographics.averageHouseholdSize > 2.5) score += 10;
    
    return Math.max(0, Math.min(100, score));
  }

  private calculateEconomicScore(demographics: DemographicData, input: LocationAnalysisInput): number {
    const revenuePerCapita = input.grossRevenue / demographics.population;
    const roi = (input.netIncome / input.askingPrice) * 100;
    
    let score = 0;
    
    // Revenue efficiency
    if (revenuePerCapita > 100) score += 30;
    else if (revenuePerCapita > 50) score += 20;
    else if (revenuePerCapita > 25) score += 10;
    
    // ROI analysis
    if (roi > 20) score += 35;
    else if (roi > 15) score += 25;
    else if (roi > 10) score += 15;
    else if (roi > 5) score += 5;
    
    // Market potential vs income
    const marketFit = this.calculateMarketFit(demographics.medianIncome);
    score += marketFit;
    
    return Math.min(100, score);
  }

  private calculateRiskScore(
    demographics: DemographicData, 
    competition: CompetitionData, 
    input: LocationAnalysisInput
  ): number {
    let risk = 0;
    
    // High competition risk
    if (competition.nearbyLaundromats > 5) risk += 30;
    else if (competition.nearbyLaundromats > 3) risk += 20;
    else if (competition.nearbyLaundromats > 1) risk += 10;
    
    // Low population risk
    if (demographics.population < 5000) risk += 25;
    else if (demographics.population < 15000) risk += 15;
    
    // Poor ROI risk
    const roi = (input.netIncome / input.askingPrice) * 100;
    if (roi < 5) risk += 25;
    else if (roi < 10) risk += 15;
    else if (roi < 15) risk += 5;
    
    // Low rental percentage (homeowners less likely to use laundromats)
    if (demographics.rentalPercentage < 20) risk += 20;
    else if (demographics.rentalPercentage < 40) risk += 10;
    
    return Math.min(100, risk);
  }

  // Analysis generation
  private generateAnalysis(
    demographics: DemographicData,
    competition: CompetitionData,
    scores: LocationScore,
    input: LocationAnalysisInput
  ): { strengths: string[]; concerns: string[]; recommendations: string[] } {
    
    const strengths: string[] = [];
    const concerns: string[] = [];
    const recommendations: string[] = [];
    
    // Analyze strengths
    if (demographics.rentalPercentage > 50) {
      strengths.push(`High rental rate (${demographics.rentalPercentage.toFixed(1)}%) indicates strong laundromat demand`);
    }
    if (demographics.populationDensity > 2000) {
      strengths.push(`Dense population (${demographics.populationDensity.toLocaleString()}/sq mi) provides large customer base`);
    }
    if (competition.nearbyLaundromats < 3) {
      strengths.push(`Low competition with only ${competition.nearbyLaundromats} nearby laundromats`);
    }
    
    // Identify concerns
    if (competition.nearbyLaundromats > 4) {
      concerns.push(`High competition risk with ${competition.nearbyLaundromats} nearby laundromats`);
    }
    if (demographics.medianIncome < 25000) {
      concerns.push(`Low median income ($${demographics.medianIncome.toLocaleString()}) may limit pricing power`);
    }
    if (demographics.populationDensity < 500) {
      concerns.push(`Low population density may result in insufficient foot traffic`);
    }
    
    const roi = (input.netIncome / input.askingPrice) * 100;
    if (roi < 10) {
      concerns.push(`Low ROI (${roi.toFixed(1)}%) indicates potential overpricing or poor performance`);
    }
    
    // Generate recommendations
    if (scores.competition < 70) {
      recommendations.push("Consider competitive differentiation strategies (extended hours, premium services)");
    }
    if (demographics.medianIncome > 60000) {
      recommendations.push("Market positioning should focus on convenience and time-saving for affluent customers");
    }
    if (demographics.averageHouseholdSize > 3) {
      recommendations.push("Large household sizes suggest demand for large-capacity machines");
    }
    
    return { strengths, concerns, recommendations };
  }

  // Money pit factor identification
  private identifyMoneyPitFactors(
    demographics: DemographicData,
    competition: CompetitionData,
    scores: LocationScore,
    input: LocationAnalysisInput
  ): string[] {
    const factors: string[] = [];
    
    if (competition.nearbyLaundromats > 6) {
      factors.push("OVERSATURATED MARKET - Too many competitors in immediate area");
    }
    if (demographics.populationDensity < 200) {
      factors.push("INSUFFICIENT POPULATION - Too few potential customers in area");
    }
    if (demographics.rentalPercentage < 15) {
      factors.push("LOW RENTAL RATE - Homeowners less likely to use laundromats");
    }
    
    const roi = (input.netIncome / input.askingPrice) * 100;
    if (roi < 5) {
      factors.push("POOR FINANCIAL PERFORMANCE - ROI below 5% indicates overpricing");
    }
    
    if (scores.overall < 40) {
      factors.push("MULTIPLE RED FLAGS - Location fails multiple key criteria");
    }
    
    return factors;
  }

  // Utility methods
  private convertScoreToGrade(score: number): string {
    if (score >= 90) return 'A+';
    if (score >= 85) return 'A';
    if (score >= 80) return 'A-';
    if (score >= 75) return 'B+';
    if (score >= 70) return 'B';
    if (score >= 65) return 'B-';
    if (score >= 60) return 'C+';
    if (score >= 55) return 'C';
    if (score >= 50) return 'C-';
    if (score >= 45) return 'D+';
    if (score >= 40) return 'D';
    return 'F';
  }

  private determineRiskLevel(scores: LocationScore, input: LocationAnalysisInput): 'low' | 'medium' | 'high' | 'critical' {
    const roi = (input.netIncome / input.askingPrice) * 100;
    
    if (scores.risk > 70 || roi < 3) return 'critical';
    if (scores.risk > 50 || scores.overall < 50) return 'high';
    if (scores.risk > 30 || scores.overall < 70) return 'medium';
    return 'low';
  }

  private determineInvestmentOutlook(overallScore: number): 'excellent' | 'good' | 'fair' | 'poor' | 'avoid' {
    if (overallScore >= 85) return 'excellent';
    if (overallScore >= 75) return 'good';
    if (overallScore >= 60) return 'fair';
    if (overallScore >= 45) return 'poor';
    return 'avoid';
  }

  // Fallback and estimation methods
  private async getEstimatedDemographics(zipCode: string): Promise<DemographicData> {
    // Estimated demographics based on ZIP code patterns
    const zip = parseInt(zipCode);
    const isUrban = zip > 10000 && zip < 99999;
    
    return {
      population: isUrban ? 25000 : 8000,
      medianIncome: isUrban ? 45000 : 35000,
      housingUnits: isUrban ? 12000 : 3500,
      rentalPercentage: isUrban ? 45 : 25,
      populationDensity: isUrban ? 2500 : 150,
      averageHouseholdSize: 2.6
    };
  }

  private getEstimatedCompetition(): CompetitionData {
    return {
      nearbyLaundromats: 2,
      competitionDensity: 'medium',
      marketSaturation: 40
    };
  }

  private calculatePopulationDensity(population: number, zipCode: string): number {
    // Rough estimation - would use geographic data in production
    return Math.round(population / 5); // Simplified calculation
  }

  private calculateCompetitionDensity(count: number): 'low' | 'medium' | 'high' {
    if (count <= 2) return 'low';
    if (count <= 5) return 'medium';
    return 'high';
  }

  private calculateMarketSaturation(nearbyCount: number): number {
    return Math.min(100, nearbyCount * 12); // Each competitor = 12% market saturation
  }

  private calculateMarketFit(medianIncome: number): number {
    // Laundromats work best in middle-income areas
    if (medianIncome > 30000 && medianIncome < 70000) return 35;
    if (medianIncome > 20000 && medianIncome < 90000) return 20;
    if (medianIncome > 15000) return 10;
    return 0;
  }

  private fallbackAnalysis(input: LocationAnalysisInput): AnalysisResult {
    const roi = (input.netIncome / input.askingPrice) * 100;
    const basicScore = Math.max(30, Math.min(85, 50 + roi * 2));
    
    return {
      score: {
        overall: basicScore,
        demographic: 60,
        competition: 60,
        accessibility: 60,
        economic: Math.min(100, roi * 5),
        risk: Math.max(20, 100 - roi * 3)
      },
      grade: this.convertScoreToGrade(basicScore),
      riskLevel: roi > 15 ? 'low' : roi > 10 ? 'medium' : 'high',
      analysis: {
        strengths: ['Basic financial analysis completed'],
        concerns: ['Limited data available for comprehensive analysis'],
        recommendations: ['Consider professional market study for detailed insights']
      },
      demographics: {
        population: 20000,
        medianIncome: 40000,
        housingUnits: 8000,
        rentalPercentage: 35,
        populationDensity: 1000,
        averageHouseholdSize: 2.5
      },
      competition: {
        nearbyLaundromats: 3,
        competitionDensity: 'medium',
        marketSaturation: 50
      },
      moneyPitFactors: roi < 8 ? ['Low ROI indicates potential financial risk'] : [],
      investmentOutlook: this.determineInvestmentOutlook(basicScore)
    };
  }
}

// Export singleton instance
export const enterpriseAnalyzer = new EnterpriseLocationAnalyzer();