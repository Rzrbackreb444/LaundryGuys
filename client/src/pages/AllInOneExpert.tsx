import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Award,
  Wrench,
  Phone,
  Calendar,
  ArrowRight
} from "lucide-react";
import nickPhotoPath from "@assets/Nick_1753417952693.jpg";
import SEOHead from "@/components/SEOHead";

export default function AllInOneExpert() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessStage: "",
    budget: "",
    location: "",
    timeline: "",
    specificNeeds: ""
  });

  const seoData = {
    title: "All-in-One Laundromat Business Expert - Complete Package",
    description: "Get everything you need from one expert: location analysis, equipment selection, financing, digital service tech, and business setup. Complete laundromat business package.",
    canonical: "/all-in-one-expert",
    seo: {
      keywords: "laundromat expert, business consulting, equipment selection, location analysis, financing",
      openGraph: {
        title: "All-in-One Laundromat Business Expert",
        description: "Complete business package with expert coordination",
        image: "/api/placeholder/1200/630"
      }
    }
  };

  const packageIncludes = [
    {
      category: "Location & Market Analysis",
      icon: <MapPin className="h-6 w-6" />,
      items: [
        "Comprehensive demographic analysis using Elite PEP Intelligence System",
        "Competition assessment and market saturation analysis", 
        "Traffic pattern studies and accessibility evaluation",
        "Utility cost analysis and infrastructure assessment",
        "Neighborhood growth potential and economic trends",
        "Site selection recommendations with scoring system"
      ]
    },
    {
      category: "Equipment & Setup",
      icon: <Building2 className="h-6 w-6" />,
      items: [
        "Complete equipment specification and selection",
        "Space planning and layout optimization",
        "Utility requirements and installation coordination",
        "Vendor negotiations and procurement assistance",
        "Installation project management and oversight",
        "Equipment warranty and service contract setup"
      ]
    },
    {
      category: "Financing & Capital",
      icon: <DollarSign className="h-6 w-6" />,
      items: [
        "Complete financing package preparation",
        "SBA loan application assistance and documentation",
        "Equipment financing options and comparisons",
        "Cash flow projections and financial modeling",
        "Investor presentation materials (if needed)",
        "Banking relationship establishment"
      ]
    },
    {
      category: "Digital Service Tech",
      icon: <Wrench className="h-6 w-6" />,
      items: [
        "AI-powered equipment diagnostics and troubleshooting",
        "Preventive maintenance scheduling and alerts",
        "Remote monitoring system setup and configuration",
        "Digital payment system integration",
        "Energy efficiency optimization recommendations",
        "Performance analytics and reporting dashboard"
      ]
    },
    {
      category: "Business Operations",
      icon: <Target className="h-6 w-6" />,
      items: [
        "Complete business plan development",
        "Marketing strategy and customer acquisition plan",
        "Operational procedures and staff training materials",
        "Financial management and accounting system setup",
        "Insurance requirements and coverage optimization",
        "Legal compliance and regulatory guidance"
      ]
    },
    {
      category: "Ongoing Support",
      icon: <Shield className="h-6 w-6" />,
      items: [
        "12 months of unlimited consultation access",
        "Monthly performance reviews and optimization",
        "Priority support for technical issues",
        "Market trend updates and strategic recommendations",
        "Network access to other successful laundromat owners",
        "Annual business health assessment and planning"
      ]
    }
  ];

  const specialtyServices = [
    {
      name: "Location Intelligence Pro",
      price: 12500,
      icon: <MapPin className="h-8 w-8" />,
      description: "Deep-dive location analysis with guaranteed site selection and market validation",
      includes: [
        "Comprehensive demographic analysis (20+ data points)",
        "Competition saturation study with heat mapping",
        "Traffic pattern analysis and accessibility scoring",
        "Utility cost analysis and infrastructure assessment",
        "Economic trend forecasting and growth projections",
        "Site selection with ranking algorithm (top 3 recommendations)",
        "Market validation and feasibility confirmation",
        "6-month market monitoring and updates"
      ],
      timeline: "2-3 weeks",
      guarantee: "Site selection accuracy guarantee"
    },
    {
      name: "Equipment & Setup Pro",
      price: 18500,
      icon: <Building2 className="h-8 w-8" />,
      description: "Complete equipment procurement, installation management, and optimization",
      includes: [
        "Equipment specification and vendor selection",
        "Space planning with 3D layout optimization",
        "Procurement negotiation and contract management",
        "Installation project management and oversight",
        "Utility coordination and infrastructure setup",
        "Equipment training and operational procedures",
        "Warranty management and service contracts",
        "12-month equipment optimization support"
      ],
      timeline: "4-6 weeks",
      guarantee: "Installation timeline and budget guarantee"
    },
    {
      name: "Financing & Capital Pro",
      price: 9500,
      icon: <DollarSign className="h-8 w-8" />,
      description: "Complete financing package with SBA expertise and capital acquisition",
      includes: [
        "Comprehensive financial modeling and projections",
        "SBA loan application with complete documentation",
        "Equipment financing options and comparisons",
        "Investor presentation materials (if needed)",
        "Banking relationship establishment",
        "Cash flow optimization strategies",
        "Financial management system setup",
        "12-month financial performance monitoring"
      ],
      timeline: "3-4 weeks",
      guarantee: "Financing approval assistance guarantee"
    },
    {
      name: "Digital Service Tech Pro",
      price: 7500,
      icon: <Wrench className="h-8 w-8" />,
      description: "Advanced digital monitoring, diagnostics, and optimization technology",
      includes: [
        "IoT monitoring system installation and setup",
        "AI-powered diagnostics and troubleshooting",
        "Predictive maintenance scheduling and alerts",
        "Energy efficiency optimization and reporting",
        "Performance analytics dashboard and insights",
        "Remote monitoring and support capabilities",
        "Digital payment system integration",
        "24/7 technical support and system updates"
      ],
      timeline: "1-2 weeks",
      guarantee: "System performance and uptime guarantee"
    }
  ];

  const pricingTiers = [
    {
      name: "Essential Package",
      price: 15000,
      popular: false,
      includes: [
        "Location Intelligence Pro analysis",
        "Equipment consultation and sourcing guidance",
        "Basic financing assistance and documentation",
        "Digital service tech setup consultation",
        "6-month expert support access",
        "Success methodology implementation",
        "Business plan framework and guidance"
      ],
      timeline: "4-6 weeks",
      savings: "Perfect for focused business launch",
      description: "Core services for new laundromat owners"
    },
    {
      name: "Complete Business Solution",
      price: 35000,
      popular: true,
      includes: [
        "Everything in Essential Package",
        "Advanced market analysis with competition study",
        "Complete equipment procurement management",
        "SBA loan application with full documentation",
        "Advanced digital monitoring and analytics setup",
        "12 months unlimited expert consultation",
        "Marketing strategy and customer acquisition plan",
        "Success guarantee with timeline commitment"
      ],
      timeline: "6-8 weeks",
      savings: "Save $13,000 vs individual services",
      specialtyPrice: 48000,
      description: "Most comprehensive business solution"
    },
    {
      name: "Enterprise System",
      price: 55000,
      popular: false,
      includes: [
        "Everything in Complete Solution",
        "Multi-location expansion planning and strategy",
        "Investor presentation materials and modeling",
        "24/7 priority support and emergency assistance",
        "Quarterly business optimization reviews",
        "Annual strategic planning and market updates",
        "Network access to industry experts and owners",
        "White-label platform licensing options"
      ],
      timeline: "8-12 weeks",
      savings: "Save $25,000+ vs traditional consulting",
      description: "Enterprise-grade business system"
    }
  ];

  const expertProfile = {
    name: "Nicholas Kremers",
    title: "All-in-One Laundromat Business Expert",
    experience: "25+ Years Industry Experience",
    credentials: "Commercial Financing Specialist",
    specialties: [
      "Location Analysis & Site Selection",
      "Equipment Procurement & Installation", 
      "SBA Financing & Capital Acquisition",
      "Digital Service Tech Integration",
      "Business Operations & Strategy",
      "Performance Optimization"
    ],
    successRate: "96.7%",
    avgROI: "312%",
    clientSatisfaction: "4.9/5",
    completedProjects: "450+"
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - integrate with consultation booking system
    console.log("All-in-One Expert consultation request:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <SEOHead {...seoData} />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-teal-600 text-white mb-6 px-4 py-2 text-lg">
              <Crown className="h-5 w-5 mr-2" />
              All-in-One Expert Package
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Premium Business Solutions
              <span className="text-teal-600 block">Simplified. Expert. Guaranteed.</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8">
              Three simple packages. One expert handles everything. Complete accountability 
              from site selection to profitable operations. No confusion, no coordination chaos, 
              just results.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-lg font-semibold">
              <div className="flex items-center text-teal-600">
                <CheckCircle className="h-6 w-6 mr-2" />
                One Expert, All Services
              </div>
              <div className="flex items-center text-teal-600">
                <CheckCircle className="h-6 w-6 mr-2" />
                Guaranteed Coordination
              </div>
              <div className="flex items-center text-teal-600">
                <CheckCircle className="h-6 w-6 mr-2" />
                Complete Accountability
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Profile */}
      <section className="py-16 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Meet Your All-in-One Expert
              </h2>
              <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <img 
                    src={nickPhotoPath} 
                    alt="Nicholas Kremers" 
                    className="w-20 h-20 rounded-full object-cover mr-6"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {expertProfile.name}
                    </h3>
                    <p className="text-lg text-teal-600 font-semibold">{expertProfile.title}</p>
                    <p className="text-gray-600 dark:text-gray-300">{expertProfile.experience}</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-700/50 rounded-lg">
                    <div className="text-3xl font-bold text-teal-600">{expertProfile.successRate}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Success Rate</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-700/50 rounded-lg">
                    <div className="text-3xl font-bold text-teal-600">{expertProfile.avgROI}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Average ROI</div>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Core Specialties:</h4>
                <div className="grid md:grid-cols-2 gap-2">
                  {expertProfile.specialties.map((specialty, index) => (
                    <div key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                      <CheckCircle className="h-4 w-4 mr-2 text-teal-600" />
                      {specialty}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <Card className="border-teal-200 dark:border-teal-800">
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Package Comparison</CardTitle>
                  <CardDescription className="text-center">
                    See how our all-in-one approach saves time and money
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-red-800 dark:text-red-300">Traditional Approach</h4>
                        <ul className="text-sm text-red-700 dark:text-red-400 mt-2 space-y-1">
                          <li>• 5+ different consultants</li>
                          <li>• No coordination guarantee</li>
                          <li>• 12-18 month timeline</li>
                          <li>• $60,000-80,000 total cost</li>
                          <li>• Multiple points of failure</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800 dark:text-green-300">Our All-in-One Package</h4>
                        <ul className="text-sm text-green-700 dark:text-green-400 mt-2 space-y-1">
                          <li>• 1 expert handles everything</li>
                          <li>• Complete coordination</li>
                          <li>• 6-8 week timeline</li>
                          <li>• $25,000 total investment</li>
                          <li>• Single point of accountability</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="text-center p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                      <div className="text-3xl font-bold text-teal-600">Save $35,000+</div>
                      <div className="text-sm text-teal-700 dark:text-teal-300">Plus 6+ months of time</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Complete Package Includes
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Every service you need from one expert who coordinates everything and takes 
              full accountability for your success.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {packageIncludes.map((category, index) => (
              <Card key={index} className="border-teal-200 dark:border-teal-800">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl">
                    <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg mr-4">
                      {category.icon}
                    </div>
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <CheckCircle className="h-4 w-4 mr-3 text-teal-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Specialty Services Available
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Deep-dive expertise in specific areas. Perfect for focused needs or 
              combine multiple specialties for comprehensive coverage.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {specialtyServices.map((service, index) => (
              <Card key={index} className="border-teal-200 dark:border-teal-800">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg mr-4">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{service.name}</CardTitle>
                      <div className="text-2xl font-bold text-teal-600">${service.price.toLocaleString()}</div>
                    </div>
                  </div>
                  <CardDescription className="text-lg">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Includes:</h4>
                    <ul className="space-y-2">
                      {service.includes.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <CheckCircle className="h-4 w-4 mr-3 text-teal-600 mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div className="text-center p-2 bg-white dark:bg-slate-700 rounded">
                      <div className="font-semibold">Timeline</div>
                      <div className="text-teal-600">{service.timeline}</div>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-slate-700 rounded">
                      <div className="font-semibold">Guarantee</div>
                      <div className="text-green-600 text-xs">{service.guarantee}</div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Get {service.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Package Options */}
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Package Options
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Choose individual specialties or get everything with our all-in-one expert package
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`relative ${tier.popular ? 'border-teal-500 shadow-2xl' : 'border-gray-200 dark:border-gray-700'}`}>
                {tier.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-teal-600 text-white px-4 py-1">
                    Best Value
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <div className="text-4xl font-bold text-teal-600 my-4">
                    {typeof tier.price === 'string' ? tier.price : `$${tier.price.toLocaleString()}`}
                  </div>
                  {tier.specialtyPrice && (
                    <div className="text-lg text-gray-500 line-through mb-2">
                      Individual: ${tier.specialtyPrice.toLocaleString()}
                    </div>
                  )}
                  <CardDescription className="text-lg">{tier.timeline}</CardDescription>
                  {tier.savings && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 mt-2">
                      {tier.savings}
                    </Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {tier.includes.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <CheckCircle className="h-4 w-4 mr-3 text-teal-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${tier.popular ? 'bg-teal-600 hover:bg-teal-700' : ''}`}
                    variant={tier.popular ? "default" : "outline"}
                  >
                    {tier.popular ? "Get Complete Package" : "Customize Your Mix"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Request Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="border-teal-200 dark:border-teal-800">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Book Your Strategy Session</CardTitle>
              <CardDescription className="text-lg">
                Schedule a 30-minute consultation to discuss your project and determine 
                the best package for your needs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="John Smith"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Budget</label>
                    <Input
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      placeholder="$100,000 - $200,000"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Target Location</label>
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="City, State"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Timeline</label>
                    <Input
                      value={formData.timeline}
                      onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                      placeholder="6 months"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Specific Needs & Questions</label>
                  <Textarea
                    value={formData.specificNeeds}
                    onChange={(e) => setFormData({...formData, specificNeeds: e.target.value})}
                    placeholder="Tell us about your project goals, specific challenges, or questions you have..."
                    rows={4}
                  />
                </div>

                <div className="text-center">
                  <Button type="submit" size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8">
                    <Calendar className="h-5 w-5 mr-2" />
                    Schedule Strategy Session
                  </Button>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                    Free 30-minute consultation • No obligation • Expert guidance
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Success Guarantee */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Success Guarantee</h2>
          <p className="text-xl mb-8">
            We're so confident in our all-in-one approach that we guarantee coordination 
            and timeline delivery. If we don't meet our commitments, you get a full refund.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <Shield className="h-16 w-16 mb-4" />
              <h3 className="text-xl font-bold mb-2">100% Coordination</h3>
              <p>All services perfectly integrated and synchronized</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-16 w-16 mb-4" />
              <h3 className="text-xl font-bold mb-2">Timeline Guarantee</h3>
              <p>Project completed within promised timeframe</p>
            </div>
            <div className="flex flex-col items-center">
              <Star className="h-16 w-16 mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality Assurance</h3>
              <p>Professional standards maintained throughout</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}