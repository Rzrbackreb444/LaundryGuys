import { enterpriseAnalyzer } from './enterprise-location-analyzer';

// Equipment-Based Revenue Forecasting Engine
// Analyzes equipment condition, age, brand, and capacity to predict revenue potential

interface EquipmentInput {
  washers: number;
  dryers: number;
  equipmentAge?: string; // '0-2 years', '3-5 years', '6-10 years', '10+ years'
  equipmentBrand?: string; // 'Speed Queen', 'Huebsch', 'Whirlpool', 'Maytag', 'Generic'
  equipmentCondition?: string; // 'excellent', 'good', 'fair', 'poor'
  hasCardSystem?: boolean;
  hasMobilePayment?: boolean;
  hasHighEfficiency?: boolean;
  hasLargeCapacity?: boolean;
  maintenanceHistory?: 'excellent' | 'good' | 'poor';
}

interface LocationFactors {
  populationDensity: number;
  medianIncome: number;
  rentalPercentage: number;
  nearbyLaundromats: number;
  city: string;
  state: string;
}

interface RevenueProjection {
  conservative: {
    monthly: number;
    annual: number;
    reasoning: string[];
  };
  realistic: {
    monthly: number;
    annual: number;
    reasoning: string[];
  };
  optimistic: {
    monthly: number;
    annual: number;
    reasoning: string[];
  };
  equipmentROI: {
    currentValue: number;
    replacementCost: number;
    maintenanceAnnual: number;
    lifeRemaining: number; // years
  };
  recommendations: {
    immediate: string[];
    sixMonth: string[];
    longTerm: string[];
  };
}

export class RevenueForecastingEngine {
  
  // Main forecasting function
  async generateRevenueProjection(
    equipment: EquipmentInput,
    location: LocationFactors,
    currentRevenue?: number
  ): Promise<RevenueProjection> {
    
    // Calculate base capacity and efficiency
    const baseCapacity = this.calculateBaseCapacity(equipment);
    const equipmentMultiplier = this.calculateEquipmentMultiplier(equipment);
    const locationMultiplier = this.calculateLocationMultiplier(location);
    const competitionPenalty = this.calculateCompetitionPenalty(location);
    
    // Calculate projected revenue scenarios
    const conservative = this.calculateConservativeProjection(
      baseCapacity, equipmentMultiplier, locationMultiplier, competitionPenalty
    );
    const realistic = this.calculateRealisticProjection(
      baseCapacity, equipmentMultiplier, locationMultiplier, competitionPenalty
    );
    const optimistic = this.calculateOptimisticProjection(
      baseCapacity, equipmentMultiplier, locationMultiplier, competitionPenalty
    );
    
    // Equipment financial analysis
    const equipmentROI = this.calculateEquipmentROI(equipment);
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(equipment, location, {
      conservative, realistic, optimistic
    });
    
    return {
      conservative: {
        monthly: Math.round(conservative),
        annual: Math.round(conservative * 12),
        reasoning: this.getConservativeReasoning(equipment, location)
      },
      realistic: {
        monthly: Math.round(realistic),
        annual: Math.round(realistic * 12),
        reasoning: this.getRealisticReasoning(equipment, location)
      },
      optimistic: {
        monthly: Math.round(optimistic),
        annual: Math.round(optimistic * 12),
        reasoning: this.getOptimisticReasoning(equipment, location)
      },
      equipmentROI,
      recommendations
    };
  }
  
  // Equipment capacity analysis
  private calculateBaseCapacity(equipment: EquipmentInput): number {
    // Base revenue potential per machine per month
    const washerMonthlyPotential = 800; // $800/month per washer in ideal conditions
    const dryerMonthlyPotential = 600;  // $600/month per dryer in ideal conditions
    
    return (equipment.washers * washerMonthlyPotential) + (equipment.dryers * dryerMonthlyPotential);
  }
  
  // Equipment condition and feature multipliers
  private calculateEquipmentMultiplier(equipment: EquipmentInput): number {
    let multiplier = 1.0;
    
    // Age factor
    switch(equipment.equipmentAge) {
      case '0-2 years': multiplier *= 1.15; break;
      case '3-5 years': multiplier *= 1.0; break;
      case '6-10 years': multiplier *= 0.85; break;
      case '10+ years': multiplier *= 0.70; break;
      default: multiplier *= 0.90; // Unknown age
    }
    
    // Brand premium
    switch(equipment.equipmentBrand?.toLowerCase()) {
      case 'speed queen': multiplier *= 1.20; break;
      case 'huebsch': multiplier *= 1.15; break;
      case 'whirlpool': case 'maytag': multiplier *= 1.05; break;
      case 'generic': multiplier *= 0.85; break;
      default: multiplier *= 0.95; // Unknown brand
    }
    
    // Condition factor
    switch(equipment.equipmentCondition) {
      case 'excellent': multiplier *= 1.10; break;
      case 'good': multiplier *= 1.0; break;
      case 'fair': multiplier *= 0.85; break;
      case 'poor': multiplier *= 0.65; break;
      default: multiplier *= 0.90; // Unknown condition
    }
    
    // Modern payment systems
    if (equipment.hasCardSystem) multiplier *= 1.15;
    if (equipment.hasMobilePayment) multiplier *= 1.25;
    if (equipment.hasHighEfficiency) multiplier *= 1.10;
    if (equipment.hasLargeCapacity) multiplier *= 1.20;
    
    // Maintenance history
    switch(equipment.maintenanceHistory) {
      case 'excellent': multiplier *= 1.05; break;
      case 'poor': multiplier *= 0.80; break;
      default: break; // No change for good or unknown
    }
    
    return multiplier;
  }
  
  // Location-based revenue multiplier
  private calculateLocationMultiplier(location: LocationFactors): number {
    let multiplier = 1.0;
    
    // Population density factor
    if (location.populationDensity > 5000) multiplier *= 1.30;
    else if (location.populationDensity > 2000) multiplier *= 1.15;
    else if (location.populationDensity > 1000) multiplier *= 1.0;
    else if (location.populationDensity > 500) multiplier *= 0.80;
    else multiplier *= 0.60; // Rural areas
    
    // Income level optimization (middle-income sweet spot)
    if (location.medianIncome > 30000 && location.medianIncome < 80000) {
      multiplier *= 1.20; // Sweet spot for laundromat usage
    } else if (location.medianIncome > 80000) {
      multiplier *= 0.85; // High-income areas use fewer laundromats
    } else if (location.medianIncome < 25000) {
      multiplier *= 0.75; // Low-income may have pricing pressure
    }
    
    // Rental percentage (renters use laundromats more)
    if (location.rentalPercentage > 60) multiplier *= 1.25;
    else if (location.rentalPercentage > 40) multiplier *= 1.10;
    else if (location.rentalPercentage > 20) multiplier *= 0.95;
    else multiplier *= 0.75; // Homeowner areas
    
    // State-specific factors
    const stateMultipliers: { [key: string]: number } = {
      'CA': 1.25, 'NY': 1.20, 'FL': 1.10, 'TX': 1.05,
      'WA': 1.15, 'IL': 1.10, 'NJ': 1.15, 'MA': 1.20,
      'OR': 1.10, 'CO': 1.05, 'NV': 1.05, 'AZ': 1.00,
      'MT': 0.80, 'WY': 0.75, 'ND': 0.80, 'SD': 0.80
    };
    
    multiplier *= stateMultipliers[location.state] || 1.0;
    
    return multiplier;
  }
  
  // Competition impact on revenue
  private calculateCompetitionPenalty(location: LocationFactors): number {
    if (location.nearbyLaundromats === 0) return 1.0;
    if (location.nearbyLaundromats <= 2) return 0.95;
    if (location.nearbyLaundromats <= 5) return 0.80;
    if (location.nearbyLaundromats <= 10) return 0.60;
    return 0.40; // Heavily oversaturated market
  }
  
  // Revenue projection calculations
  private calculateConservativeProjection(
    baseCapacity: number, 
    equipmentMult: number, 
    locationMult: number, 
    competitionPenalty: number
  ): number {
    return baseCapacity * equipmentMult * locationMult * competitionPenalty * 0.60; // 60% utilization
  }
  
  private calculateRealisticProjection(
    baseCapacity: number, 
    equipmentMult: number, 
    locationMult: number, 
    competitionPenalty: number
  ): number {
    return baseCapacity * equipmentMult * locationMult * competitionPenalty * 0.75; // 75% utilization
  }
  
  private calculateOptimisticProjection(
    baseCapacity: number, 
    equipmentMult: number, 
    locationMult: number, 
    competitionPenalty: number
  ): number {
    return baseCapacity * equipmentMult * locationMult * competitionPenalty * 0.90; // 90% utilization
  }
  
  // Equipment ROI analysis
  private calculateEquipmentROI(equipment: EquipmentInput): {
    currentValue: number;
    replacementCost: number;
    maintenanceAnnual: number;
    lifeRemaining: number;
  } {
    const washerReplacementCost = 1200; // Average commercial washer
    const dryerReplacementCost = 1000;   // Average commercial dryer
    
    const totalReplacementCost = (equipment.washers * washerReplacementCost) + 
                                (equipment.dryers * dryerReplacementCost);
    
    // Calculate current value based on age and condition
    let depreciationFactor = 1.0;
    switch(equipment.equipmentAge) {
      case '0-2 years': depreciationFactor = 0.85; break;
      case '3-5 years': depreciationFactor = 0.65; break;
      case '6-10 years': depreciationFactor = 0.40; break;
      case '10+ years': depreciationFactor = 0.20; break;
      default: depreciationFactor = 0.50;
    }
    
    // Condition adjustment
    switch(equipment.equipmentCondition) {
      case 'excellent': depreciationFactor *= 1.20; break;
      case 'good': depreciationFactor *= 1.0; break;
      case 'fair': depreciationFactor *= 0.80; break;
      case 'poor': depreciationFactor *= 0.50; break;
    }
    
    const currentValue = totalReplacementCost * depreciationFactor;
    
    // Life remaining calculation
    const totalMachines = equipment.washers + equipment.dryers;
    let lifeRemaining = 15; // Default 15 years for commercial equipment
    switch(equipment.equipmentAge) {
      case '0-2 years': lifeRemaining = 13; break;
      case '3-5 years': lifeRemaining = 11; break;
      case '6-10 years': lifeRemaining = 7; break;
      case '10+ years': lifeRemaining = 3; break;
    }
    
    // Annual maintenance costs
    const maintenancePerMachine = equipment.equipmentCondition === 'poor' ? 400 : 
                                 equipment.equipmentCondition === 'fair' ? 250 : 150;
    const maintenanceAnnual = totalMachines * maintenancePerMachine;
    
    return {
      currentValue: Math.round(currentValue),
      replacementCost: totalReplacementCost,
      maintenanceAnnual,
      lifeRemaining
    };
  }
  
  // Reasoning for projections
  private getConservativeReasoning(equipment: EquipmentInput, location: LocationFactors): string[] {
    const reasons = ['Assumes 60% equipment utilization'];
    
    if (location.nearbyLaundromats > 5) reasons.push('High competition reduces market share');
    if (equipment.equipmentAge === '10+ years') reasons.push('Aging equipment may face reliability issues');
    if (location.populationDensity < 1000) reasons.push('Lower population density limits customer base');
    if (equipment.equipmentCondition === 'poor') reasons.push('Poor equipment condition affects reliability');
    
    return reasons;
  }
  
  private getRealisticReasoning(equipment: EquipmentInput, location: LocationFactors): string[] {
    const reasons = ['Assumes 75% equipment utilization (industry average)'];
    
    if (equipment.hasCardSystem) reasons.push('Card payment system increases convenience');
    if (location.rentalPercentage > 40) reasons.push('High rental rate drives laundromat demand');
    if (equipment.equipmentBrand === 'Speed Queen') reasons.push('Premium equipment brand commands higher prices');
    
    return reasons;
  }
  
  private getOptimisticReasoning(equipment: EquipmentInput, location: LocationFactors): string[] {
    const reasons = ['Assumes 90% equipment utilization with optimal management'];
    
    if (equipment.hasMobilePayment) reasons.push('Mobile payment attracts tech-savvy customers');
    if (location.populationDensity > 3000) reasons.push('Dense population provides large customer base');
    if (equipment.hasLargeCapacity) reasons.push('Large capacity machines command premium pricing');
    if (location.nearbyLaundromats < 3) reasons.push('Low competition allows market dominance');
    
    return reasons;
  }
  
  // Strategic recommendations
  private generateRecommendations(
    equipment: EquipmentInput,
    location: LocationFactors,
    projections: { conservative: number; realistic: number; optimistic: number }
  ): {
    immediate: string[];
    sixMonth: string[];
    longTerm: string[];
  } {
    const immediate: string[] = [];
    const sixMonth: string[] = [];
    const longTerm: string[] = [];
    
    // Immediate recommendations
    if (!equipment.hasCardSystem) {
      immediate.push('Install card payment system to increase revenue by 15%');
    }
    if (!equipment.hasMobilePayment) {
      immediate.push('Add mobile payment options to attract younger customers');
    }
    if (equipment.equipmentCondition === 'poor') {
      immediate.push('Address equipment maintenance issues to prevent customer loss');
    }
    
    // Six-month recommendations
    if (location.nearbyLaundromats > 5) {
      sixMonth.push('Implement competitive differentiation (extended hours, loyalty program)');
    }
    if (equipment.equipmentAge === '10+ years') {
      sixMonth.push('Plan equipment replacement to maintain competitiveness');
    }
    if (location.medianIncome > 60000) {
      sixMonth.push('Consider premium services (wash-dry-fold, pickup/delivery)');
    }
    
    // Long-term recommendations
    if (!equipment.hasLargeCapacity) {
      longTerm.push('Upgrade to large-capacity machines to increase revenue per cycle');
    }
    if (projections.realistic < 15000) {
      longTerm.push('Consider market expansion or location optimization strategies');
    }
    longTerm.push('Monitor equipment ROI and plan replacement cycle optimization');
    
    return { immediate, sixMonth, longTerm };
  }
}

// Export singleton instance
export const revenueForecaster = new RevenueForecastingEngine();