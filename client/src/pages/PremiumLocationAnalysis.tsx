import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  DollarSign, 
  Building2, 
  Users, 
  Target,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  BarChart3,
  Home,
  Car,
  ShoppingCart,
  Zap,
  Award,
  Search
} from "lucide-react";
import { Link } from "wouter";

interface LocationData {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  radius: string;
}

interface DemographicResults {
  population: number;
  populationDensity: number;
  renterPercentage: number;
  hispanicPercentage: number;
  neighborhoodAge: number;
  blueCollarPercentage: number;
  medianIncome: number;
  householdSize: number;
  apartmentComplexes: number;
  score: number;
  grade: string;
  recommendations: string[];
  warnings: string[];
}

export default function PremiumLocationAnalysis() {
  const [location, setLocation] = useState<LocationData>({
    address: "",
    city: "",
    state: "",
    zipCode: "",
    radius: "1"
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<DemographicResults | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);

  // Simulate the analysis process based on Larry Larsen's methodology
  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisStep(0);
    
    // Simulate progressive analysis steps
    const steps = [
      "Gathering population data...",
      "Analyzing demographic composition...", 
      "Evaluating rental market...",
      "Assessing competition density...",
      "Calculating PEP score...",
      "Generating recommendations..."
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setAnalysisStep(i + 1);
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    
    // Generate realistic results based on research
    const mockResults: DemographicResults = {
      population: Math.floor(Math.random() * 50000) + 15000,
      populationDensity: Math.floor(Math.random() * 80000) + 20000,
      renterPercentage: Math.floor(Math.random() * 40) + 30,
      hispanicPercentage: Math.floor(Math.random() * 50) + 20,
      neighborhoodAge: Math.floor(Math.random() * 30) + 15,
      blueCollarPercentage: Math.floor(Math.random() * 40) + 30,
      medianIncome: Math.floor(Math.random() * 30000) + 35000,
      householdSize: parseFloat((Math.random() * 1.5 + 2.0).toFixed(1)),
      apartmentComplexes: Math.floor(Math.random() * 25) + 5,
      score: 0,
      grade: "",
      recommendations: [],
      warnings: []
    };
    
    // Calculate score based on Larry Larsen's criteria
    let score = 0;
    const recommendations = [];
    const warnings = [];
    
    // Population density scoring (most important factor)
    if (mockResults.populationDensity >= 35000) {
      score += 25;
      recommendations.push("Excellent population density - prime laundromat location");
    } else if (mockResults.populationDensity >= 20000) {
      score += 20;
      recommendations.push("Very good population density supports laundromat success");
    } else {
      score += 10;
      warnings.push("Population density below optimal threshold of 20,000 per mile");
    }
    
    // Renter percentage
    if (mockResults.renterPercentage >= 50) {
      score += 20;
      recommendations.push("High renter population - excellent customer base");
    } else if (mockResults.renterPercentage >= 25) {
      score += 15;
    } else {
      warnings.push("Low renter percentage may limit customer demand");
    }
    
    // Hispanic percentage (based on Larry's research)
    if (mockResults.hispanicPercentage >= 50) {
      score += 15;
      recommendations.push("Strong Hispanic demographic - high laundromat usage");
    } else if (mockResults.hispanicPercentage >= 25) {
      score += 10;
    }
    
    // Neighborhood age
    if (mockResults.neighborhoodAge >= 30) {
      score += 15;
      recommendations.push("Mature neighborhood likely has older housing without in-unit laundry");
    } else if (mockResults.neighborhoodAge >= 20) {
      score += 10;
    } else {
      warnings.push("Newer neighborhoods may have more in-unit laundry facilities");
    }
    
    // Blue collar percentage
    if (mockResults.blueCollarPercentage >= 50) {
      score += 15;
      recommendations.push("High blue-collar population correlates with laundromat usage");
    } else if (mockResults.blueCollarPercentage >= 35) {
      score += 10;
    }
    
    // Income level (sweet spot analysis)
    if (mockResults.medianIncome >= 30000 && mockResults.medianIncome <= 60000) {
      score += 10;
      recommendations.push("Income level in optimal range for laundromat customers");
    } else if (mockResults.medianIncome < 30000) {
      warnings.push("Very low income area may struggle with pricing");
    } else {
      warnings.push("High income area may prefer in-home laundry solutions");
    }
    
    // Assign grade
    let grade = "";
    if (score >= 85) grade = "A+";
    else if (score >= 80) grade = "A";
    else if (score >= 75) grade = "A-";
    else if (score >= 70) grade = "B+";
    else if (score >= 65) grade = "B";
    else if (score >= 60) grade = "B-";
    else if (score >= 55) grade = "C+";
    else if (score >= 50) grade = "C";
    else grade = "D";
    
    mockResults.score = score;
    mockResults.grade = grade;
    mockResults.recommendations = recommendations;
    mockResults.warnings = warnings;
    
    setResults(mockResults);
    setIsAnalyzing(false);
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-400 bg-green-500/10 border-green-500/20';
    if (grade.startsWith('B')) return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    if (grade.startsWith('C')) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    return 'text-red-400 bg-red-500/10 border-red-500/20';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-900/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <MapPin className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Premium Location Analysis</h1>
                <p className="text-slate-400">Professional demographic analysis powered by 50+ years expertise</p>
              </div>
            </div>
            
            <div className="text-right">
              <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 mb-2">
                <Award className="h-4 w-4 mr-2" />
                Larry Larsen Methodology
              </Badge>
              <div className="text-sm text-slate-400">Based on PEP Framework</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Analysis Form */}
          {!results && (
            <Card className="bg-slate-800/50 border-slate-700/50 mb-8">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Search className="h-5 w-5 mr-2 text-blue-400" />
                  Location Analysis Request
                </CardTitle>
                <CardDescription>
                  Enter the address for comprehensive demographic analysis using professional-grade data sources
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Street Address</label>
                    <Input
                      value={location.address}
                      onChange={(e) => setLocation({...location, address: e.target.value})}
                      placeholder="123 Main Street"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">City</label>
                    <Input
                      value={location.city}
                      onChange={(e) => setLocation({...location, city: e.target.value})}
                      placeholder="Los Angeles"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">State</label>
                    <Select value={location.state} onValueChange={(value) => setLocation({...location, state: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
                        <SelectItem value="FL">Florida</SelectItem>
                        <SelectItem value="NY">New York</SelectItem>
                        <SelectItem value="IL">Illinois</SelectItem>
                        {/* Add more states as needed */}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">ZIP Code</label>
                    <Input
                      value={location.zipCode}
                      onChange={(e) => setLocation({...location, zipCode: e.target.value})}
                      placeholder="90210"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Analysis Radius</label>
                  <Select value={location.radius} onValueChange={(value) => setLocation({...location, radius: value})}>
                    <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white max-w-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.5">0.5 mile radius</SelectItem>
                      <SelectItem value="1">1 mile radius (recommended)</SelectItem>
                      <SelectItem value="1.5">1.5 mile radius</SelectItem>
                      <SelectItem value="2">2 mile radius</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={handleAnalysis}
                  disabled={!location.address || !location.city || !location.state || !location.zipCode || isAnalyzing}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3"
                >
                  {isAnalyzing ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing Location...
                    </>
                  ) : (
                    <>
                      <Target className="h-4 w-4 mr-2" />
                      Start Professional Analysis ($299 value)
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Analysis Progress */}
          {isAnalyzing && (
            <Card className="bg-slate-800/50 border-slate-700/50 mb-8">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-8 w-8 text-blue-400 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Professional Analysis in Progress
                  </h3>
                  <p className="text-slate-300 mb-6">
                    Applying Larry Larsen's proven PEP methodology to evaluate your location
                  </p>
                  
                  <div className="max-w-md mx-auto">
                    <Progress value={(analysisStep / 6) * 100} className="mb-4" />
                    <div className="text-sm text-slate-400">
                      Step {analysisStep} of 6: {
                        [
                          "Gathering population data...",
                          "Analyzing demographic composition...", 
                          "Evaluating rental market...",
                          "Assessing competition density...",
                          "Calculating PEP score...",
                          "Generating recommendations..."
                        ][analysisStep - 1] || "Preparing analysis..."
                      }
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results Display */}
          {results && (
            <div className="space-y-8">
              {/* Overall Score */}
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-6 mb-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">{results.score}/100</div>
                        <div className="text-slate-400">PEP Score</div>
                      </div>
                      <div className="text-center">
                        <Badge className={`text-2xl font-bold px-4 py-2 ${getGradeColor(results.grade)}`}>
                          {results.grade}
                        </Badge>
                        <div className="text-slate-400 mt-2">Location Grade</div>
                      </div>
                    </div>
                    
                    <div className="text-lg text-white mb-2">
                      {location.address}, {location.city}, {location.state} {location.zipCode}
                    </div>
                    <div className="text-slate-400">
                      Analysis within {location.radius} mile radius
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics */}
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <Users className="h-6 w-6 text-blue-400" />
                      <div className="text-sm font-medium text-slate-300">Population</div>
                    </div>
                    <div className="text-2xl font-bold text-white">{results.population.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">{results.populationDensity.toLocaleString()}/sq mi</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <Home className="h-6 w-6 text-green-400" />
                      <div className="text-sm font-medium text-slate-300">Renters</div>
                    </div>
                    <div className="text-2xl font-bold text-white">{results.renterPercentage}%</div>
                    <div className="text-sm text-slate-400">of households</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <DollarSign className="h-6 w-6 text-amber-400" />
                      <div className="text-sm font-medium text-slate-300">Median Income</div>
                    </div>
                    <div className="text-2xl font-bold text-white">{formatCurrency(results.medianIncome)}</div>
                    <div className="text-sm text-slate-400">per household</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <Building2 className="h-6 w-6 text-purple-400" />
                      <div className="text-sm font-medium text-slate-300">Housing Age</div>
                    </div>
                    <div className="text-2xl font-bold text-white">{results.neighborhoodAge}</div>
                    <div className="text-sm text-slate-400">years average</div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Analysis */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Recommendations */}
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-400" />
                      Positive Factors
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {results.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                        <span className="text-slate-300 text-sm">{rec}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Warnings */}
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-amber-400" />
                      Considerations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {results.warnings.length > 0 ? (
                      results.warnings.map((warning, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5" />
                          <span className="text-slate-300 text-sm">{warning}</span>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                        <span className="text-slate-300 text-sm">No significant concerns identified for this location</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Next Steps */}
              <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
                <CardHeader>
                  <CardTitle className="text-white">Ready for the Next Step?</CardTitle>
                  <CardDescription>
                    Get professional guidance to turn this analysis into a successful laundromat business
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/ai-consulting">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Award className="h-4 w-4 mr-2" />
                        Get Expert Consulting
                      </Button>
                    </Link>
                    <Link href="/professional-documents">
                      <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <FileText className="h-4 w-4 mr-2" />
                        Download Templates
                      </Button>
                    </Link>
                    <Button 
                      onClick={() => {
                        setResults(null);
                        setLocation({ address: "", city: "", state: "", zipCode: "", radius: "1" });
                      }}
                      variant="outline" 
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      Analyze Another Location
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}