import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  DollarSign, 
  Shield, 
  CheckCircle, 
  ArrowRight,
  Building2,
  Users,
  Zap,
  Award,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function ProfessionalServices() {
  const serviceCategories = [
    {
      title: "Equipment & Infrastructure",
      icon: <Star className="h-8 w-8 text-blue-500" />,
      description: "Professional-grade equipment solutions that determine long-term profitability",
      services: [
        {
          name: "Premium Equipment Solutions",
          description: "USA-made commercial equipment with comprehensive financing and support",
          link: "/equipment-solutions",
          cta: "Learn About Equipment",
          color: "blue"
        }
      ]
    },
    {
      title: "Revenue Enhancement",
      icon: <DollarSign className="h-8 w-8 text-green-500" />,
      description: "Strategic services that create additional revenue streams and boost profitability",
      services: [
        {
          name: "ATM Revenue Solutions",
          description: "Professional ATM placement that adds $850-1,400/month in passive income",
          link: "/atm-solutions", 
          cta: "Explore ATM Benefits",
          color: "green"
        }
      ]
    },
    {
      title: "Business Intelligence",
      icon: <Building2 className="h-8 w-8 text-purple-500" />,
      description: "Data-driven insights and analysis for optimal business decisions",
      services: [
        {
          name: "Location Intelligence Platform",
          description: "AI-powered demographic analysis and site selection with 47-point assessment",
          link: "/location-analysis",
          cta: "Analyze Locations",
          color: "purple"
        },
        {
          name: "Market Research & Analytics",
          description: "Comprehensive market analysis and competitive intelligence",
          link: "/market-research",
          cta: "Get Market Data",
          color: "purple"
        }
      ]
    },
    {
      title: "Financial Services",
      icon: <Shield className="h-8 w-8 text-amber-500" />,
      description: "Comprehensive financing and business structuring solutions",
      services: [
        {
          name: "Multi-Tier Financing Hub", 
          description: "Equipment financing, business loans, and SBA assistance through verified partners",
          link: "/financing-hub",
          cta: "Explore Financing",
          color: "amber"
        },
        {
          name: "Business Plan Development",
          description: "Professional business plans and financial modeling for funding success",
          link: "/consulting-marketplace",
          cta: "Get Business Plan",
          color: "amber"
        }
      ]
    }
  ];

  const whyProfessional = [
    {
      title: "Industry Expertise",
      description: "25+ years of laundromat industry experience with proven methodologies",
      icon: <Award className="h-6 w-6 text-blue-400" />
    },
    {
      title: "Integrated Solutions",
      description: "Comprehensive platform where all services work together seamlessly",
      icon: <Zap className="h-6 w-6 text-green-400" />
    },
    {
      title: "Proven Results",
      description: "$2M+ in client success with documented ROI and performance metrics",
      icon: <TrendingUp className="h-6 w-6 text-purple-400" />
    },
    {
      title: "Professional Network",
      description: "Direct partnerships with top equipment manufacturers and lenders",
      icon: <Users className="h-6 w-6 text-amber-400" />
    }
  ];

  return (
    <>
      <SimpleSEOHead 
        title="Professional Laundromat Services - Complete Business Solutions"
        description="Comprehensive professional services for laundromat owners and investors. Equipment solutions, ATM services, financing, and business intelligence from industry experts."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Hero Section */}
        <section className="relative py-24 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                Professional Services
              </Badge>
              <h1 className="text-5xl font-bold text-white mb-6">
                Why Professional Services Matter
              </h1>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                The difference between a $2M profitable operation and a struggling laundromat comes down to 
                professional guidance during critical business decisions. Here's how we help you succeed.
              </p>
            </div>

            {/* Success Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <Card className="bg-slate-800/50 border-slate-700/50 text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-400 mb-2">95%</div>
                  <p className="text-slate-300 text-sm">Client Success Rate</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50 text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-green-400 mb-2">$2M+</div>
                  <p className="text-slate-300 text-sm">Client Revenue Generated</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50 text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-purple-400 mb-2">25+</div>
                  <p className="text-slate-300 text-sm">Years Industry Experience</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50 text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-amber-400 mb-2">500+</div>
                  <p className="text-slate-300 text-sm">Successful Projects</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Service Categories */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Complete Service Portfolio</h2>
              <p className="text-xl text-slate-300">Integrated solutions for every aspect of laundromat success</p>
            </div>

            <div className="space-y-12">
              {serviceCategories.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <div className="flex items-center gap-4 mb-8">
                    {category.icon}
                    <div>
                      <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                      <p className="text-slate-300">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {category.services.map((service, serviceIndex) => (
                      <Card key={serviceIndex} className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition-all group">
                        <CardHeader>
                          <CardTitle className="text-white group-hover:text-blue-400 transition-colors">
                            {service.name}
                          </CardTitle>
                          <CardDescription className="text-slate-300">
                            {service.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Link href={service.link}>
                            <Button 
                              className={`w-full bg-${service.color}-600 hover:bg-${service.color}-700`}
                            >
                              {service.cta}
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Professional */}
        <section className="py-16 px-4 bg-slate-800/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Why Choose Professional Services</h2>
              <p className="text-xl text-slate-300">What separates successful operators from those who struggle</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {whyProfessional.map((reason, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      {reason.icon}
                      <CardTitle className="text-white">{reason.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-300">
                      {reason.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Partners Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Strategic Industry Partners</h2>
              <p className="text-xl text-slate-300">Direct relationships with industry-leading service providers</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-blue-950/30 border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    AAdvantage Laundry Systems
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    Premium USA-made commercial equipment with comprehensive support
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Speed Queen & Continental Girbau authorized dealer
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Equipment financing from 4.9% APR
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Professional installation & training programs
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      3-5 year comprehensive warranty coverage
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => window.open('https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                  >
                    Explore Equipment Solutions
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-green-950/30 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    ATM Depot Laundromat Solutions
                  </CardTitle>
                  <CardDescription className="text-green-200">
                    Specialized ATM services designed for laundromat operations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Laundromat-specific placement expertise
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Complete cash management services
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      24/7 technical support and maintenance
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Revenue-sharing partnership options
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => window.open('https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                  >
                    Discover ATM Solutions
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Work with Industry Professionals?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Don't risk your investment on guesswork. Get professional guidance from experts who 
              understand what it takes to build a profitable laundromat operation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/equipment-solutions">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Star className="h-4 w-4 mr-2" />
                  Equipment Solutions
                </Button>
              </Link>
              <Link href="/atm-solutions">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <DollarSign className="h-4 w-4 mr-2" />
                  ATM Solutions
                </Button>
              </Link>
              <Link href="/location-analysis">
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Building2 className="h-4 w-4 mr-2" />
                  Location Analysis
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}