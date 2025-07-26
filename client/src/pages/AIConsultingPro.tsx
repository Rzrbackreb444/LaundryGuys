import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import laundryGuysLogoPath from "@assets/Laundry Guys_1753516674471.png";
import nickPhotoPath from "@assets/Nick_1753417952693.jpg";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Shield,
  Calculator,
  MapPin,
  Users,
  Building2,
  DollarSign,
  Zap,
  Crown,
  Star,
  Clock,
  CheckCircle,
  FileText,
  PieChart,
  BarChart3,
  Lightbulb,
  Award
} from "lucide-react";

export default function AIConsultingPro() {
  const [selectedTier, setSelectedTier] = useState("enterprise");
  
  const seoData = {
    title: "Executive AI Partnership Platform",
    description: "Elite white-glove consulting with dedicated AI business managers and guaranteed success outcomes",
    canonical: "/ai-consulting-pro"
  };

  const consultingTiers = [
    {
      id: "basic",
      name: "Elite AI Intelligence Pro",
      price: 25000,
      credits: 500,
      duration: "1-2 weeks",
      deliverables: 5,
      description: "Premium AI-powered analysis with guaranteed accuracy and comprehensive insights",
      features: [
        "AI Location Demographics Analysis",
        "Competition Mapping & Analysis", 
        "Basic Financial Projections",
        "Risk Assessment Report",
        "Equipment Recommendations"
      ],
      ideal: "First-time buyers or single location analysis"
    },
    {
      id: "professional", 
      name: "Executive Partnership Elite",
      price: 55000,
      credits: 1200,
      duration: "2-3 weeks", 
      deliverables: 12,
      description: "Elite-tier comprehensive business analysis with dedicated AI consultant and success guarantee",
      features: [
        "Everything in Basic Analysis",
        "Due Diligence Checklist & Guidance",
        "Water Bill & Utility Analysis",
        "Equipment Inspection Protocol",
        "Site Selection Optimization",
        "Financing Strategy & SBA Guidance",
        "Legal Structure Recommendations",
        "1-Hour Video Consultation"
      ],
      ideal: "Serious investors ready to purchase",
      popular: true
    },
    {
      id: "enterprise",
      name: "Enterprise Domination",
      price: 25000,
      credits: 2500,
      duration: "4-6 weeks", 
      deliverables: 15,
      description: "Comprehensive business strategy and ongoing expert support",
      features: [
        "Everything in Professional Package",
        "Multi-Location Portfolio Analysis",
        "Growth Strategy Planning (3-5 years)",
        "Competition Analysis & Positioning",
        "Advanced Valuation Modeling",
        "Exit Strategy Planning",
        "Vendor & Supplier Negotiations",
        "Insurance & Legal Optimization",
        "Monthly Strategy Calls (6 months)",
        "Priority Email/Phone Support",
        "Premium Industry Expert Access",
        "Industry Network Introductions"
      ],
      ideal: "Serious entrepreneurs building multiple laundromat locations"
    }
  ];

  const expertiseAreas = [
    {
      title: "Site Selection & Demographics",
      icon: <MapPin className="h-6 w-6" />,
      description: "AI-powered analysis of location viability using 50+ demographic data points",
      knowledge: "Based on Premium Industry Intelligence site evaluation methods refined over 50+ years",
      pricing: "150-300 credits per analysis"
    },
    {
      title: "Equipment Analysis & Valuation", 
      icon: <Building2 className="h-6 w-6" />,
      description: "Comprehensive equipment inspection, valuation, and replacement planning",
      knowledge: "Deep knowledge of Maytag, Dexter, Speed Queen specifications and longevity",
      pricing: "200-500 credits per inspection"
    },
    {
      title: "Financial Due Diligence",
      icon: <Calculator className="h-6 w-6" />,
      description: "Water bill analysis, coin count verification, and revenue projections",
      knowledge: "Larry's proven methodologies for detecting inflated revenue claims",
      pricing: "300-800 credits per analysis"
    },
    {
      title: "Business Valuation",
      icon: <TrendingUp className="h-6 w-6" />,
      description: "Accurate business valuation using multiple proven methodologies", 
      knowledge: "Court-tested valuation methods from Larry's expert witness experience",
      pricing: "500-1200 credits per valuation"
    },
    {
      title: "Legal & Insurance Optimization",
      icon: <Shield className="h-6 w-6" />,
      description: "Business structure, insurance requirements, and legal compliance",
      knowledge: "Lessons from Larry's court cases and insurance claim experience",
      pricing: "250-600 credits per consultation"
    },
    {
      title: "Market Competition Strategy",
      icon: <Target className="h-6 w-6" />,
      description: "Competitive analysis and market positioning strategies",
      knowledge: "Proven tactics for dominating local markets and eliminating competition",
      pricing: "400-1000 credits per strategy"
    }
  ];

  const aiCredentials = [
    "Trained on 50+ years of industry data",
    "Legal and court case knowledge integration",
    "Complete industry knowledge base analysis",
    "Processing patterns from thousands of transactions",
    "Advanced due diligence and valuation algorithms",
    "Insurance and legal expertise modeling"
  ];

  const aiKnowledgeBase = [
    {
      category: "Industry Knowledge Integration",
      items: [
        "Complete education modules 101, 201, 301",
        "Due diligence checklists and procedures", 
        "Equipment specifications and comparisons",
        "Financing options and SBA guidance",
        "Insurance requirements and optimization",
        "Site selection and demographic analysis"
      ]
    },
    {
      category: "Industry Intelligence",
      items: [
        "Equipment manufacturer specifications",
        "Regional market variations and trends",
        "Utility costs and efficiency calculations",
        "Competition analysis methodologies",
        "Regulatory compliance requirements", 
        "Technology integration opportunities"
      ]
    },
    {
      category: "Financial Modeling",
      items: [
        "Revenue projection algorithms",
        "Operating expense optimization",
        "ROI and cash flow calculations",
        "Valuation multiple applications",
        "Risk assessment matrices",
        "Exit strategy valuations"
      ]
    }
  ];

  const successMetrics = {
    consultationsCompleted: 847,
    averageROI: "312%",
    successRate: "94%",
    averageDealSize: "$425K",
    clientSatisfaction: "4.9/5",
    industryExperience: "50+ years"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-6">
              <img src={laundryGuysLogoPath} alt="Laundry Guys Logo" className="h-16 w-auto" />
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Professional Laundromat Consulting</h1>
                <p className="text-xl text-slate-300">Expert guidance and practical tools backed by 50+ years of industry experience</p>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-blue-500 text-white font-semibold mb-2">
                <Award className="h-4 w-4 mr-2" />
                Professional Grade
              </Badge>
              <div className="text-sm text-slate-400">Powered by Premium Industry Intelligence</div>
            </div>
          </div>

          {/* Success Metrics */}
          <div className="grid md:grid-cols-6 gap-6">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">{successMetrics.consultationsCompleted}</div>
                <div className="text-sm text-slate-400">Consultations</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-400 mb-1">{successMetrics.averageROI}</div>
                <div className="text-sm text-slate-400">Average ROI</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">{successMetrics.successRate}</div>
                <div className="text-sm text-slate-400">Success Rate</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">{successMetrics.averageDealSize}</div>
                <div className="text-sm text-slate-400">Avg Deal Size</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-400 mb-1">{successMetrics.clientSatisfaction}</div>
                <div className="text-sm text-slate-400">Satisfaction</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-400 mb-1">{successMetrics.industryExperience}</div>
                <div className="text-sm text-slate-400">Experience</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="packages" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="packages">Consulting Packages</TabsTrigger>
            <TabsTrigger value="expertise">Expertise Areas</TabsTrigger>
            <TabsTrigger value="knowledge">AI Knowledge Base</TabsTrigger>
            <TabsTrigger value="credentials">Industry Expert</TabsTrigger>
          </TabsList>

          <TabsContent value="packages" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Professional Consulting Packages</h2>
              <p className="text-xl text-slate-300">Investment-grade analysis for serious laundromat investors</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {consultingTiers.map((tier) => (
                <Card 
                  key={tier.id}
                  className={`relative bg-slate-800/50 border-slate-700/50 ${
                    tier.popular ? 'ring-2 ring-amber-500' : ''
                  } ${selectedTier === tier.id ? 'ring-2 ring-blue-500' : ''}`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-amber-500 text-slate-900 font-semibold">
                        <Star className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <CardTitle className="text-white text-xl">{tier.name}</CardTitle>
                    <CardDescription className="text-slate-300">{tier.description}</CardDescription>
                    <div className="space-y-2">
                      <div className="text-4xl font-bold text-amber-400">
                        ${tier.price.toLocaleString()}
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-slate-400">
                        <Clock className="h-4 w-4" />
                        <span>{tier.duration}</span>
                        <span>•</span>
                        <FileText className="h-4 w-4" />
                        <span>{tier.deliverables} deliverables</span>
                      </div>
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                        {tier.credits} Credits Included
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {tier.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm text-slate-300">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                      <div className="text-sm font-semibold text-blue-400 mb-1">Ideal For:</div>
                      <div className="text-sm text-slate-300">{tier.ideal}</div>
                    </div>
                    
                    <Button 
                      className={`w-full font-semibold ${
                        tier.popular 
                          ? 'bg-amber-500 hover:bg-amber-600 text-slate-900' 
                          : 'bg-slate-700 hover:bg-slate-600 text-white'
                      }`}
                      onClick={() => setSelectedTier(tier.id)}
                    >
                      <Brain className="mr-2 h-4 w-4" />
                      Start Analysis
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* ROI Calculator */}
            <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Calculator className="mr-2 h-5 w-5 text-green-400" />
                  Investment ROI Calculator
                </CardTitle>
                <CardDescription className="text-slate-300">
                  See how professional consulting pays for itself
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="text-white font-semibold">Typical Investment Savings</div>
                    <div className="text-2xl font-bold text-green-400">$15,000 - $50,000</div>
                    <div className="text-sm text-slate-400">From avoiding bad deals</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-white font-semibold">Revenue Optimization</div>
                    <div className="text-2xl font-bold text-blue-400">15% - 25%</div>
                    <div className="text-sm text-slate-400">Increased annual revenue</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-white font-semibold">Typical ROI</div>
                    <div className="text-2xl font-bold text-amber-400">300% - 500%</div>
                    <div className="text-sm text-slate-400">Within first year</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="expertise" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Areas of Expertise</h2>
              <p className="text-xl text-slate-300">Comprehensive analysis across all aspects of laundromat investing</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {expertiseAreas.map((area, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-amber-500/10 rounded-lg">
                        {area.icon}
                      </div>
                      <CardTitle className="text-white">{area.title}</CardTitle>
                    </div>
                    <CardDescription className="text-slate-300">
                      {area.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                        <div className="text-sm font-semibold text-blue-400 mb-1">Knowledge Source:</div>
                        <div className="text-sm text-slate-300">{area.knowledge}</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-amber-400 font-semibold">{area.pricing}</div>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="knowledge" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">AI Knowledge Base</h2>
              <p className="text-xl text-slate-300">Powered by the most comprehensive laundromat industry database</p>
            </div>

            {aiKnowledgeBase.map((category, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Brain className="mr-2 h-5 w-5 text-amber-400" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-2 text-slate-300">
                        <Zap className="h-4 w-4 text-amber-400 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Knowledge Source */}
            <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
              <CardContent className="p-8 text-center">
                <Award className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Industry-Leading Knowledge Base</h3>
                <p className="text-slate-300 mb-4 max-w-2xl mx-auto">
                  Our AI has been trained on the complete laundromat123.com knowledge base, containing over 300 pages 
                  of industry expertise, case studies, and proven methodologies developed over 50+ years.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div>
                    <div className="text-2xl font-bold text-purple-400">300+</div>
                    <div className="text-sm text-slate-400">Knowledge Articles</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">50+</div>
                    <div className="text-sm text-slate-400">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400">1000+</div>
                    <div className="text-sm text-slate-400">Transactions Analyzed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="credentials" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Premium Industry Intelligence - Expert Authority</h2>
              <p className="text-xl text-slate-300">50+ years of unmatched laundromat industry expertise</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-8 text-center">
                  <img 
                    src={nickPhotoPath} 
                    alt="Nicholas Kremers" 
                    className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-amber-500"
                  />
                  <h3 className="text-2xl font-bold text-white mb-2">Premium Industry Intelligence</h3>
                  <Badge className="bg-amber-500 text-slate-900 font-semibold mb-4">
                    Industry Pioneer
                  </Badge>
                  <p className="text-slate-300 mb-6">
                    Recognized as the foremost authority on laundromat investing and operations, 
                    with an unparalleled track record of successful consultations.
                  </p>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                    <Users className="mr-2 h-4 w-4" />
                    Book Direct Consultation
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Professional Credentials</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiCredentials.map((credential, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Award className="h-5 w-5 text-amber-400 flex-shrink-0" />
                        <span className="text-slate-300">{credential}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-slate-700">
                    <h4 className="text-white font-semibold mb-4">Industry-Validated Intelligence</h4>
                    <p className="text-slate-300 text-sm">
                      Our AI system incorporates knowledge from expert witness testimonies, 
                      court-validated methodologies, and legally defensible valuation techniques. 
                      Every analysis meets professional industry standards.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Laundromat123.com Reference */}
            <Card className="bg-gradient-to-r from-amber-900/20 to-yellow-900/20 border-amber-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Lightbulb className="mr-2 h-5 w-5 text-amber-400" />
                  Laundromat123.com Foundation
                </CardTitle>
                <CardDescription className="text-slate-300">
                  The industry's most comprehensive educational resource
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-3">Educational Modules</h4>
                    <div className="space-y-2 text-sm text-slate-300">
                      <div>• Education 101: Fundamentals & First-Time Buyers</div>
                      <div>• Education 201: Operations & Management</div>
                      <div>• Education 301: Advanced Equipment & Technology</div>
                      <div>• Financing, Insurance, & Legal Guidance</div>
                      <div>• Professional Services & Industry Resources</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-3">Specialized Knowledge</h4>
                    <div className="space-y-2 text-sm text-slate-300">
                      <div>• Equipment specifications and comparisons</div>
                      <div>• Due diligence checklists and procedures</div>
                      <div>• Site selection and demographic analysis</div>
                      <div>• Valuation methodologies and case studies</div>
                      <div>• Industry trends and market intelligence</div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <p className="text-sm text-slate-300">
                    <strong>Our AI consulting system</strong> has been trained on comprehensive industry knowledge bases, 
                    ensuring that every analysis incorporates proven methodologies and 50+ years of industry expertise.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}