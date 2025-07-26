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
      id: "professional",
      name: "Professional 3D Design",
      price: 2999,
      deliverables: [
        "Complete 3D floor plan visualization",
        "Optimal washer-dryer ratio analysis",
        "Traffic flow optimization",
        "Equipment placement recommendations",
        "Space utilization report"
      ],
      timeline: "5-7 business days",
      revisions: 3
    },
    {
      id: "premium",
      name: "Premium Design Suite",
      price: 5999,
      deliverables: [
        "Everything in Professional",
        "Interactive 3D walkthrough",
        "Multiple design variations",
        "Customer journey mapping",
        "Revenue optimization analysis",
        "Construction blueprint export"
      ],
      timeline: "7-10 business days",
      revisions: 5
    },
    {
      id: "enterprise",
      name: "Enterprise Design Partnership",
      price: 12999,
      deliverables: [
        "Everything in Premium",
        "VR visualization experience",
        "Multi-location template creation",
        "Brand integration and signage",
        "Contractor coordination",
        "Post-construction optimization"
      ],
      timeline: "2-3 weeks",
      revisions: "Unlimited"
    }
  ];

  const designFeatures = [
    {
      icon: <Box className="h-8 w-8 text-blue-400" />,
      title: "3D Immersive Visualization",
      description: "Walk through your laundromat before construction with photorealistic 3D renderings"
    },
    {
      icon: <Ruler className="h-8 w-8 text-green-400" />,
      title: "Optimal Space Planning",
      description: "Maximize every square foot with AI-powered space optimization algorithms"
    },
    {
      icon: <Users className="h-8 w-8 text-purple-400" />,
      title: "Traffic Flow Analysis",
      description: "Design customer pathways that increase usage and reduce wait times"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-amber-400" />,
      title: "Revenue Optimization",
      description: "Equipment ratios and placement designed for maximum profitability"
    }
  ];

  const handleDesignAnalysis = async () => {
    setIsDesigning(true);
    setDesignStep(0);
    
    const steps = [
      "Analyzing space dimensions...",
      "Calculating optimal equipment ratios...",
      "Modeling traffic flow patterns...",
      "Optimizing layout for revenue...",
      "Generating 3D visualizations...",
      "Creating design recommendations..."
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setDesignStep(i + 1);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    // Simulate design results
    const mockResults: DesignResults = {
      optimalLayout: "L-shaped configuration with central folding area",
      washerDryer_ratio: "2.1:1 (42 washers, 20 dryers)",
      trafficFlow: "Counter-clockwise circulation pattern",
      utilizationRate: "87% space efficiency",
      revenueProjection: "$28,400/month potential",
      designScore: 94,
      recommendations: [
        "Install high-capacity washers near entrance for visibility",
        "Position dryers along perimeter for heat dissipation",
        "Create dedicated folding stations between equipment rows",
        "Add premium vending area in high-traffic zone",
        "Implement express wash section for quick turnaround"
      ],
      visualizations: [
        "3D Floor Plan Rendering",
        "Traffic Flow Heat Map",
        "Equipment Utilization Analysis",
        "Customer Journey Visualization"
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
              Premium 3D Laundromat Design
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-8">
              Revolutionary 3D design consultation with optimal spacing, traffic flow analysis, 
              and perfect washer-dryer ratios. Transform your space into a profit-generating machine 
              with immersive visualization technology.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2 text-blue-400">
                <Box className="h-5 w-5" />
                <span>3D Immersive Design</span>
              </div>
              <div className="flex items-center space-x-2 text-green-400">
                <Target className="h-5 w-5" />
                <span>Traffic Flow Optimization</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-400">
                <TrendingUp className="h-5 w-5" />
                <span>Revenue Maximization</span>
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
                  3D Design Consultation Setup
                </CardTitle>
                <CardDescription>
                  Provide your space specifications for comprehensive 3D design analysis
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

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Construction Budget</label>
                    <Select value={designSpecs.budget} onValueChange={(value) => setDesignSpecs({...designSpecs, budget: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="100k-200k">$100K - $200K</SelectItem>
                        <SelectItem value="200k-350k">$200K - $350K</SelectItem>
                        <SelectItem value="350k-500k">$350K - $500K</SelectItem>
                        <SelectItem value="500k+">$500K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Target Daily Customers</label>
                    <Select value={designSpecs.targetFootTraffic} onValueChange={(value) => setDesignSpecs({...designSpecs, targetFootTraffic: value})}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                        <SelectValue placeholder="Expected foot traffic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50-100">50-100 customers/day</SelectItem>
                        <SelectItem value="100-200">100-200 customers/day</SelectItem>
                        <SelectItem value="200-300">200-300 customers/day</SelectItem>
                        <SelectItem value="300+">300+ customers/day</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Design Style Preference</label>
                  <Select value={designSpecs.designStyle} onValueChange={(value) => setDesignSpecs({...designSpecs, designStyle: value})}>
                    <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                      <SelectValue placeholder="Choose design aesthetic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Modern & Minimalist</SelectItem>
                      <SelectItem value="industrial">Industrial Chic</SelectItem>
                      <SelectItem value="traditional">Traditional & Comfortable</SelectItem>
                      <SelectItem value="premium">Premium & Upscale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={handleDesignAnalysis}
                  disabled={!designSpecs.length || !designSpecs.width || !designSpecs.budget || isDesigning}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 w-full"
                >
                  {isDesigning ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Creating 3D Design... (Step {designStep}/6)
                    </>
                  ) : (
                    <>
                      <Box className="h-4 w-4 mr-2" />
                      Generate Premium 3D Design ($2,999 value)
                    </>
                  )}
                </Button>

                {isDesigning && (
                  <div className="space-y-2">
                    <Progress value={designStep * 16.67} className="w-full" />
                    <p className="text-center text-slate-400 text-sm">
                      {designStep > 0 && designStep <= 6 ? 
                        ["Analyzing space dimensions...", "Calculating optimal equipment ratios...", "Modeling traffic flow patterns...", "Optimizing layout for revenue...", "Generating 3D visualizations...", "Creating design recommendations..."][designStep - 1] 
                        : "Initializing design engine..."}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Design Results */}
          {results && (
            <div className="max-w-6xl mx-auto space-y-8">
              <Card className="bg-gradient-to-r from-blue-600/20 to-green-600/20 border-blue-400/50">
                <CardContent className="p-8 text-center">
                  <h2 className="text-3xl font-bold text-white mb-4">3D Design Analysis Complete</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <div className="text-2xl font-bold text-blue-400 mb-1">{results.designScore}/100</div>
                      <div className="text-slate-300 text-sm">Design Optimization Score</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400 mb-1">{results.washerDryer_ratio}</div>
                      <div className="text-slate-300 text-sm">Optimal W:D Ratio</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400 mb-1">{results.utilizationRate}</div>
                      <div className="text-slate-300 text-sm">Space Efficiency</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-amber-400 mb-1">{results.revenueProjection}</div>
                      <div className="text-slate-300 text-sm">Revenue Potential</div>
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
              Professional Design Packages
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