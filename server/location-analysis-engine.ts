// Location Analysis Engine for laundromat marketplace

export interface LocationAnalysisInput {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  askingPrice: number;
  grossRevenue?: number;
  squareFootage?: number;
}

export interface DemographicData {
  population: number;
  medianHouseholdIncome: number;
  medianAge: number;
  percentRenter: number;
  populationDensity: number;
  walkabilityScore: number;
  publicTransportAccess: boolean;
}

export interface CompetitorData {
  name: string;
  address: string;
  distance: number; // miles
  estimatedSize: string;
  googleRating: number;
  reviewCount: number;
  priceLevel: number; // 1-4 scale
}

export interface LocationScore {
  overall: number; // 1-100
  demographics: number;
  competition: number;
  accessibility: number;
  marketSaturation: number;
  explanation: string;
}

export interface LocationAnalysisResult {
  location: {
    coordinates: { lat: number; lng: number };
    formatted_address: string;
  };
  demographics: DemographicData;
  competitors: CompetitorData[];
  locationScore: LocationScore;
  marketInsights: {
    estimatedMarketSize: number;
    competitionLevel: 'LOW' | 'MODERATE' | 'HIGH';
    revenueProjection: {
      conservative: number;
      optimistic: number;
      realistic: number;
    };
    marketRisk: 'LOW' | 'MODERATE' | 'HIGH';
    recommendations: string[];
  };
  financialProjections: {
    projectedRevenue: number;
    projectedExpenses: number;
    projectedNetIncome: number;
    roiProjection: number;
    paybackPeriod: number; // months
  };
  generatedAt: string;
}

export class LocationAnalysisEngine {
  private googleApiKey: string;

  constructor() {
    this.googleApiKey = process.env.GOOGLE_PLACES_API_KEY || '';
  }

  async analyzeLocation(input: LocationAnalysisInput): Promise<LocationAnalysisResult> {
    console.log(`Starting location analysis for: ${input.address}, ${input.city}, ${input.state}`);
    
    try {
      // Step 1: Get location coordinates and validate address
      const geocodingResult = await this.geocodeAddress(input);
      
      // Step 2: Get demographic data
      const demographics = await this.getDemographicData(geocodingResult.location);
      
      // Step 3: Find competitors
      const competitors = await this.findCompetitors(geocodingResult.location);
      
      // Step 4: Calculate location score
      const locationScore = this.calculateLocationScore(demographics, competitors, input);
      
      // Step 5: Generate market insights
      const marketInsights = this.generateMarketInsights(demographics, competitors, input);
      
      // Step 6: Calculate financial projections
      const financialProjections = this.calculateFinancialProjections(input, demographics, competitors);
      
      return {
        location: geocodingResult.location,
        demographics,
        competitors,
        locationScore,
        marketInsights,
        financialProjections,
        generatedAt: new Date().toISOString()
      };
      
    } catch (error: any) {
      console.error('Location analysis failed:', error);
      throw new Error(`Location analysis failed: ${error.message}`);
    }
  }

  private async geocodeAddress(input: LocationAnalysisInput) {
    const address = `${input.address}, ${input.city}, ${input.state} ${input.zipCode}`;
    
    // For now, return mock data - in production, use Google Geocoding API
    return {
      location: {
        coordinates: { lat: 40.7128, lng: -74.0060 }, // NYC coordinates as example
        formatted_address: address
      }
    };
  }

  private async getDemographicData(location: { coordinates: { lat: number; lng: number } }): Promise<DemographicData> {
    // In production, integrate with US Census API and other data sources
    // For now, return realistic sample data
    
    return {
      population: 45230,
      medianHouseholdIncome: 62500,
      medianAge: 34.2,
      percentRenter: 58,
      populationDensity: 3200, // people per sq mile
      walkabilityScore: 72,
      publicTransportAccess: true
    };
  }

  private async findCompetitors(location: { coordinates: { lat: number; lng: number } }): Promise<CompetitorData[]> {
    // In production, use Google Places API to find nearby laundromats
    // For now, return realistic sample data
    
    return [
      {
        name: "Quick Wash Laundromat",
        address: "123 Main St",
        distance: 0.3,
        estimatedSize: "Medium (30-40 machines)",
        googleRating: 4.2,
        reviewCount: 167,
        priceLevel: 2
      },
      {
        name: "24/7 Coin Laundry",
        address: "456 Oak Ave",
        distance: 0.7,
        estimatedSize: "Large (50+ machines)",
        googleRating: 3.8,
        reviewCount: 89,
        priceLevel: 2
      },
      {
        name: "Sunny Side Washers",
        address: "789 Pine St",
        distance: 1.2,
        estimatedSize: "Small (15-25 machines)",
        googleRating: 4.5,
        reviewCount: 34,
        priceLevel: 3
      }
    ];
  }

  private calculateLocationScore(
    demographics: DemographicData, 
    competitors: CompetitorData[], 
    input: LocationAnalysisInput
  ): LocationScore {
    
    // Demographics score (0-100)
    let demographicsScore = 0;
    demographicsScore += Math.min((demographics.population / 50000) * 30, 30); // Population
    demographicsScore += Math.min((demographics.percentRenter / 70) * 25, 25); // Renter percentage
    demographicsScore += Math.min((demographics.populationDensity / 4000) * 20, 20); // Density
    demographicsScore += Math.min((demographics.walkabilityScore / 100) * 15, 15); // Walkability
    demographicsScore += demographics.publicTransportAccess ? 10 : 0; // Transit
    
    // Competition score (0-100) - fewer/worse competitors = higher score
    let competitionScore = 100;
    const nearbyCompetitors = competitors.filter(c => c.distance < 0.5);
    competitionScore -= nearbyCompetitors.length * 15; // Penalty for nearby competitors
    competitionScore -= competitors.filter(c => c.googleRating > 4.0).length * 10; // Penalty for good competitors
    competitionScore = Math.max(competitionScore, 20); // Minimum score
    
    // Accessibility score (0-100)
    let accessibilityScore = demographics.walkabilityScore;
    if (demographics.publicTransportAccess) accessibilityScore += 15;
    accessibilityScore = Math.min(accessibilityScore, 100);
    
    // Market saturation score (0-100)
    const competitorsPerPerson = competitors.length / (demographics.population / 10000);
    let saturationScore = Math.max(100 - (competitorsPerPerson * 30), 10);
    
    // Overall score
    const overall = Math.round(
      (demographicsScore * 0.3) + 
      (competitionScore * 0.3) + 
      (accessibilityScore * 0.2) + 
      (saturationScore * 0.2)
    );
    
    let explanation = '';
    if (overall >= 80) {
      explanation = 'Excellent location with strong demographics and limited competition.';
    } else if (overall >= 60) {
      explanation = 'Good location with decent potential, some competitive pressure.';
    } else if (overall >= 40) {
      explanation = 'Average location with moderate risks and opportunities.';
    } else {
      explanation = 'Challenging location with high competition or poor demographics.';
    }
    
    return {
      overall,
      demographics: Math.round(demographicsScore),
      competition: Math.round(competitionScore),
      accessibility: Math.round(accessibilityScore),
      marketSaturation: Math.round(saturationScore),
      explanation
    };
  }

  private generateMarketInsights(
    demographics: DemographicData,
    competitors: CompetitorData[],
    input: LocationAnalysisInput
  ) {
    const marketSize = Math.round(demographics.population * demographics.percentRenter / 100 * 0.7); // Potential customers
    
    let competitionLevel: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
    const competitorCount = competitors.filter(c => c.distance < 1.0).length;
    if (competitorCount > 3) competitionLevel = 'HIGH';
    else if (competitorCount > 1) competitionLevel = 'MODERATE';
    
    // Revenue projections based on market size and competition
    const baseRevenue = marketSize * 200; // $200 per potential customer annually
    const competitionMultiplier = competitionLevel === 'HIGH' ? 0.6 : competitionLevel === 'MODERATE' ? 0.8 : 1.0;
    
    const realistic = Math.round(baseRevenue * competitionMultiplier);
    const conservative = Math.round(realistic * 0.7);
    const optimistic = Math.round(realistic * 1.4);
    
    let marketRisk: 'LOW' | 'MODERATE' | 'HIGH' = 'LOW';
    if (competitionLevel === 'HIGH' || demographics.medianHouseholdIncome < 40000) {
      marketRisk = 'HIGH';
    } else if (competitionLevel === 'MODERATE' || demographics.medianHouseholdIncome < 55000) {
      marketRisk = 'MODERATE';
    }
    
    const recommendations = [];
    if (demographics.percentRenter > 60) {
      recommendations.push('High renter population is favorable for laundromat business');
    }
    if (demographics.walkabilityScore > 70) {
      recommendations.push('Good walkability will drive foot traffic');
    }
    if (competitionLevel === 'LOW') {
      recommendations.push('Limited competition presents opportunity for market capture');
    }
    if (demographics.populationDensity > 3000) {
      recommendations.push('High population density supports customer volume');
    }
    if (marketRisk === 'HIGH') {
      recommendations.push('Consider competitive pricing and premium amenities to differentiate');
    }
    
    return {
      estimatedMarketSize: marketSize,
      competitionLevel,
      revenueProjection: {
        conservative,
        realistic,
        optimistic
      },
      marketRisk,
      recommendations
    };
  }

  private calculateFinancialProjections(
    input: LocationAnalysisInput,
    demographics: DemographicData,
    competitors: CompetitorData[]
  ) {
    // Base projections on actual revenue if provided, otherwise use market analysis
    let projectedRevenue = input.grossRevenue || 0;
    
    if (!projectedRevenue) {
      // Calculate based on market analysis
      const marketSize = demographics.population * demographics.percentRenter / 100 * 0.7;
      const competitorImpact = competitors.filter(c => c.distance < 0.5).length * 0.15;
      projectedRevenue = Math.round(marketSize * 200 * (1 - competitorImpact));
    }
    
    // Estimate expenses (typical laundromat ranges)
    const projectedExpenses = Math.round(projectedRevenue * 0.65); // 65% expense ratio
    const projectedNetIncome = projectedRevenue - projectedExpenses;
    
    // ROI calculation
    const roiProjection = input.askingPrice > 0 ? 
      Math.round((projectedNetIncome / input.askingPrice) * 100) : 0;
    
    // Payback period in months
    const paybackPeriod = input.askingPrice > 0 && projectedNetIncome > 0 ?
      Math.round((input.askingPrice / projectedNetIncome) * 12) : 0;
    
    return {
      projectedRevenue,
      projectedExpenses,
      projectedNetIncome,
      roiProjection,
      paybackPeriod
    };
  }
}

export const locationAnalysisEngine = new LocationAnalysisEngine();