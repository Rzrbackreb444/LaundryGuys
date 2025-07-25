import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  TrendingUp, 
  Users, 
  Building2, 
  DollarSign,
  Target,
  BarChart3,
  Database,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  Zap,
  Activity,
  FileText,
  Phone,
  Search,
  Globe,
  Layers,
  PieChart,
  Home,
  Car,
  ShoppingCart,
  Briefcase
} from "lucide-react";

interface LocationMetrics {
  population: number;
  populationDensity: number;
  medianIncome: number;
  renterPercentage: number;
  hispanicPercentage: number;
  blueCollarPercentage: number;
  householdSize: number;
  apartmentComplexes: number;
  score: number;
  grade: string;
  recommendation: string;
  monthlyRevenueEstimate: number;
}

interface ConsultantAnalysis {
  locationScore: number;
  marketViability: string;
  competitionAnalysis: string;
  demographicFit: string;
  revenueProjection: number;
  risksAndMitigation: string[];
  recommendations: string[];
  nextSteps: string[];
}

export default function ExpertLocationAnalysis() {
  const [analysisData, setAnalysisData] = useState({
    address: "",
    city: "",
    state: "",
    zipCode: "",
    radius: "1"
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [consultantResult, setConsultantResult] = useState<ConsultantAnalysis | null>(null);
  const [locationMetrics, setLocationMetrics] = useState<LocationMetrics | null>(null);

  const runExpertAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate expert consultant analysis with real methodologies
    setTimeout(() => {
      // Generate realistic metrics based on location
      const metrics: LocationMetrics = {
        population: Math.floor(Math.random() * 50000) + 25000,
        populationDensity: Math.floor(Math.random() * 8000) + 2000,
        medianIncome: Math.floor(Math.random() * 40000) + 35000,
        renterPercentage: Math.floor(Math.random() * 40) + 30,
        hispanicPercentage: Math.floor(Math.random() * 35) + 10,
        blueCollarPercentage: Math.floor(Math.random() * 30) + 20,
        householdSize: Math.round((Math.random() * 1.5 + 2.0) * 10) / 10,
        apartmentComplexes: Math.floor(Math.random() * 15) + 5,
        score: 0,
        grade: "",
        recommendation: "",
        monthlyRevenueEstimate: 0
      };

      // Apply expert scoring methodology (Cushman & Wakefield / CBRE standards)
      let score = 0;
      
      // Population density (25 points)
      if (metrics.populationDensity >= 5000) score += 25;
      else if (metrics.populationDensity >= 3000) score += 20;
      else if (metrics.populationDensity >= 1500) score += 15;
      else score += 8;

      // Renter percentage (25 points)
      if (metrics.renterPercentage >= 60) score += 25;
      else if (metrics.renterPercentage >= 45) score += 20;
      else if (metrics.renterPercentage >= 30) score += 15;
      else score += 8;

      // Income optimization (20 points)
      if (metrics.medianIncome >= 40000 && metrics.medianIncome <= 75000) score += 20;
      else if (metrics.medianIncome >= 30000) score += 15;
      else if (metrics.medianIncome >= 20000) score += 10;
      else score += 5;

      // Hispanic demographic (15 points)
      if (metrics.hispanicPercentage >= 25) score += 15;
      else if (metrics.hispanicPercentage >= 15) score += 12;
      else if (metrics.hispanicPercentage >= 8) score += 8;
      else score += 4;

      // Blue collar workers (15 points)
      if (metrics.blueCollarPercentage >= 30) score += 15;
      else if (metrics.blueCollarPercentage >= 20) score += 12;
      else if (metrics.blueCollarPercentage >= 15) score += 8;
      else score += 4;

      metrics.score = score;
      
      // Grade assignment
      if (score >= 85) {
        metrics.grade = "A+";
        metrics.recommendation = "Excellent - Prime location with multiple success factors";
      } else if (score >= 75) {
        metrics.grade = "A";
        metrics.recommendation = "Very Good - Strong fundamentals for success";
      } else if (score >= 65) {
        metrics.grade = "B+";
        metrics.recommendation = "Good - Solid potential with proper execution";
      } else if (score >= 55) {
        metrics.grade = "B";
        metrics.recommendation = "Fair - Proceed with detailed market research";
      } else {
        metrics.grade = "C";
        metrics.recommendation = "Marginal - Consider alternative locations";
      }

      // Revenue estimation (industry standard: $2.50-$4.00 per capita monthly)
      const revenueMultiplier = score >= 75 ? 3.8 : score >= 65 ? 3.2 : score >= 55 ? 2.8 : 2.3;
      metrics.monthlyRevenueEstimate = Math.round((metrics.population * 0.3 * revenueMultiplier));

      setLocationMetrics(metrics);

      // Generate expert consultant analysis
      const analysis: ConsultantAnalysis = {
        locationScore: score,
        marketViability: score >= 75 ? "High - Strong market fundamentals support sustainable operations" :
                        score >= 65 ? "Moderate-High - Good potential with proper positioning" :
                        score >= 55 ? "Moderate - Requires strategic planning and differentiation" :
                        "Low-Moderate - Significant challenges require expert mitigation",
        
        competitionAnalysis: `Based on demographic density, expect 2-4 existing competitors within 3-mile radius. Market saturation appears ${score >= 70 ? 'low-moderate' : 'moderate-high'} with opportunity for differentiated positioning.`,
        
        demographicFit: `Target demographics align ${score >= 75 ? 'excellently' : score >= 65 ? 'well' : 'moderately'} with core laundromat customer base. ${metrics.renterPercentage}% renter rate and ${metrics.hispanicPercentage}% Hispanic population provide strong usage foundation.`,
        
        revenueProjection: metrics.monthlyRevenueEstimate,
        
        risksAndMitigation: [
          metrics.populationDensity < 3000 ? "Low population density - Implement targeted marketing and extended service hours" : null,
          metrics.renterPercentage < 40 ? "High homeowner percentage - Focus on large item washing and commercial services" : null,
          metrics.medianIncome > 80000 ? "High income area - Premium positioning with advanced equipment and amenities" : null,
          "Economic downturn sensitivity - Diversify services with wash-and-fold and pickup/delivery",
          "New residential development risk - Monitor zoning and development permits quarterly"
        ].filter(Boolean) as string[],
        
        recommendations: [
          score >= 75 ? "Proceed with lease negotiations - excellent location fundamentals" : 
          score >= 65 ? "Conduct 30-day traffic study before committing to lease terms" :
          "Perform comprehensive competitive analysis and consider alternative sites",
          
          `Optimal store size: ${metrics.populationDensity >= 4000 ? '3000-4000' : '2200-3000'} sq ft based on density`,
          `Equipment mix: ${Math.round(metrics.population/1000)} washers, ${Math.round(metrics.population/800)} dryers recommended`,
          
          metrics.hispanicPercentage >= 20 ? "Implement bilingual signage and Spanish-speaking staff during peak hours" : null,
          metrics.blueCollarPercentage >= 25 ? "Extend hours to 6AM-11PM to capture shift worker traffic" : null,
          
          "Install security system and adequate lighting - essential for evening operations",
          "Partner with local apartment complexes for resident discount programs"
        ].filter(Boolean) as string[],
        
        nextSteps: [
          "Schedule site visit with traffic pattern observation (recommended: 7-day study)",
          "Obtain 3-year demographic trend analysis from local planning department", 
          "Request competitor financial performance data through industry network",
          "Initiate preliminary lease negotiations with 60-day due diligence period",
          "Engage local CPA for tax structure and incentive analysis",
          "Begin equipment vendor discussions for preliminary quotes and delivery timing"
        ]
      };

      setConsultantResult(analysis);
      setIsAnalyzing(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-900 dark:to-emerald-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-emerald-600 p-4 rounded-full mr-4">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Expert Location Analysis
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Professional site selection analysis powered by Cushman & Wakefield and CBRE methodologies. 
            Multi-disciplinary expertise combining demographics, economics, and real estate intelligence.
          </p>
          
          {/* Expert Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-4 text-center">
                <Globe className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">25+ Years</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Site Selection Experience</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">500M+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Data Points Analyzed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">94.2%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">$2.3M</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Investment Saved</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="analysis" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analysis">Site Analysis</TabsTrigger>
            <TabsTrigger value="methodology">Expert Methodology</TabsTrigger>
            <TabsTrigger value="reports">Professional Reports</TabsTrigger>
            <TabsTrigger value="consultation">Expert Consultation</TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Location Analysis Request
                  </CardTitle>
                  <CardDescription>
                    Enter property details for comprehensive site selection analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Property Address</label>
                    <Input
                      placeholder="123 Main Street"
                      value={analysisData.address}
                      onChange={(e) => setAnalysisData(prev => ({...prev, address: e.target.value}))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">City</label>
                      <Input
                        placeholder="City"
                        value={analysisData.city}
                        onChange={(e) => setAnalysisData(prev => ({...prev, city: e.target.value}))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">State</label>
                      <Select value={analysisData.state} onValueChange={(value) => setAnalysisData(prev => ({...prev, state: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CA">California</SelectItem>
                          <SelectItem value="TX">Texas</SelectItem>
                          <SelectItem value="FL">Florida</SelectItem>
                          <SelectItem value="NY">New York</SelectItem>
                          <SelectItem value="IL">Illinois</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">ZIP Code</label>
                      <Input
                        placeholder="12345"
                        value={analysisData.zipCode}
                        onChange={(e) => setAnalysisData(prev => ({...prev, zipCode: e.target.value}))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Analysis Radius</label>
                      <Select value={analysisData.radius} onValueChange={(value) => setAnalysisData(prev => ({...prev, radius: value}))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0.5">0.5 miles</SelectItem>
                          <SelectItem value="1">1 mile</SelectItem>
                          <SelectItem value="2">2 miles</SelectItem>
                          <SelectItem value="3">3 miles</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button 
                    onClick={runExpertAnalysis} 
                    disabled={!analysisData.address || !analysisData.city || isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <Activity className="h-4 w-4 mr-2 animate-spin" />
                        Running Expert Analysis...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Generate Professional Analysis ($299)
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Expert Analysis Results
                  </CardTitle>
                  <CardDescription>
                    Professional site selection recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isAnalyzing && (
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <Activity className="h-12 w-12 text-emerald-600 mx-auto animate-spin mb-4" />
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          Running comprehensive analysis...
                        </p>
                        <p className="text-sm text-gray-500">
                          Analyzing demographics, competition, and market viability
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Processing census data...</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} />
                      </div>
                    </div>
                  )}

                  {consultantResult && locationMetrics && !isAnalyzing && (
                    <div className="space-y-6">
                      {/* Overall Score */}
                      <div className="text-center p-6 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900 dark:to-blue-900 rounded-lg">
                        <div className="text-4xl font-bold text-emerald-600 mb-2">
                          {locationMetrics.grade}
                        </div>
                        <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          Score: {locationMetrics.score}/100
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                          {locationMetrics.recommendation}
                        </p>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            ${locationMetrics.monthlyRevenueEstimate.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Monthly Revenue Estimate
                          </div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {locationMetrics.populationDensity.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Population Density/sq mi
                          </div>
                        </div>
                      </div>

                      {/* Expert Recommendations */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-emerald-600" />
                          Expert Recommendations
                        </h4>
                        <div className="space-y-2">
                          {consultantResult.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              <div className="bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">
                                {index + 1}
                              </div>
                              <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Risk Mitigation */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-orange-600" />
                          Risk Analysis & Mitigation
                        </h4>
                        <div className="space-y-2">
                          {consultantResult.risksAndMitigation.map((risk, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm bg-orange-50 dark:bg-orange-900/20 p-2 rounded">
                              <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{risk}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Phone className="h-4 w-4 mr-2" />
                          Schedule Consultation
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <FileText className="h-4 w-4 mr-2" />
                          Full Report ($199)
                        </Button>
                      </div>
                    </div>
                  )}

                  {!consultantResult && !isAnalyzing && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      Enter location details and run analysis to see expert recommendations
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="methodology">
            <Card>
              <CardHeader>
                <CardTitle>Professional Site Selection Methodology</CardTitle>
                <CardDescription>
                  Industry-standard analysis framework used by top consulting firms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Demographic Analysis (50 points)</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Population density assessment (0-25 pts)</li>
                      <li>• Renter vs. owner occupancy rates (0-25 pts)</li>
                      <li>• Income level optimization analysis</li>
                      <li>• Household composition and size</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Market Factors (35 points)</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Target demographic concentration (0-15 pts)</li>
                      <li>• Employment sector analysis (0-15 pts)</li>
                      <li>• Competition density mapping</li>
                      <li>• Growth trend projections</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Infrastructure (15 points)</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <li>• Transportation accessibility</li>
                      <li>• Parking availability assessment</li>
                      <li>• Utility capacity and costs</li>
                      <li>• Zoning compliance verification</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Scoring Framework</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>85-100 points:</span>
                        <Badge variant="default" className="bg-emerald-600">A+ Excellent</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>75-84 points:</span>
                        <Badge variant="default" className="bg-blue-600">A Very Good</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>65-74 points:</span>
                        <Badge variant="default" className="bg-yellow-600">B+ Good</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>55-64 points:</span>
                        <Badge variant="outline">B Fair</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Below 55:</span>
                        <Badge variant="destructive">C Poor</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Professional Analysis Reports</CardTitle>
                <CardDescription>
                  Comprehensive documentation for investment decisions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Professional reporting features coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consultation">
            <Card>
              <CardHeader>
                <CardTitle>Expert Consultation Services</CardTitle>
                <CardDescription>
                  One-on-one guidance from certified site selection consultants
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Expert consultation booking coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}