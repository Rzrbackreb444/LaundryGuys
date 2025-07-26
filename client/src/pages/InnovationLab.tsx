import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Brain,
  TrendingUp,
  Zap,
  Globe,
  DollarSign,
  Rocket,
  Target,
  BarChart3,
  Network,
  Cpu,
  Database,
  Shield,
  ArrowRight,
  CheckCircle,
  Clock,
  Star,
  Award,
  Lightbulb,
  Sparkles,
  Atom,
  Bot,
  LineChart
} from "lucide-react";
import SEOHead from "@/components/SEOHead";

export default function InnovationLab() {
  const [selectedPhase, setSelectedPhase] = useState("phase1");

  const revolutionaryFeatures = [
    {
      icon: <Brain className="h-8 w-8 text-purple-400" />,
      title: "Predictive Revenue Engine",
      description: "AI models trained on 10,000+ actual laundromat records predict monthly revenue within 3% accuracy",
      status: "In Development",
      impact: "127 variables analyzed",
      timeline: "Q2 2025"
    },
    {
      icon: <Bot className="h-8 w-8 text-blue-400" />,
      title: "Autonomous Deal Flow Machine",
      description: "AI identifies potential sellers before they list, matches buyers automatically, coordinates entire transactions",
      status: "Beta Testing",
      impact: "47+ lending partners",
      timeline: "Q1 2025"
    },
    {
      icon: <Network className="h-8 w-8 text-green-400" />,
      title: "Global Franchise Network",
      description: "Turn-key consultant platform with territory management and automated revenue sharing",
      status: "Launching",
      impact: "200+ consultant target",
      timeline: "Q3 2025"
    },
    {
      icon: <Atom className="h-8 w-8 text-red-400" />,
      title: "Blockchain Integration",
      description: "Property tokenization, smart contracts for revenue distribution, NFT franchise rights",
      status: "Research Phase",
      impact: "Fractional ownership",
      timeline: "Q4 2025"
    }
  ];

  const revenueProjections = [
    {
      category: "SaaS Subscriptions",
      conservative: "$1.79M",
      aggressive: "$23.98M",
      description: "Monthly recurring revenue from analytics and intelligence platforms"
    },
    {
      category: "Transaction Commissions",
      conservative: "$2.76M",
      aggressive: "$11.52M",
      description: "Business sale commissions averaging $9,600 per deal"
    },
    {
      category: "Franchise Network",
      conservative: "$2.25M",
      aggressive: "$18M",
      description: "30% revenue share from independent consultant network"
    },
    {
      category: "Equipment Financing",
      conservative: "$2.25M",
      aggressive: "$8M",
      description: "1.5% commission on equipment financing deals"
    },
    {
      category: "Data Licensing",
      conservative: "$500K",
      aggressive: "$2M",
      description: "Licensing anonymized market data to manufacturers"
    },
    {
      category: "International Markets",
      conservative: "$1M",
      aggressive: "$15M",
      description: "Global expansion to Canada, UK, Australia, and beyond"
    }
  ];

  const totalConservative = revenueProjections.reduce((sum, item) => {
    const value = parseFloat(item.conservative.replace('$', '').replace('M', '').replace('K', ''));
    return sum + (value * (item.conservative.includes('K') ? 0.001 : 1));
  }, 0);

  const totalAggressive = revenueProjections.reduce((sum, item) => {
    const value = parseFloat(item.aggressive.replace('$', '').replace('M', '').replace('K', ''));
    return sum + (value * (item.aggressive.includes('K') ? 0.001 : 1));
  }, 0);

  const implementationPhases = [
    {
      id: "phase1",
      title: "Autonomous Intelligence Layer",
      timeline: "0-6 Months",
      investment: "$2.5M",
      features: [
        "Machine Learning Revenue Forecasting",
        "Market Intelligence Automation", 
        "Competitive Analysis Bots",
        "Real Estate Alert Systems"
      ]
    },
    {
      id: "phase2", 
      title: "Complete Ecosystem Integration",
      timeline: "6-12 Months",
      investment: "$5M",
      features: [
        "Automated Deal Flow Machine",
        "Professional Network Marketplace",
        "Multi-Bank Financial Integration",
        "Transaction Coordination Platform"
      ]
    },
    {
      id: "phase3",
      title: "Passive Revenue Multiplication",
      timeline: "12-18 Months", 
      investment: "$3M",
      features: [
        "SaaS Subscription Tiers",
        "Transaction-Based Revenue Streams",
        "Data Monetization Platform",
        "Insurance Marketplace Integration"
      ]
    },
    {
      id: "phase4",
      title: "Global Expansion Framework",
      timeline: "18-24 Months",
      investment: "$7M",
      features: [
        "Franchise Acceleration System",
        "International Market Adaptation",
        "Multi-Currency Support",
        "Global Vendor Networks"
      ]
    },
    {
      id: "phase5",
      title: "Revolutionary Innovations",
      timeline: "24+ Months",
      investment: "$10M",
      features: [
        "AI-Powered Site Optimization",
        "IoT Equipment Monitoring",
        "Blockchain Property Tokenization",
        "Customer Experience Revolution"
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="Innovation Lab - Revolutionary Laundromat Technology | Laundry Guys"
        description="Explore cutting-edge innovations transforming the laundromat industry. AI-powered analytics, autonomous deal flow, global franchise networks, and blockchain integration."
        keywords="laundromat innovation, AI analytics, predictive revenue, autonomous transactions, franchise technology, blockchain laundromat"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        {/* Hero Section */}
        <div className="relative pt-20 pb-16">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20 opacity-50"></div>
          
          <div className="container mx-auto px-6 relative">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <Sparkles className="h-12 w-12 text-purple-400 mr-4" />
                <h1 className="text-5xl font-bold text-white">Innovation Lab</h1>
              </div>
              
              <p className="text-xl text-purple-200 mb-8 leading-relaxed">
                Revolutionary technologies transforming the laundromat industry from traditional consulting 
                to a $50M+ autonomous business empire
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <Card className="bg-white/10 border-purple-400/30 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <LineChart className="h-8 w-8 text-green-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">${totalConservative.toFixed(1)}M</div>
                    <div className="text-purple-200">Conservative Annual Revenue</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white/10 border-purple-400/30 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <Rocket className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">${totalAggressive.toFixed(1)}M</div>
                    <div className="text-purple-200">Aggressive Growth Target</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white/10 border-purple-400/30 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <Globe className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">Global</div>
                    <div className="text-purple-200">Market Domination</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Revolutionary Features */}
        <div className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Revolutionary Platform Features
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {revolutionaryFeatures.map((feature, index) => (
                <Card key={index} className="bg-white/10 border-purple-400/30 backdrop-blur-sm hover:bg-white/15 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        {feature.icon}
                        <CardTitle className="text-white ml-4">{feature.title}</CardTitle>
                      </div>
                      <Badge variant="secondary" className="bg-purple-600/20 text-purple-200">
                        {feature.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-purple-200 mb-4">{feature.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-purple-300">
                        <Clock className="h-4 w-4 inline mr-1" />
                        {feature.timeline}
                      </div>
                      <div className="text-sm text-purple-300 font-medium">
                        {feature.impact}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Projections */}
        <div className="py-16 bg-black/20">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Revenue Stream Analysis
            </h2>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 gap-6">
                {revenueProjections.map((stream, index) => (
                  <Card key={index} className="bg-white/10 border-purple-400/30 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-white">{stream.category}</h3>
                        <div className="flex gap-4">
                          <div className="text-right">
                            <div className="text-sm text-purple-300">Conservative</div>
                            <div className="text-lg font-bold text-green-400">{stream.conservative}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-purple-300">Aggressive</div>
                            <div className="text-lg font-bold text-purple-400">{stream.aggressive}</div>
                          </div>
                        </div>
                      </div>
                      <p className="text-purple-200 text-sm">{stream.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Card className="mt-8 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-400/50">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">Total Annual Revenue Potential</h3>
                  <div className="text-center mb-4">
                    <div className="text-sm text-amber-400 font-semibold">65.1K Facebook Group Distribution Advantage</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="text-4xl font-bold text-green-400 mb-2">${totalConservative.toFixed(1)}M</div>
                      <div className="text-purple-200">Conservative Scenario</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-purple-400 mb-2">${totalAggressive.toFixed(1)}M</div>
                      <div className="text-purple-200">Aggressive Growth</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Implementation Roadmap */}
        <div className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Implementation Roadmap
            </h2>
            
            <Tabs value={selectedPhase} onValueChange={setSelectedPhase} className="max-w-6xl mx-auto">
              <TabsList className="grid w-full grid-cols-5 bg-white/10">
                {implementationPhases.map((phase) => (
                  <TabsTrigger key={phase.id} value={phase.id} className="text-purple-200 data-[state=active]:text-white">
                    {phase.title.split(' ')[0]} {phase.id.slice(-1)}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {implementationPhases.map((phase) => (
                <TabsContent key={phase.id} value={phase.id}>
                  <Card className="bg-white/10 border-purple-400/30 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white text-2xl">{phase.title}</CardTitle>
                      <CardDescription className="text-purple-200">
                        <div className="flex items-center gap-4">
                          <span><Clock className="h-4 w-4 inline mr-1" />{phase.timeline}</span>
                          <span><DollarSign className="h-4 w-4 inline mr-1" />Investment: {phase.investment}</span>
                        </div>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {phase.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-purple-200">
                            <CheckCircle className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-16 bg-gradient-to-r from-purple-600/20 to-blue-600/20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Transform the Industry?
            </h2>
            <p className="text-xl text-purple-200 mb-8 max-w-3xl mx-auto">
              Join the revolution in laundromat business technology. From AI-powered analytics to 
              global franchise networks, we're building the future of the industry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                <Rocket className="mr-2 h-5 w-5" />
                Join Innovation Program
              </Button>
              <Button size="lg" variant="outline" className="border-purple-400 text-purple-200 hover:bg-purple-400/10">
                <Target className="mr-2 h-5 w-5" />
                Schedule Strategy Session
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}