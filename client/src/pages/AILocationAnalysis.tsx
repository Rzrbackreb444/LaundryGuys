import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  BarChart3, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  Car, 
  GraduationCap,
  Home,
  ShoppingCart,
  Brain,
  Calculator,
  FileText,
  Download,
  Share2,
  Zap
} from "lucide-react";

export default function AILocationAnalysis() {
  const [address, setAddress] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const analysisData = {
    location: "1234 Main Street, Little Rock, AR 72201",
    overallScore: 87,
    recommendation: "EXCELLENT",
    demographics: {
      population: "47,832",
      households: "18,456",
      avgIncome: "$52,400",
      medianAge: "34.2",
      renters: "68%",
      families: "42%"
    },
    competition: {
      radius1mile: 0,
      radius3mile: 2,
      radius5mile: 4,
      marketSaturation: "Low",
      competitorStrength: "Moderate"
    },
    traffic: {
      dailyVehicles: "12,400",
      peakHours: "7-9am, 5-7pm",
      visibility: "High",
      accessibility: "Excellent",
      parking: "25 spaces"
    },
    financials: {
      projectedRevenue: "$285,000",
      estimatedExpenses: "$165,000",
      netIncome: "$120,000",
      roi: "31%",
      paybackPeriod: "3.2 years",
      breakEven: "18 months"
    },
    risks: [
      { factor: "Competition Risk", level: "Low", description: "Limited competition within 3-mile radius" },
      { factor: "Market Saturation", level: "Low", description: "High demand relative to supply" },
      { factor: "Economic Stability", level: "Medium", description: "Stable local economy with growth potential" },
      { factor: "Demographic Shift", level: "Low", description: "Growing young professional population" }
    ],
    opportunities: [
      "High-density apartment complexes nearby",
      "University student population",
      "Limited wash-dry-fold services in area",
      "Potential for commercial accounts",
      "Growing neighborhood development"
    ]
  };

  const handleAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-amber-500/10 text-amber-400 border-amber-500/20">
              AI-Powered Analysis
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-4">LaundryLocator AI</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Revolutionary location analysis using 50+ data points to predict laundromat success
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <Input
                  placeholder="Enter address or zip code..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="pl-12 h-12 bg-slate-800 border-slate-600 text-white text-lg"
                />
              </div>
              <Button 
                size="lg" 
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8"
                onClick={handleAnalysis}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Brain className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-5 w-5" />
                    Analyze Location
                  </>
                )}
              </Button>
            </div>
            
            {isAnalyzing && (
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Gathering demographic data...</span>
                  <span>33%</span>
                </div>
                <Progress value={33} className="h-2" />
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Analyzing competition...</span>
                  <span>67%</span>
                </div>
                <Progress value={67} className="h-2" />
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Calculating financial projections...</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      {analysisComplete && (
        <div className="container mx-auto px-4 py-8">
          {/* Overall Score */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-4 bg-slate-800/50 border border-slate-700/50 rounded-lg p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">{analysisData.overallScore}/100</div>
                <div className="text-lg font-semibold text-white">Overall Score</div>
              </div>
              <div className="w-px h-16 bg-slate-600"></div>
              <div className="text-center">
                <Badge 
                  className={`text-lg px-4 py-2 ${
                    analysisData.recommendation === "EXCELLENT" 
                      ? "bg-green-500 text-white" 
                      : "bg-amber-500 text-slate-900"
                  }`}
                >
                  {analysisData.recommendation}
                </Badge>
                <div className="text-sm text-slate-400 mt-2">Recommendation</div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="demographics" className="space-y-8">
            <TabsList className="grid w-full grid-cols-5 bg-slate-800/50">
              <TabsTrigger value="demographics">Demographics</TabsTrigger>
              <TabsTrigger value="competition">Competition</TabsTrigger>
              <TabsTrigger value="traffic">Traffic & Access</TabsTrigger>
              <TabsTrigger value="financials">Financial Projections</TabsTrigger>
              <TabsTrigger value="analysis">Risk Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="demographics" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="mr-2 h-5 w-5 text-amber-400" />
                    Demographic Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Population and household characteristics within 3-mile radius
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div>
                        <div className="text-2xl font-bold text-white">{analysisData.demographics.population}</div>
                        <div className="text-sm text-slate-400">Total Population</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">{analysisData.demographics.households}</div>
                        <div className="text-sm text-slate-400">Households</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="text-2xl font-bold text-green-400">{analysisData.demographics.avgIncome}</div>
                        <div className="text-sm text-slate-400">Average Income</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">{analysisData.demographics.medianAge}</div>
                        <div className="text-sm text-slate-400">Median Age</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="text-2xl font-bold text-amber-400">{analysisData.demographics.renters}</div>
                        <div className="text-sm text-slate-400">Renter Households</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">{analysisData.demographics.families}</div>
                        <div className="text-sm text-slate-400">Family Households</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="competition" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5 text-amber-400" />
                    Competition Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Competitor mapping and market saturation assessment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">Competitor Count by Radius</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Within 1 mile</span>
                          <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                            {analysisData.competition.radius1mile} competitors
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Within 3 miles</span>
                          <Badge variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
                            {analysisData.competition.radius3mile} competitors
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Within 5 miles</span>
                          <Badge variant="secondary" className="bg-red-500/10 text-red-400 border-red-500/20">
                            {analysisData.competition.radius5mile} competitors
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">Market Assessment</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-lg font-semibold text-green-400">{analysisData.competition.marketSaturation}</div>
                          <div className="text-sm text-slate-400">Market Saturation</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-amber-400">{analysisData.competition.competitorStrength}</div>
                          <div className="text-sm text-slate-400">Competitor Strength</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="traffic" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Car className="mr-2 h-5 w-5 text-amber-400" />
                    Traffic & Accessibility
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Location visibility, traffic patterns, and accessibility assessment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div>
                        <div className="text-2xl font-bold text-white">{analysisData.traffic.dailyVehicles}</div>
                        <div className="text-sm text-slate-400">Daily Vehicle Count</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-amber-400">{analysisData.traffic.peakHours}</div>
                        <div className="text-sm text-slate-400">Peak Traffic Hours</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-white">{analysisData.traffic.parking}</div>
                        <div className="text-sm text-slate-400">Available Parking</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Visibility Rating</span>
                        <Badge className="bg-green-500 text-white">{analysisData.traffic.visibility}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Accessibility</span>
                        <Badge className="bg-green-500 text-white">{analysisData.traffic.accessibility}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financials" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <DollarSign className="mr-2 h-5 w-5 text-amber-400" />
                    Financial Projections
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Revenue and profitability analysis based on market data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-400 mb-2">{analysisData.financials.projectedRevenue}</div>
                      <div className="text-sm text-slate-400">Projected Annual Revenue</div>
                    </div>
                    <div className="text-center p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-400 mb-2">{analysisData.financials.estimatedExpenses}</div>
                      <div className="text-sm text-slate-400">Estimated Annual Expenses</div>
                    </div>
                    <div className="text-center p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                      <div className="text-2xl font-bold text-amber-400 mb-2">{analysisData.financials.netIncome}</div>
                      <div className="text-sm text-slate-400">Net Annual Income</div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6 mt-6">
                    <div className="text-center">
                      <div className="text-xl font-bold text-white">{analysisData.financials.roi}</div>
                      <div className="text-sm text-slate-400">Return on Investment</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-white">{analysisData.financials.paybackPeriod}</div>
                      <div className="text-sm text-slate-400">Payback Period</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-white">{analysisData.financials.breakEven}</div>
                      <div className="text-sm text-slate-400">Break-Even Point</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analysis" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Risk Factors</CardTitle>
                    <CardDescription className="text-slate-300">
                      Potential challenges and mitigation strategies
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysisData.risks.map((risk, index) => (
                        <div key={index} className="border-l-4 border-amber-500 pl-4">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-white">{risk.factor}</h4>
                            <Badge 
                              variant="secondary"
                              className={`${
                                risk.level === "Low" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                                risk.level === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                "bg-red-500/10 text-red-400 border-red-500/20"
                              }`}
                            >
                              {risk.level}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-300">{risk.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Growth Opportunities</CardTitle>
                    <CardDescription className="text-slate-300">
                      Market advantages and expansion potential
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysisData.opportunities.map((opportunity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <TrendingUp className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-sm text-slate-300">{opportunity}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              <Share2 className="mr-2 h-4 w-4" />
              Share Analysis
            </Button>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              <Calculator className="mr-2 h-4 w-4" />
              Financing Options
            </Button>
          </div>
        </div>
      )}

      {/* Features Section */}
      {!analysisComplete && (
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">50+ Data Points Analyzed</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Our AI analyzes comprehensive market data to predict your laundromat's success potential
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Demographics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Population density, income levels, age distribution, and household composition</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Competition</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Competitor mapping, pricing analysis, and market saturation assessment</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Car className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Traffic & Access</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Vehicle counts, visibility ratings, parking availability, and accessibility</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Financial Projections</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Revenue forecasting, ROI calculations, and break-even analysis</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}