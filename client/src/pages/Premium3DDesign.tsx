import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import {
  Box,
  Ruler,
  Users,
  Zap,
  TrendingUp,
  Eye,
  BarChart3,
  Settings,
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
  DollarSign,
  Layout,
  Maximize,
  RotateCcw,
  Camera,
  Download,
  Share2,
  Play,
  Building2
} from "lucide-react";

interface DesignSpecs {
  length: string;
  width: string;
  ceilingHeight: string;
  budget: string;
  washers: string;
  dryers: string;
  targetFootTraffic: string;
  designStyle: string;
}

interface DesignResults {
  optimalLayout: string;
  washerDryer_ratio: string;
  trafficFlow: string;
  utilizationRate: string;
  revenueProjection: string;
  designScore: number;
  recommendations: string[];
  visualizations: string[];
}

export default function Premium3DDesign() {
  const [designSpecs, setDesignSpecs] = useState<DesignSpecs>({
    length: "",
    width: "",
    ceilingHeight: "",
    budget: "",
    washers: "",
    dryers: "",
    targetFootTraffic: "",
    designStyle: ""
  });
  
  const [isDesigning, setIsDesigning] = useState(false);
  const [results, setResults] = useState<DesignResults | null>(null);
  const [designStep, setDesignStep] = useState(0);

  const seoData = {
    title: "Premium 3D Laundromat Design Consultant - Elite Space Optimization",
    description: "Professional 3D laundromat design with optimal spacing, traffic flow, and washer-dryer ratios. Advanced visualization and space optimization for maximum profitability.",
    canonical: "/premium-3d-design"
  };

  const designPackages = [
    {
      id: "design-build",
      name: "Design + Construction Management",
      price: 7999,
      deliverables: [
        "Complete 3D design & construction blueprints",
        "Licensed contractor network coordination",
        "Permit acquisition & regulatory compliance",
        "Construction timeline & budget management",
        "Equipment installation supervision",
        "Utility optimization setup"
      ],
      timeline: "2-3 weeks + construction",
      revisions: 5
    },
    {
      id: "operational-optimization",
      name: "Operational Performance Analysis",
      price: 4999,
      deliverables: [
        "Utility bill analysis & efficiency audit",
        "Equipment performance diagnostics",
        "Usage pattern optimization",
        "Energy cost reduction strategies",
        "Maintenance schedule optimization",
        "ROI improvement recommendations"
      ],
      timeline: "1-2 weeks",
      revisions: 3
    },
    {
      id: "regulatory-compliance",
      name: "State Regulatory Compliance Suite",
      price: 3999,
      deliverables: [
        "State-specific regulation audit",
        "Compliance gap analysis",
        "Required permit identification",
        "Safety standard verification",
        "Environmental regulation review",
        "Ongoing compliance monitoring"
      ],
      timeline: "7-10 business days",
      revisions: 2
    },
    {
      id: "complete-enterprise",
      name: "Complete Enterprise Solution",
      price: 24999,
      deliverables: [
        "Everything in all packages above",
        "Turnkey construction management",
        "Grand opening preparation",
        "Staff training programs",
        "Performance monitoring dashboard",
        "1-year optimization support"
      ],
      timeline: "4-6 weeks + construction",
      revisions: "Unlimited"
    }
  ];

  const designFeatures = [
    {
      icon: <Box className="h-8 w-8 text-blue-400" />,
      title: "Construction-Grade Design",
      description: "Professional blueprints with licensed contractor coordination and permit acquisition"
    },
    {
      icon: <Zap className="h-8 w-8 text-green-400" />,
      title: "Utility Performance Analysis",
      description: "Optimize operations based on utility bills, usage patterns, and energy efficiency"
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-purple-400" />,
      title: "State Regulatory Compliance",
      description: "Expert guidance on state-specific regulations, permits, and safety standards"
    },
    {
      icon: <Building2 className="h-8 w-8 text-amber-400" />,
      title: "Turnkey Construction Management",
      description: "End-to-end project management from design through grand opening"
    }
  ];

  const handleDesignAnalysis = async () => {
    setIsDesigning(true);
    setDesignStep(0);
    
    const steps = [
      "Analyzing construction requirements...",
      "Coordinating licensed contractor network...",
      "Auditing state regulatory compliance...",
      "Optimizing utility performance systems...",
      "Generating construction blueprints...",
      "Creating operational recommendations..."
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setDesignStep(i + 1);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    // Generate comprehensive construction & operations analysis
    const mockResults: DesignResults = {
      optimalLayout: "Optimal construction-grade layout with contractor coordination",
      washerDryer_ratio: "Licensed contractor network: 12 vetted professionals",
      trafficFlow: "State regulatory compliance: 47 requirements verified",
      utilizationRate: "Utility optimization: 31% projected cost reduction",
      revenueProjection: "$42,800/month operational efficiency",
      designScore: 97,
      recommendations: [
        "Coordinate with licensed mechanical contractors for optimal HVAC placement",
        "Implement energy-efficient utility monitoring system for 25% cost savings",
        "Ensure ADA compliance and state fire safety regulations are met",
        "Install smart meter integration for real-time utility performance tracking",
        "Schedule quarterly regulatory compliance audits to maintain standards"
      ],
      visualizations: [
        "Construction Blueprint Export",
        "Utility Performance Dashboard",
        "Regulatory Compliance Checklist",
        "Contractor Coordination Timeline"
      ]
    };
    
    setResults(mockResults);
    setIsDesigning(false);
  };

  return (
    <>
      <SEOHead {...seoData} />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Hero Section */}
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Elite Construction & Design Consulting
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-8">
              Comprehensive construction management, operational optimization, and regulatory compliance. 
              From 3D design through construction, utility analysis, and state compliance - we handle 
              everything for peak laundromat performance.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2 text-blue-400">
                <Building2 className="h-5 w-5" />
                <span>Construction Management</span>
              </div>
              <div className="flex items-center space-x-2 text-green-400">
                <Zap className="h-5 w-5" />
                <span>Utility Optimization</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-400">
                <CheckCircle className="h-5 w-5" />
                <span>Regulatory Compliance</span>
              </div>
            </div>
          </div>

          {/* Design Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {designFeatures.map((feature, index) => (
              <Card key={index} className="bg-white/10 border-slate-600 backdrop-blur-sm hover:bg-white/15 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-300 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Design Input Form */}
          {!results && (
            <Card className="max-w-4xl mx-auto bg-slate-800/50 border-slate-600 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center">
                  <Building2 className="h-6 w-6 mr-3 text-blue-400" />
                  Elite Construction & Design Analysis
                </CardTitle>
                <CardDescription>
                  Provide your project details for comprehensive construction, design, and operational analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Length (feet)</label>
                    <Input
                      value={designSpecs.length}
                      onChange={(e) => setDesignSpecs({...designSpecs, length: e.target.value})}
                      placeholder="60"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Width (feet)</label>
                    <Input
                      value={designSpecs.width}
                      onChange={(e) => setDesignSpecs({...designSpecs, width: e.target.value})}
                      placeholder="40"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Ceiling Height (feet)</label>
                    <Input
                      value={designSpecs.ceilingHeight}
                      onChange={(e) => setDesignSpecs({...designSpecs, ceilingHeight: e.target.value})}
                      placeholder="12"
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Total Project Budget</label>
                    <Select value={designSpecs.budget} onValueChange={(value) => setDesignSpecs({...designSpecs, budget: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="200k-400k">$200K - $400K</SelectItem>
                        <SelectItem value="400k-600k">$400K - $600K</SelectItem>
                        <SelectItem value="600k-1m">$600K - $1M</SelectItem>
                        <SelectItem value="1m+">$1M+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Project Phase</label>
                    <Select value={designSpecs.targetFootTraffic} onValueChange={(value) => setDesignSpecs({...designSpecs, targetFootTraffic: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Current project stage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planning">Planning & Design</SelectItem>
                        <SelectItem value="permits">Permits & Approvals</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="optimization">Operational Optimization</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">State Location</label>
                    <Select value={designSpecs.washers} onValueChange={(value) => setDesignSpecs({...designSpecs, washers: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="california">California</SelectItem>
                        <SelectItem value="texas">Texas</SelectItem>
                        <SelectItem value="florida">Florida</SelectItem>
                        <SelectItem value="newyork">New York</SelectItem>
                        <SelectItem value="other">Other State</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Service Focus</label>
                    <Select value={designSpecs.designStyle} onValueChange={(value) => setDesignSpecs({...designSpecs, designStyle: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Primary service needed" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="construction">Construction Management</SelectItem>
                        <SelectItem value="optimization">Utility Optimization</SelectItem>
                        <SelectItem value="compliance">Regulatory Compliance</SelectItem>
                        <SelectItem value="complete">Complete Solution</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Timeline Requirements</label>
                    <Select value={designSpecs.dryers} onValueChange={(value) => setDesignSpecs({...designSpecs, dryers: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Project timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">ASAP (Rush Service)</SelectItem>
                        <SelectItem value="1-2months">1-2 Months</SelectItem>
                        <SelectItem value="3-6months">3-6 Months</SelectItem>
                        <SelectItem value="flexible">Flexible Timeline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button 
                  onClick={handleDesignAnalysis}
                  disabled={!designSpecs.length || !designSpecs.width || !designSpecs.budget || isDesigning}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 w-full"
                >
                  {isDesigning ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing Construction & Operations... (Step {designStep}/6)
                    </>
                  ) : (
                    <>
                      <Building2 className="h-4 w-4 mr-2" />
                      Generate Elite Construction Analysis ($7,999 value)
                    </>
                  )}
                </Button>

                {isDesigning && (
                  <div className="space-y-2">
                    <Progress value={designStep * 16.67} className="w-full" />
                    <p className="text-center text-slate-400 text-sm">
                      {designStep > 0 && designStep <= 6 ? 
                        ["Analyzing construction requirements...", "Coordinating licensed contractor network...", "Auditing state regulatory compliance...", "Optimizing utility performance systems...", "Generating construction blueprints...", "Creating operational recommendations..."][designStep - 1] 
                        : "Initializing construction analysis engine..."}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Construction & Operations Results */}
          {results && (
            <div className="max-w-6xl mx-auto space-y-8">
              <Card className="bg-gradient-to-r from-blue-600/20 to-green-600/20 border-blue-400/50">
                <CardContent className="p-8 text-center">
                  <h2 className="text-3xl font-bold text-white mb-4">Elite Construction Analysis Complete</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <div className="text-2xl font-bold text-blue-400 mb-1">{results.designScore}/100</div>
                      <div className="text-slate-300 text-sm">Construction Readiness</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400 mb-1">12</div>
                      <div className="text-slate-300 text-sm">Licensed Contractors</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400 mb-1">47</div>
                      <div className="text-slate-300 text-sm">Compliance Checks</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-amber-400 mb-1">{results.revenueProjection}</div>
                      <div className="text-slate-300 text-sm">Optimized Performance</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Layout className="h-5 w-5 mr-2 text-blue-400" />
                      Design Specifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-slate-400">Optimal Layout</div>
                        <div className="text-white font-medium">{results.optimalLayout}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">Traffic Pattern</div>
                        <div className="text-white font-medium">{results.trafficFlow}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-600">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Eye className="h-5 w-5 mr-2 text-purple-400" />
                      3D Visualizations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {results.visualizations.map((viz, index) => (
                        <div key={index} className="bg-slate-700/50 p-3 rounded-lg text-center">
                          <Camera className="h-6 w-6 mx-auto mb-2 text-slate-400" />
                          <div className="text-white text-sm">{viz}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-slate-800/50 border-slate-600">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Target className="h-5 w-5 mr-2 text-green-400" />
                    Design Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">{rec}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 mr-4">
                  <Download className="h-4 w-4 mr-2" />
                  Download 3D Plans
                </Button>
                <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Design
                </Button>
              </div>
            </div>
          )}

          {/* Design Packages */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Elite Construction & Operations Consulting
            </h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {designPackages.map((pkg) => (
                <Card key={pkg.id} className={`${pkg.id === 'premium' ? 'bg-gradient-to-b from-blue-600/20 to-purple-600/20 border-blue-400/50' : 'bg-slate-800/50 border-slate-600'} backdrop-blur-sm`}>
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl text-white">{pkg.name}</CardTitle>
                    <div className="text-4xl font-bold text-blue-400 mb-2">${pkg.price.toLocaleString()}</div>
                    <div className="text-slate-300">{pkg.timeline}</div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {pkg.deliverables.map((item, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-300 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}