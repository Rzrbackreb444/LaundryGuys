import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Calculator, 
  DollarSign, 
  MapPin, 
  FileText, 
  Building2,
  Users,
  Target,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Star,
  Zap,
  Brain,
  Settings,
  BookOpen,
  Phone,
  TrendingUp,
  ShoppingCart,
  Wrench,
  BarChart3
} from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  status: 'not-started' | 'in-progress' | 'completed';
  href: string;
  price?: string;
  timeframe: string;
  dependencies?: string[];
}

const preAcquisitionSteps: JourneyStep[] = [
  {
    id: "market-research",
    title: "Market Research & Location Analysis",
    description: "Identify profitable markets using demographic analysis, competition mapping, and location scoring",
    icon: Search,
    status: 'not-started',
    href: "/location-analysis",
    price: "$299",
    timeframe: "2-3 days"
  },
  {
    id: "financial-planning", 
    title: "Financial Planning & ROI Calculator",
    description: "Calculate startup costs, financing options, and 5-year ROI projections with real market data",
    icon: Calculator,
    status: 'not-started',
    href: "/equipment-calculator",
    price: "$199",
    timeframe: "1-2 days"
  },
  {
    id: "financing-consultation",
    title: "Commercial Financing Consultation", 
    description: "Direct access to Nicholas Kremers for SBA loans, equipment financing, and investment capital",
    icon: DollarSign,
    status: 'not-started',
    href: "/consulting",
    price: "$499",
    timeframe: "1 week"
  },
  {
    id: "site-selection",
    title: "Site Selection & Due Diligence",
    description: "Professional site evaluation, lease negotiation support, and zoning compliance review",
    icon: MapPin,
    status: 'not-started',
    href: "/laundry-locator",
    price: "$799",
    timeframe: "2-3 weeks"
  }
];

const postAcquisitionSteps: JourneyStep[] = [
  {
    id: "equipment-optimization",
    title: "Equipment Selection & Procurement",
    description: "Get best pricing on washers, dryers, and auxiliary equipment with preferred vendor partnerships",
    icon: ShoppingCart,
    status: 'not-started',
    href: "/equipment-marketplace",
    price: "1.5% commission",
    timeframe: "2-4 weeks"
  },
  {
    id: "operations-setup",
    title: "Operations Setup & Management",
    description: "Complete operational framework including staffing, scheduling, and maintenance protocols",
    icon: Settings,
    status: 'not-started',
    href: "/business-templates",
    price: "$599",
    timeframe: "1-2 weeks"
  },
  {
    id: "digital-service-tech",
    title: "Digital Service Tech Implementation",
    description: "AI-powered diagnostic system to reduce service calls and optimize equipment performance",
    icon: Wrench,
    status: 'not-started',
    href: "/equipment-diagnostics-pro",
    price: "$299/month",
    timeframe: "Ongoing"
  },
  {
    id: "marketing-launch",
    title: "Marketing & Customer Acquisition",
    description: "Local marketing strategies, grand opening campaigns, and customer retention programs",
    icon: Target,
    status: 'not-started',
    href: "/marketing-templates",
    price: "$399",
    timeframe: "2-3 weeks"
  }
];

const regularOwnerSteps: JourneyStep[] = [
  {
    id: "performance-analysis",
    title: "Performance Analysis & Optimization",
    description: "Monthly revenue analysis, operational efficiency review, and growth opportunity identification",
    icon: BarChart3,
    status: 'not-started',
    href: "/analytics-dashboard",
    price: "$199/month",
    timeframe: "Monthly"
  },
  {
    id: "equipment-maintenance",
    title: "Predictive Maintenance System",
    description: "AI-powered equipment monitoring to prevent breakdowns and extend machine lifespans",
    icon: Zap,
    status: 'not-started',
    href: "/equipment-diagnostics-pro",
    price: "$299/month",
    timeframe: "Ongoing"
  },
  {
    id: "expansion-planning",
    title: "Expansion & Investment Strategy",
    description: "Multi-location expansion planning, acquisition opportunities, and portfolio optimization",
    icon: TrendingUp,
    status: 'not-started',
    href: "/expansion-planning",
    price: "$999",
    timeframe: "4-6 weeks"
  },
  {
    id: "exit-strategy",
    title: "Exit Strategy & Valuation",
    description: "Business valuation, sale preparation, and buyer matchmaking for optimal exit timing",
    icon: Star,
    status: 'not-started',
    href: "/business-valuation",
    price: "$1,299",
    timeframe: "6-8 weeks"
  }
];

export default function OwnerJourney() {
  const [activeTab, setActiveTab] = useState("pre-acquisition");

  const getStepsForTab = (tab: string): JourneyStep[] => {
    switch (tab) {
      case "pre-acquisition": return preAcquisitionSteps;
      case "post-acquisition": return postAcquisitionSteps;
      case "regular-owner": return regularOwnerSteps;
      default: return [];
    }
  };

  const getTabInfo = (tab: string) => {
    switch (tab) {
      case "pre-acquisition":
        return {
          title: "Pre-Acquisition Journey",
          description: "Complete roadmap from market research to successful laundromat acquisition",
          totalValue: "$8.5M - $12M",
          timeframe: "6-12 months"
        };
      case "post-acquisition":
        return {
          title: "Post-Acquisition Setup", 
          description: "Operational excellence from day one with proven systems and processes",
          totalValue: "$15M - $25M",
          timeframe: "3-6 months"
        };
      case "regular-owner":
        return {
          title: "Ongoing Operations",
          description: "Maximize profitability and prepare for growth or exit opportunities", 
          totalValue: "$25M - $50M+",
          timeframe: "Ongoing"
        };
      default:
        return { title: "", description: "", totalValue: "", timeframe: "" };
    }
  };

  const currentSteps = getStepsForTab(activeTab);
  const tabInfo = getTabInfo(activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SEOHead 
        pageTitle="Complete Owner Journey - Pre, Post & Regular Operations | Laundry Guys"
        description="Comprehensive structured guidance for every stage of laundromat ownership - from acquisition research to profitable operations and strategic exit planning."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Complete Owner Journey
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Structured guidance for every stage of laundromat ownership - from acquisition to profitable operations
          </p>
        </div>

        {/* Journey Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="pre-acquisition" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Pre-Acquisition
            </TabsTrigger>
            <TabsTrigger value="post-acquisition" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Post-Acquisition
            </TabsTrigger>
            <TabsTrigger value="regular-owner" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Regular Operations
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value={activeTab}>
            {/* Journey Overview */}
            <Card className="mb-8 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">{tabInfo.title}</CardTitle>
                <CardDescription className="text-teal-100">
                  {tabInfo.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{currentSteps.length}</div>
                    <div className="text-sm text-teal-100">Key Steps</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{tabInfo.totalValue}</div>
                    <div className="text-sm text-teal-100">Business Value</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{tabInfo.timeframe}</div>
                    <div className="text-sm text-teal-100">Timeline</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Journey Steps */}
            <div className="space-y-6">
              {currentSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Card key={step.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        {/* Step Number & Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                            <Icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                          </div>
                          <div className="text-center mt-2">
                            <Badge variant="outline" className="text-xs">
                              Step {index + 1}
                            </Badge>
                          </div>
                        </div>

                        {/* Step Content */}
                        <div className="flex-grow">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                {step.title}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300">
                                {step.description}
                              </p>
                            </div>
                            <div className="text-right ml-6">
                              <div className="text-lg font-bold text-teal-600 dark:text-teal-400">
                                {step.price}
                              </div>
                              <div className="text-sm text-gray-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {step.timeframe}
                              </div>
                            </div>
                          </div>

                          {/* Progress & Actions */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Badge 
                                variant={step.status === 'completed' ? 'default' : 'secondary'}
                                className="capitalize"
                              >
                                {step.status.replace('-', ' ')}
                              </Badge>
                              {step.status === 'in-progress' && (
                                <Progress value={65} className="w-32" />
                              )}
                            </div>
                            
                            <Link href={step.href}>
                              <Button className="bg-teal-600 hover:bg-teal-700">
                                Get Started
                                <ArrowRight className="h-4 w-4 ml-2" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Next Steps */}
            <Card className="mt-12 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-slate-800 dark:to-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-teal-700 dark:text-teal-300">
                  Ready to Begin Your Journey?
                </CardTitle>
                <CardDescription>
                  Get personalized guidance from our team of laundromat experts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <Link href="/consulting" className="flex-1">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700">
                      <Phone className="h-4 w-4 mr-2" />
                      Schedule Consultation
                    </Button>
                  </Link>
                  <Link href="/equipment-calculator" className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate ROI
                    </Button>
                  </Link>
                  <Link href="/location-analysis" className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Search className="h-4 w-4 mr-2" />
                      Analyze Location
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}