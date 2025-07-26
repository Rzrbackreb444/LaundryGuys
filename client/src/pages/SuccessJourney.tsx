import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  Circle, 
  ArrowRight, 
  Star, 
  BarChart3, 
  MessageSquare, 
  ShoppingCart, 
  DollarSign, 
  Building2,
  Users,
  Target,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function SuccessJourney() {
  const journeySteps = [
    {
      id: 1,
      title: "Market Research & Analysis",
      description: "Comprehensive demographic analysis and market opportunity assessment",
      tools: ["Industry Research Intelligence", "Location Analysis", "Competition Mapping"],
      pricing: "$299 - $1,299",
      duration: "1-2 weeks",
      icon: BarChart3,
      color: "blue",
      completed: false,
      link: "/industry-research"
    },
    {
      id: 2,
      title: "AI Equipment Diagnostics Setup",
      description: "24/7 AI-powered equipment troubleshooting and optimization system",
      tools: ["Digital Service Assistant", "Equipment Diagnostics Pro", "Preventive Maintenance"],
      pricing: "$29 - $399/month",
      duration: "Ongoing",
      icon: MessageSquare,
      color: "teal",
      completed: false,
      link: "/digital-assistant"
    },
    {
      id: 3,
      title: "Equipment Sourcing & Marketplace",
      description: "Buy, sell, and source commercial laundry equipment with trusted escrow",
      tools: ["Equipment Marketplace", "Parts Department", "Vendor Network"],
      pricing: "FREE listings + 1.5% success fee",
      duration: "2-4 weeks",
      icon: ShoppingCart,
      color: "purple",
      completed: false,
      link: "/equipment-marketplace"
    },
    {
      id: 4,
      title: "Financing & Capital Solutions",
      description: "SBA loans, equipment financing, and working capital through our network",
      tools: ["Financing Hub", "SBA Pre-qualification", "Multi-tier Lending Network"],
      pricing: "3% commission on funded deals",
      duration: "2-8 weeks",
      icon: DollarSign,
      color: "green",
      completed: false,
      link: "/financing-hub"
    },
    {
      id: 5,
      title: "Real Estate & Location Intelligence",
      description: "Site selection, lease negotiation, and location optimization",
      tools: ["Real Estate Hub", "Site Development", "Lease Analysis"],
      pricing: "$399 - $799",
      duration: "3-6 weeks",
      icon: Building2,
      color: "orange",
      completed: false,
      link: "/real-estate-hub"
    },
    {
      id: 6,
      title: "Expert Network & Consultation",
      description: "Access to industry specialists and professional consultants",
      tools: ["Expert Network", "Nicholas Kremers Consulting", "Industry Specialists"],
      pricing: "$249 - $599/hour",
      duration: "As needed",
      icon: Users,
      color: "pink",
      completed: false,
      link: "/consulting-marketplace"
    },
    {
      id: 7,
      title: "Operations & Optimization",
      description: "Ongoing business optimization and performance monitoring",
      tools: ["Performance Analytics", "Revenue Optimization", "Customer Insights"],
      pricing: "$99 - $499/month",
      duration: "Ongoing",
      icon: Target,
      color: "indigo",
      completed: false,
      link: "/dashboard"
    },
    {
      id: 8,
      title: "Growth & Exit Strategy",
      description: "Business scaling, portfolio expansion, and eventual exit planning",
      tools: ["Growth Planning", "Portfolio Management", "Exit Valuation"],
      pricing: "1-2% of transaction value",
      duration: "2-5 years",
      icon: TrendingUp,
      color: "emerald",
      completed: false,
      link: "/dashboard"
    }
  ];

  const completedSteps = journeySteps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / journeySteps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleSEOHead 
        title="Complete Success Journey - 8-Step Laundromat Business Path | Laundry Guys"
        description="Follow our proven 8-step journey from market research to profitable operations. Complete business guidance for laundromat success."
      />
      
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-slate-900">
              Complete Success Journey
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Our proven 8-step methodology takes you from initial market research to profitable operations. 
              Each step builds on the previous one, creating a comprehensive foundation for long-term success.
            </p>
            
            {/* Progress Overview */}
            <div className="bg-slate-100 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Journey Progress</h3>
                <Badge variant="secondary">{completedSteps} of {journeySteps.length} completed</Badge>
              </div>
              <Progress value={progressPercentage} className="h-3 mb-2" />
              <p className="text-sm text-slate-600">{Math.round(progressPercentage)}% Complete</p>
            </div>
          </div>
        </div>
      </div>

      {/* Journey Steps */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {journeySteps.map((step, index) => (
              <Card key={step.id} className="relative overflow-hidden">
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${step.color}-500`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-${step.color}-100`}>
                        <step.icon className={`h-6 w-6 text-${step.color}-600`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {step.completed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-400" />
                          )}
                          <Badge variant="outline">Step {step.id}</Badge>
                        </div>
                        <CardTitle className="text-xl">{step.title}</CardTitle>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-900">{step.pricing}</div>
                      <div className="text-sm text-slate-500">{step.duration}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6">{step.description}</p>
                  
                  {/* Tools & Services */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Included Tools & Services:</h4>
                    <div className="flex flex-wrap gap-2">
                      {step.tools.map((tool) => (
                        <Badge key={tool} variant="secondary" className="text-xs">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Button */}
                  <div className="flex items-center justify-between">
                    <Link href={step.link}>
                      <Button className={`bg-${step.color}-600 hover:bg-${step.color}-700`}>
                        {step.completed ? "View Progress" : "Start Step"}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                    
                    {index < journeySteps.length - 1 && (
                      <div className="flex items-center text-slate-400">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Journey Summary */}
          <Card className="mt-12 bg-gradient-to-r from-teal-50 to-blue-50 border-teal-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-teal-600" />
                Journey Investment Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">$2,000 - $5,000</div>
                  <div className="text-sm text-slate-600">Initial Investment</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">6-12 months</div>
                  <div className="text-sm text-slate-600">Time to Profitability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">$100K - $500K</div>
                  <div className="text-sm text-slate-600">Annual Revenue Potential</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}