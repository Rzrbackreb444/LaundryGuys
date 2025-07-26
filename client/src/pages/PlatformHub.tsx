import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  DollarSign, 
  Wrench, 
  BarChart3, 
  Brain, 
  Users, 
  FileText,
  Phone,
  ArrowRight,
  CheckCircle,
  Clock,
  TrendingUp,
  Target,
  Zap,
  Building2,
  Star
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function PlatformHub() {
  const [activeHub, setActiveHub] = useState("funding");

  // 3x3 Hub Grid - Complete Laundromat Business Ecosystem
  const hubSystem = [
    {
      id: "location",
      title: "Location Analysis Hub",
      subtitle: "AI-Powered Market Research",
      description: "Comprehensive demographic analysis with 35+ data points to identify optimal laundromat locations",
      icon: <MapPin className="h-8 w-8" />,
      color: "bg-teal-500",
      route: "/location-analysis",
      features: [
        "Population density analysis",
        "Income demographics", 
        "Competition mapping",
        "Elite PEP Intelligence System",
        "Revenue projections"
      ],
      pricing: "$299 per analysis",
      revenue: "$299 × 100 analyses/month = $29,900"
    },
    {
      id: "funding",
      title: "Funding Hub",
      subtitle: "Multi-Tier Lending Network",
      description: "Access to 75+ lenders through Levr, LendingClub, and Lendflow partnerships with automated routing",
      icon: <DollarSign className="h-8 w-8" />,
      color: "bg-green-500",
      route: "/funding",
      features: [
        "Levr.ai integration (50+ lenders)",
        "LendingClub direct API",
        "Lendflow network access",  
        "SBA loan facilitation",
        "Asset-based lending"
      ],
      pricing: "1-3% commission",
      revenue: "$500K avg loan × 3% × 20 deals = $30,000"
    },
    {
      id: "equipment",
      title: "Equipment Hub", 
      subtitle: "USA-Made Commercial Systems",
      description: "AAdvantage Laundry Systems partnership with complete equipment packages and financing options",
      icon: <Wrench className="h-8 w-8" />,
      color: "bg-blue-500",
      route: "/equipment-calculator",
      features: [
        "AAdvantage Laundry partnership",
        "Commercial washers/dryers",
        "Installation coordination",
        "Equipment financing",
        "Maintenance programs"
      ],
      pricing: "1.5% commission",
      revenue: "$150K avg package × 1.5% × 15 deals = $33,750"
    },
    {
      id: "analytics",
      title: "Analytics Hub",
      subtitle: "Business Intelligence Dashboard", 
      description: "Real-time performance tracking, financial modeling, and competitive analysis for existing owners",
      icon: <BarChart3 className="h-8 w-8" />,
      color: "bg-purple-500",
      route: "/dashboard",
      features: [
        "Performance dashboards",
        "Financial modeling",
        "Competitive analysis",
        "ROI optimization",
        "Market trend tracking"
      ],
      pricing: "$99-199/month SaaS",
      revenue: "$149 avg × 200 subscribers = $29,800"
    },
    {
      id: "servicetech",
      title: "ServiceTech AI Hub",
      subtitle: "24/7 Equipment Diagnostics",
      description: "AI-powered equipment monitoring, predictive maintenance, and technical support for operations",
      icon: <Brain className="h-8 w-8" />,
      color: "bg-orange-500", 
      route: "/servicetech-ai",
      features: [
        "24/7 equipment monitoring",
        "Predictive maintenance",
        "Diagnostic troubleshooting",
        "Repair scheduling",
        "Parts procurement"
      ],
      pricing: "$99-399/month",
      revenue: "$199 avg × 150 subscribers = $29,850"
    },
    {
      id: "consulting",
      title: "Expert Consulting Hub",
      subtitle: "50+ Years Industry Expertise",
      description: "Professional business consulting from site selection to profitable operations with Nicholas Kremers",
      icon: <Users className="h-8 w-8" />,
      color: "bg-indigo-500",
      route: "/consulting",
      features: [
        "Business plan development",
        "Site selection guidance", 
        "Operations optimization",
        "Financial planning",
        "Industry connections"
      ],
      pricing: "$2,500-$25,000 packages",
      revenue: "$7,500 avg × 8 clients = $60,000"
    },
    {
      id: "documents",
      title: "Document Hub",
      subtitle: "Professional Business Templates",
      description: "Industry-standard templates and guides developed with Premium Industry Intelligence for all aspects of laundromat business",
      icon: <FileText className="h-8 w-8" />,
      color: "bg-red-500",
      route: "/professional-documents", 
      features: [
        "Business plan templates",
        "Financial models",
        "Operational checklists",
        "Marketing materials",
        "Legal documents"
      ],
      pricing: "$49-$599 per template",
      revenue: "$149 avg × 100 sales = $14,900"
    },
    {
      id: "marketplace",
      title: "Business Marketplace Hub",
      subtitle: "Buy/Sell Laundromat Businesses",
      description: "Comprehensive marketplace for existing laundromat acquisitions with valuation and financing support",
      icon: <Building2 className="h-8 w-8" />,
      color: "bg-yellow-500",
      route: "/business-marketplace",
      features: [
        "Business listings",
        "Valuation services",
        "Due diligence support",
        "Acquisition financing",
        "Transaction facilitation"
      ],
      pricing: "1-2% transaction fee",
      revenue: "$300K avg sale × 2% × 5 deals = $30,000"
    },
    {
      id: "crm",
      title: "CRM Hub",
      subtitle: "Customer Relationship Management",
      description: "Complete lead tracking, pipeline management, and client communication system built specifically for laundromat consultants",
      icon: <Users className="h-8 w-8" />,
      color: "bg-pink-500",
      route: "/crm",
      features: [
        "Lead scoring and qualification",
        "Pipeline management",
        "Communication tracking",
        "Revenue forecasting",
        "Client relationship management"
      ],
      pricing: "Integrated Platform",
      revenue: "Enhanced conversion rates"
    }
  ];

  const totalMonthlyRevenue = hubSystem.reduce((total, hub) => {
    const revenue = parseInt(hub.revenue.match(/= \$([0-9,]+)/)?.[1]?.replace(',', '') || '0');
    return total + revenue;
  }, 0);

  const selectedHub = hubSystem.find(hub => hub.id === activeHub);

  return (
    <>
      <SimpleSEOHead 
        title="Complete Business Platform | Laundry Guys"
        description="Comprehensive 9-hub ecosystem for laundromat success. Everything from location analysis to ongoing support in one integrated platform."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="bg-teal-500/10 text-teal-400 border-teal-500/20 text-base px-4 py-2 mb-4">
              <Target className="h-4 w-4 mr-2" />
              Complete Business Ecosystem
            </Badge>
            <h1 className="text-5xl font-bold text-white mb-4">
              The Laundromat Platform
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-6">
              Everything you need for laundromat success in one integrated platform. 
              From market research to profitable operations - we've got you covered.
            </p>
            <div className="flex items-center justify-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>9 Integrated Hubs</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-400" />
                <span>${(totalMonthlyRevenue / 1000).toFixed(0)}K+ Monthly Revenue Potential</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-green-400" />
                <span>50+ Years Expertise</span>
              </div>
            </div>
          </div>

          {/* 3x3 Hub Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {hubSystem.map((hub) => (
              <Card 
                key={hub.id}
                className={`relative overflow-hidden border-slate-700/50 bg-slate-800/40 backdrop-blur cursor-pointer transition-all hover:scale-[1.02] hover:shadow-xl ${
                  activeHub === hub.id ? 'ring-2 ring-teal-500' : ''
                }`}
                onClick={() => setActiveHub(hub.id)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`${hub.color} p-3 rounded-lg text-white mb-3`}>
                      {hub.icon}
                    </div>
                    <Badge variant="outline" className="text-green-400 border-green-400/20">
                      {hub.pricing}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-lg">{hub.title}</CardTitle>
                  <CardDescription className="text-teal-400 font-medium">
                    {hub.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm mb-4">
                    {hub.description}
                  </p>
                  <div className="space-y-1 mb-4">
                    {hub.features.slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle className="h-3 w-3 text-green-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-green-400 font-medium">
                      {hub.revenue.split(' = ')[1]}
                    </span>
                    <Link href={hub.route}>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        Open Hub
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Hub View */}
          {selectedHub && (
            <Card className="bg-slate-800/60 border-slate-700/50 backdrop-blur">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`${selectedHub.color} p-4 rounded-xl text-white`}>
                      {selectedHub.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-white">{selectedHub.title}</CardTitle>
                      <CardDescription className="text-teal-400 text-lg">
                        {selectedHub.subtitle}
                      </CardDescription>
                    </div>
                  </div>
                  <Link href={selectedHub.route}>
                    <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
                      Launch Hub
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-white mb-4">Complete Features</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedHub.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-slate-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-500/10 to-teal-500/10 p-6 rounded-xl border border-green-500/20">
                      <h4 className="font-bold text-white mb-2">Revenue Model</h4>
                      <p className="text-slate-300 mb-3">{selectedHub.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Pricing:</span>
                        <span className="font-bold text-green-400">{selectedHub.pricing}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-slate-400">Monthly Potential:</span>
                        <span className="font-bold text-green-400">{selectedHub.revenue.split(' = ')[1]}</span>
                      </div>
                    </div>
                    
                    <div className="bg-slate-700/30 p-6 rounded-xl">
                      <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Quick Actions
                      </h4>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                          <FileText className="h-4 w-4 mr-2" />
                          View Documentation
                        </Button>
                        <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Phone className="h-4 w-4 mr-2" />
                          Schedule Demo
                        </Button>
                        <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Users className="h-4 w-4 mr-2" />
                          Get Support
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Platform Stats */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-slate-800/40 border-slate-700/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">9</div>
                <div className="text-slate-400">Integrated Hubs</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/40 border-slate-700/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">
                  ${(totalMonthlyRevenue / 1000).toFixed(0)}K
                </div>
                <div className="text-slate-400">Monthly Revenue Potential</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/40 border-slate-700/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">75+</div>
                <div className="text-slate-400">Lender Partners</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/40 border-slate-700/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
                <div className="text-slate-400">Years Experience</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}