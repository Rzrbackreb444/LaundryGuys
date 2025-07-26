import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search,
  TrendingUp,
  DollarSign,
  Users,
  MapPin,
  Settings,
  BarChart3,
  Building2,
  Zap,
  Target,
  Globe,
  Award,
  Calculator,
  FileText,
  Database,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function IndustryResearchIntelligence() {
  const [searchQuery, setSearchQuery] = useState('');

  const marketData = {
    global: {
      size: "$19.77B",
      growth: "10.32% CAGR",
      projection: "$39.34B by 2030",
      stores: "35,000 US locations"
    },
    equipment: {
      size: "$4.79B",
      growth: "6.5% CAGR", 
      projection: "$8.43B by 2034",
      leaders: "Alliance Laundry 70% market share"
    },
    demographics: {
      renters: "60-70% of customers",
      income: "$30K-$70K median",
      density: "10K-35K people/sq mile",
      age: "18-35 primary users"
    },
    financing: {
      sba: "5-8% interest rates",
      terms: "Up to 25 years",
      downPayment: "10-20% required",
      success: "95% 5-year survival rate"
    }
  };

  const researchAreas = [
    {
      id: "market-analysis",
      title: "Market Intelligence",
      icon: TrendingUp,
      description: "Complete market size, growth trends, and competitive landscape analysis",
      features: [
        "Real-time market sizing ($19.77B global, 10.32% CAGR)",
        "Regional growth patterns and opportunities",
        "Competitive intelligence and market share data",
        "Industry consolidation trends and M&A activity"
      ],
      data: [
        { metric: "Global Market Size (2024)", value: "$19.77 billion" },
        { metric: "Projected Growth Rate", value: "10.32% CAGR" },
        { metric: "Market Value by 2030", value: "$39.34 billion" },
        { metric: "US Store Count", value: "18,374-35,000 locations" }
      ]
    },
    {
      id: "equipment-research",
      title: "Equipment Intelligence",
      icon: Settings,
      description: "Comprehensive commercial laundry equipment market research and analysis",
      features: [
        "Manufacturer market share analysis (Alliance 70%)",
        "Equipment pricing trends and cost optimization",
        "Technology integration opportunities (IoT, AI)",
        "Maintenance cost benchmarks and lifecycle analysis"
      ],
      data: [
        { metric: "Equipment Market Size", value: "$4.79 billion" },
        { metric: "Market Leader Share", value: "Alliance Laundry 70%" },
        { metric: "Growth Projection", value: "$8.43B by 2034" },
        { metric: "Technology Adoption", value: "10% AI integration" }
      ]
    },
    {
      id: "demographic-analysis",
      title: "Customer Demographics",
      icon: Users,
      description: "Deep demographic analysis for optimal location and service planning",
      features: [
        "Population density requirements (10K-35K/sq mile)",
        "Renter percentage analysis (60-70% customer base)",
        "Income distribution patterns ($30K-$70K median)",
        "Age and lifestyle segmentation strategies"
      ],
      data: [
        { metric: "Renter Customer Base", value: "60-70%" },
        { metric: "Target Income Range", value: "$30K-$70K" },
        { metric: "Optimal Density", value: "20K+ people/sq mile" },
        { metric: "Primary Age Group", value: "18-35 years" }
      ]
    },
    {
      id: "financial-benchmarks",
      title: "Financial Intelligence",
      icon: DollarSign,
      description: "Complete financial benchmarking and performance metrics analysis",
      features: [
        "Operating cost breakdowns ($5.7K-$17.8K monthly)",
        "Profit margin benchmarks (20-35% average)",
        "ROI expectations and timeline analysis",
        "Utility cost optimization strategies"
      ],
      data: [
        { metric: "Average Profit Margin", value: "20-35%" },
        { metric: "Monthly Operating Costs", value: "$5.7K-$17.8K" },
        { metric: "ROI Range", value: "15-40%" },
        { metric: "5-Year Success Rate", value: "95%" }
      ]
    },
    {
      id: "financing-research",
      title: "Financing Intelligence",
      icon: Building2,
      description: "Comprehensive financing options and lending market analysis",
      features: [
        "SBA loan programs and requirements (5-8% rates)",
        "Equipment financing options and terms",
        "Lender comparison and success rates",
        "Down payment and collateral requirements"
      ],
      data: [
        { metric: "SBA Interest Rates", value: "5-8%" },
        { metric: "Maximum SBA Amount", value: "$5 million" },
        { metric: "Typical Down Payment", value: "10-20%" },
        { metric: "Equipment Financing", value: "60-120 months" }
      ]
    },
    {
      id: "location-intelligence",
      title: "Location Analytics",
      icon: MapPin,
      description: "Advanced location analysis and site selection intelligence",
      features: [
        "Demographic heat mapping and analysis",
        "Competition density and market saturation",
        "Foot traffic patterns and accessibility",
        "Real estate cost optimization strategies"
      ],
      data: [
        { metric: "Minimum Population", value: "12,000 in trade area" },
        { metric: "Competition Radius", value: "Max 2 within 1 mile" },
        { metric: "Parking Requirements", value: "1.5 spaces/1000 sq ft" },
        { metric: "Visibility Factor", value: "Critical success metric" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SimpleSEOHead 
        title="Industry Research Intelligence - Complete Laundromat Business Analysis | Laundry Guys"
        description="Comprehensive laundromat industry research platform. Market intelligence, equipment analysis, demographics, financial benchmarks, and location analytics."
      />
      
      {/* Research Intelligence Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Database className="h-16 w-16 text-blue-400 mr-4" />
              <h1 className="text-5xl md:text-7xl font-bold">
                Industry Research Intelligence
              </h1>
            </div>
            <p className="text-2xl text-slate-300 mb-8 leading-relaxed">
              Comprehensive data analysis covering every aspect of the laundromat industry.<br />
              Market intelligence, equipment research, demographics, financials, and location analytics.
            </p>
            
            {/* Key Metrics Overview */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="bg-blue-800/30 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-300 mb-2">{marketData.global.size}</div>
                <div className="text-sm text-blue-200">Global Market Size</div>
              </div>
              <div className="bg-green-800/30 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-green-300 mb-2">{marketData.global.growth}</div>
                <div className="text-sm text-green-200">Annual Growth Rate</div>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-purple-300 mb-2">{marketData.global.stores}</div>
                <div className="text-sm text-purple-200">US Locations</div>
              </div>
              <div className="bg-orange-800/30 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-orange-300 mb-2">{marketData.financing.success}</div>
                <div className="text-sm text-orange-200">Success Rate</div>
              </div>
            </div>
            
            {/* Research Search */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search industry data, trends, benchmarks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-16 text-xl bg-slate-800 border-slate-700 text-white placeholder-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Research Areas */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
            Complete Industry Intelligence
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {researchAreas.map(area => {
              const Icon = area.icon;
              return (
                <Card key={area.id} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-300">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{area.title}</CardTitle>
                        <p className="text-sm text-slate-600 mt-1">{area.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Key Data Points */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-900 mb-3">Key Metrics:</h4>
                      {area.data.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="text-sm text-slate-600">{item.metric}</span>
                          <span className="font-semibold text-slate-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Research Features */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-900 mb-3">Research Includes:</h4>
                      {area.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                      Access Full Research
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Research Methodology */}
          <Card className="mb-16 bg-gradient-to-r from-slate-50 to-blue-50">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Research Methodology</CardTitle>
              <p className="text-center text-slate-600 text-lg">
                Our comprehensive research approach combines multiple data sources for complete industry intelligence
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Database className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Primary Data</h4>
                  <p className="text-sm text-slate-600">Industry surveys, owner interviews, financial analysis</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Market Research</h4>
                  <p className="text-sm text-slate-600">IBISWorld, Grand View Research, market intelligence firms</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Real-Time Analysis</h4>
                  <p className="text-sm text-slate-600">Live market data, pricing trends, competitive intelligence</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-orange-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Expert Validation</h4>
                  <p className="text-sm text-slate-600">25+ years industry experience, consultant network</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Research Applications */}
          <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <CardContent className="p-12">
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold mb-4">How This Research Helps Everyone</h3>
                <p className="text-xl text-green-100 leading-relaxed">
                  Comprehensive intelligence supporting every stakeholder in the laundromat ecosystem
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-green-200" />
                  <h4 className="text-xl font-bold mb-3">Prospective Owners</h4>
                  <ul className="text-sm text-green-100 space-y-2 text-left">
                    <li>• Market opportunity validation</li>
                    <li>• Location selection criteria</li>
                    <li>• Financial planning benchmarks</li>
                    <li>• Equipment procurement guidance</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <Settings className="h-12 w-12 mx-auto mb-4 text-green-200" />
                  <h4 className="text-xl font-bold mb-3">Current Operators</h4>
                  <ul className="text-sm text-green-100 space-y-2 text-left">
                    <li>• Performance benchmarking</li>
                    <li>• Expansion opportunity analysis</li>
                    <li>• Operational optimization strategies</li>
                    <li>• Technology adoption roadmaps</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <Building2 className="h-12 w-12 mx-auto mb-4 text-green-200" />
                  <h4 className="text-xl font-bold mb-3">Industry Partners</h4>
                  <ul className="text-sm text-green-100 space-y-2 text-left">
                    <li>• Market sizing and forecasting</li>
                    <li>• Competitive landscape analysis</li>
                    <li>• Product development insights</li>
                    <li>• Investment opportunity assessment</li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center mt-12">
                <Link href="/consulting">
                  <Button className="bg-white text-green-600 hover:bg-green-50 h-16 px-12 text-lg font-semibold">
                    <Calculator className="h-6 w-6 mr-3" />
                    Get Custom Research Analysis
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}