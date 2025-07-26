import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SimpleSEOHead from "@/components/SimpleSEOHead";
import { Link } from "wouter";
import { 
  Search, 
  BarChart3, 
  DollarSign, 
  Building, 
  Settings, 
  TrendingUp, 
  Users, 
  Star,
  CheckCircle,
  ArrowRight,
  Clock,
  Target,
  Lightbulb
} from "lucide-react";
import { useState } from "react";

const steps = [
  {
    id: 1,
    title: "Market Research & Location Analysis",
    description: "Comprehensive demographic analysis and site evaluation",
    icon: Search,
    color: "from-blue-500 to-blue-600",
    duration: "2-4 weeks",
    outcome: "Perfect location identified with 95% success probability",
    tools: [
      { name: "AI Location Intelligence", price: "$299", link: "/industry-research" },
      { name: "Demographic Analysis", price: "$199", link: "/industry-research" },
      { name: "Competition Assessment", price: "$149", link: "/industry-research" }
    ],
    tasks: [
      "Population density analysis (20K+ threshold)",
      "Income demographics and spending patterns",
      "Competition mapping within 3-mile radius",
      "Traffic flow and accessibility assessment",
      "Parking availability and zoning compliance"
    ]
  },
  {
    id: 2,
    title: "Financial Planning & Business Modeling",
    description: "Complete financial projections and business plan development",
    icon: BarChart3,
    color: "from-green-500 to-green-600",
    duration: "1-2 weeks",
    outcome: "Professional business plan ready for financing",
    tools: [
      { name: "Business Plan Templates", price: "$299", link: "/document-library" },
      { name: "Financial Projections", price: "$199", link: "/document-library" },
      { name: "ROI Calculator", price: "$99", link: "/document-library" }
    ],
    tasks: [
      "Revenue projections based on local demographics",
      "Operating expense planning and optimization",
      "Equipment financing calculations",
      "Break-even analysis and timeline",
      "Professional business plan compilation"
    ]
  },
  {
    id: 3,
    title: "Financing & Capital Acquisition",
    description: "Secure optimal financing through our lending network",
    icon: DollarSign,
    color: "from-purple-500 to-purple-600",
    duration: "3-6 weeks",
    outcome: "Financing secured at best available terms",
    tools: [
      { name: "SBA Loan Guidance", price: "$499", link: "/financing-hub" },
      { name: "Equipment Financing", price: "$299", link: "/financing-hub" },
      { name: "Lender Network Access", price: "3% commission", link: "/financing-hub" }
    ],
    tasks: [
      "Credit profile optimization",
      "SBA loan application preparation",
      "Equipment financing arrangements",
      "Working capital line of credit",
      "Final loan approval and terms negotiation"
    ]
  },
  {
    id: 4,
    title: "Equipment Selection & Procurement",
    description: "Choose optimal equipment configuration for your market",
    icon: Settings,
    color: "from-orange-500 to-orange-600",
    duration: "2-3 weeks",
    outcome: "Equipment package optimized for maximum ROI",
    tools: [
      { name: "Equipment Marketplace", price: "1.5% commission", link: "/equipment-marketplace" },
      { name: "Specification Consulting", price: "$399", link: "/consulting-marketplace" },
      { name: "Vendor Negotiations", price: "$299", link: "/consulting-marketplace" }
    ],
    tasks: [
      "Capacity planning based on demographics",
      "Energy efficiency optimization",
      "New vs used equipment analysis",
      "Warranty and service agreements",
      "Installation and delivery coordination"
    ]
  },
  {
    id: 5,
    title: "Site Acquisition & Development",
    description: "Secure and develop your laundromat location",
    icon: Building,
    color: "from-teal-500 to-teal-600",
    duration: "4-8 weeks",
    outcome: "Fully developed location ready for equipment",
    tools: [
      { name: "Real Estate Intelligence", price: "$399", link: "/real-estate-hub" },
      { name: "Lease Negotiation", price: "$499", link: "/consulting-marketplace" },
      { name: "Construction Management", price: "$799", link: "/consulting-marketplace" }
    ],
    tasks: [
      "Lease negotiation and terms optimization",
      "Permits and zoning approvals",
      "Utility connections and capacity",
      "Interior design and layout optimization",
      "Construction management and oversight"
    ]
  },
  {
    id: 6,
    title: "Setup & Installation",
    description: "Equipment installation and systems integration",
    icon: Target,
    color: "from-red-500 to-red-600",
    duration: "2-4 weeks",
    outcome: "Fully operational laundromat ready for customers",
    tools: [
      { name: "Installation Management", price: "$399", link: "/consulting-marketplace" },
      { name: "Systems Integration", price: "$299", link: "/digital-assistant" },
      { name: "Quality Assurance", price: "$199", link: "/digital-assistant" }
    ],
    tasks: [
      "Equipment installation supervision",
      "Payment systems integration",
      "Security systems installation",
      "Signage and branding implementation",
      "Pre-opening testing and optimization"
    ]
  },
  {
    id: 7,
    title: "Operations Launch & Marketing",
    description: "Grand opening and customer acquisition strategies",
    icon: TrendingUp,
    color: "from-pink-500 to-pink-600",
    duration: "2-4 weeks",
    outcome: "Successful launch with strong customer base",
    tools: [
      { name: "Marketing Templates", price: "$199", link: "/document-library" },
      { name: "Grand Opening Kit", price: "$299", link: "/document-library" },
      { name: "Digital Marketing", price: "$399", link: "/consulting-marketplace" }
    ],
    tasks: [
      "Grand opening event planning",
      "Local marketing and promotion",
      "Customer loyalty programs",
      "Operational procedures training",
      "Performance monitoring setup"
    ]
  },
  {
    id: 8,
    title: "Growth & Optimization",
    description: "Maximize profitability and explore expansion opportunities",
    icon: Star,
    color: "from-yellow-500 to-yellow-600",
    duration: "Ongoing",
    outcome: "Optimized operations with expansion opportunities",
    tools: [
      { name: "Performance Analytics", price: "$99/month", link: "/digital-assistant" },
      { name: "Expansion Planning", price: "$499", link: "/consulting-marketplace" },
      { name: "Exit Strategy", price: "$799", link: "/consulting-marketplace" }
    ],
    tasks: [
      "Performance analysis and optimization",
      "Revenue enhancement strategies",
      "Cost reduction initiatives",
      "Expansion opportunity evaluation",
      "Exit strategy development"
    ]
  }
];

export default function SuccessJourney() {
  const [currentStep, setCurrentStep] = useState(1);
  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleSEOHead 
        title="8-Step Success Journey - Everything Laundry Business"
        description="Complete step-by-step journey from market research to profitable laundromat operations. Comprehensive business ecosystem with AI guidance and expert support."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6">Your Complete Success Journey</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            From market research to profitable operations - every step designed for your success in the $19.77B commercial laundry industry.
          </p>
          
          {/* Progress Indicator */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Step {currentStep} of {steps.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {steps.map((step) => (
            <Button
              key={step.id}
              variant={currentStep === step.id ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentStep(step.id)}
              className="flex items-center gap-2"
            >
              <step.icon className="h-4 w-4" />
              Step {step.id}
            </Button>
          ))}
        </div>

        {/* Current Step Details */}
        {steps.map((step) => (
          currentStep === step.id && (
            <div key={step.id} className="max-w-6xl mx-auto">
              {/* Step Header */}
              <Card className="mb-8">
                <CardHeader className={`bg-gradient-to-r ${step.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <step.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Step {step.id}: {step.title}</CardTitle>
                      <CardDescription className="text-white/90 text-lg">
                        {step.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/10 rounded-lg p-4 text-center">
                      <Clock className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-semibold">Timeline</div>
                      <div className="text-sm">{step.duration}</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 text-center">
                      <Target className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-semibold">Success Outcome</div>
                      <div className="text-sm">{step.outcome}</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 text-center">
                      <Lightbulb className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-semibold">Key Focus</div>
                      <div className="text-sm">{step.tasks.length} Critical Tasks</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Tasks & Checklist */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Critical Tasks
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {step.tasks.map((task, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="bg-blue-100 text-blue-600 rounded-full p-1 mt-0.5">
                            <CheckCircle className="h-4 w-4" />
                          </div>
                          <span className="text-sm">{task}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Tools & Resources */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      Available Tools & Services
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {step.tools.map((tool, index) => (
                        <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold">{tool.name}</h4>
                            <span className="text-lg font-bold text-green-600">{tool.price}</span>
                          </div>
                          <Link href={tool.link}>
                            <Button className="w-full" size="sm">
                              Access Tool
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous Step
                </Button>
                <Button 
                  onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                  disabled={currentStep === steps.length}
                >
                  Next Step
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )
        ))}

        {/* Quick Access to Other Platform Features */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Need Additional Support?</CardTitle>
              <CardDescription className="text-center">
                Access our complete ecosystem of AI-powered tools and expert guidance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/digital-assistant">
                  <Button variant="outline" className="w-full h-16">
                    <div className="text-center">
                      <div className="font-semibold">AI Diagnostics</div>
                      <div className="text-sm text-gray-500">24/7 instant support</div>
                    </div>
                  </Button>
                </Link>
                <Link href="/community-forum">
                  <Button variant="outline" className="w-full h-16">
                    <div className="text-center">
                      <div className="font-semibold">Community Forum</div>
                      <div className="text-sm text-gray-500">Connect with experts</div>
                    </div>
                  </Button>
                </Link>
                <Link href="/consulting-marketplace">
                  <Button variant="outline" className="w-full h-16">
                    <div className="text-center">
                      <div className="font-semibold">Expert Consultation</div>
                      <div className="text-sm text-gray-500">Personal guidance</div>
                    </div>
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