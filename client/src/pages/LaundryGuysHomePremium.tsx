import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Brain, 
  Building2, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  MapPin,
  FileText,
  Target,
  Award,
  Lightbulb,
  Shield,
  Clock,
  Phone,
  Star,
  Zap,
  LayoutDashboard
} from "lucide-react";
import { Link } from "wouter";
import laundryGuysLogoPath from "@assets/Laundry Guys_1753516674471.png";
import nickPhotoPath from "@assets/Nick_1753417952693.jpg";
import SEOHead from "@/components/SEOHead";
import FeaturedLaundromat from "@/components/FeaturedLaundromat";
import CompleteBusinessStructure from "@/components/CompleteBusinessStructure";

export default function LaundryGuysHomePremium() {
  const [email, setEmail] = useState("");

  const coreServices = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Elite Location Intelligence Platform",
      description: "Multi-dimensional AI analysis with 3D visualization, predictive modeling, and 47-point risk assessment",
      price: "$1,299",
      features: ["Population density analysis", "Rental market assessment", "Competition mapping", "ROI projections"]
    },
    {
      icon: <LayoutDashboard className="h-8 w-8" />,
      title: "Digital Service Tech Pro",
      description: "AI-powered equipment diagnostics with 30+ years expert analysis, instant manual access, and step-by-step repair guidance",
      price: "$79 - $399",
      features: ["Instant equipment diagnostics", "AI-powered analysis", "Step-by-step repair guides", "Parts ordering integration"]
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Real Estate & Business Listings",
      description: "Find profitable laundromat locations and available businesses for sale with detailed market analysis and verified listings",
      price: "$299 - $999",
      features: ["Available laundromats for sale", "Commercial real estate listings", "Business valuations", "Market analysis"]
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Equipment Marketplace Pro",
      description: "Buy and sell commercial laundry equipment with verified listings and expert valuations",
      price: "$199 - $799",
      features: ["Verified equipment listings", "Market pricing analysis", "Equipment condition reports", "Direct seller connections"]
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Commercial Financing Consulting",
      description: "Independent commercial financing consultation with multi-tier lending network partnerships",
      price: "$399 - $2,499",
      features: ["Equipment financing", "Business acquisition loans", "SBA loan assistance", "Commercial real estate financing"]
    }
  ];

  const industryStats = [
    { label: "Average Business Value", value: "$480K", icon: <DollarSign className="h-5 w-5" /> },
    { label: "Industry Success Rate", value: "95%", icon: <TrendingUp className="h-5 w-5" /> },
    { label: "Years of Experience", value: "30+", icon: <Award className="h-5 w-5" /> },
    { label: "ROI Potential", value: "20-35%", icon: <BarChart3 className="h-5 w-5" /> }
  ];

  const keyBenefits = [
    {
      icon: <Shield className="h-6 w-6 text-blue-400" />,
      title: "AI-Powered Methodology",
      description: "Advanced AI analysis using industry-proven PEP framework (Population, Exposure, Parking)"
    },
    {
      icon: <Target className="h-6 w-6 text-green-400" />,
      title: "Data-Driven Decisions", 
      description: "Professional demographic analysis with 35+ critical data points"
    },
    {
      icon: <Users className="h-6 w-6 text-purple-400" />,
      title: "Expert Support",
      description: "Direct access to industry professionals with decades of experience"
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-amber-400" />,
      title: "Complete Resources",
      description: "Everything you need from site selection to successful operations"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Location Analysis",
      description: "Professional demographic study identifying optimal markets",
      icon: <MapPin className="h-6 w-6" />
    },
    {
      step: "02", 
      title: "Business Planning",
      description: "Comprehensive financial modeling and operational strategy",
      icon: <FileText className="h-6 w-6" />
    },
    {
      step: "03",
      title: "Expert Guidance",
      description: "Professional consulting to navigate challenges successfully",
      icon: <Users className="h-6 w-6" />
    },
    {
      step: "04",
      title: "Successful Launch",
      description: "Launch your profitable laundromat with confidence",
      icon: <Zap className="h-6 w-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16">
{/* SEO Head temporarily disabled while fixing Helmet provider */}

      {/* Hero Section - Premium Financial Services Style */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full bg-gradient-to-br from-white/5 via-transparent to-white/5"></div>
        </div>
        
        <div className="relative container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Value Proposition */}
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-base px-4 py-2">
                  <Building2 className="h-4 w-4 mr-2" />
                  Professional Laundromat Services
                </Badge>
                
                <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                  Start Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                    Laundromat Business
                  </span>
                  <span className="block">The Right Way</span>
                </h1>
                
                <p className="text-xl text-slate-300 leading-relaxed max-w-xl">
                  Professional templates, expert guidance, and data-driven location analysis. 
                  Built on 50+ years of industry expertise to help you succeed in the laundromat business.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/platform-hub">
                  <Button size="lg" className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold text-lg px-8 py-4 shadow-lg shadow-teal-500/25">
                    <LayoutDashboard className="mr-2 h-5 w-5" />
                    Complete Platform
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4 shadow-lg shadow-blue-500/25">
                    <BarChart3 className="mr-2 h-5 w-5" />
                    Business Dashboard
                  </Button>
                </Link>
              </div>
              
              {/* Secondary Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-blue-600 text-blue-300 hover:bg-blue-800 hover:border-blue-500 font-medium px-6 py-3"
                  onClick={() => window.open('https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                >
                  <Star className="mr-2 h-4 w-4" />
                  Premium Equipment
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-green-600 text-green-300 hover:bg-green-800 hover:border-green-500 font-medium px-6 py-3"
                  onClick={() => window.open('https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                >
                  <DollarSign className="mr-2 h-4 w-4" />
                  ATM Solutions
                </Button>
                <Link href="/everything">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-slate-500 font-medium px-6 py-3"
                  >
                    <Building2 className="mr-2 h-4 w-4" />
                    Everything Laundry
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-400 text-sm">95% Success Rate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-400 text-sm">50+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-400 text-sm">Professional Grade</span>
                </div>
              </div>
            </div>

            {/* Right Column - Industry Stats */}
            <div className="lg:pl-8">
              {/* Expert Photo */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-700/50 mb-8">
                <div className="flex items-center space-x-4 mb-6">
                  <img 
                    src={nickPhotoPath} 
                    alt="Nicholas Kremers" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">Nicholas Kremers</h3>
                    <p className="text-sm text-blue-400">GoKapital Certified Broker</p>
                    <p className="text-xs text-slate-400">Industry Partnership Specialist</p>
                  </div>
                </div>
                <blockquote className="text-slate-300 italic">
                  "I've built this platform to give entrepreneurs the same professional tools and guidance 
                  that industry insiders use to succeed in the laundromat business."
                </blockquote>
              </div>

              {/* Industry Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {industryStats.map((stat, index) => (
                  <Card key={index} className="bg-slate-800/40 border-slate-700/50 backdrop-blur">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-blue-400">{stat.icon}</div>
                        <span className="text-2xl font-bold text-white">{stat.value}</span>
                      </div>
                      <p className="text-sm text-slate-400">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-20 px-4 bg-slate-800/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Professional Services</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Everything you need to make informed decisions and succeed in the laundromat business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <div className="text-blue-400">{service.icon}</div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-slate-300 mb-4">{service.description}</p>
                  
                  <div className="mb-6">
                    <div className="text-2xl font-bold text-blue-400 mb-2">{service.price}</div>
                    <ul className="space-y-2">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center text-sm text-slate-400">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Proven Process</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Follow our step-by-step methodology to launch your successful laundromat business
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                    <div className="text-white">{step.icon}</div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-600">
                    <span className="text-sm font-bold text-white">{step.step}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 px-4 bg-slate-800/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose LaundryGuys</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Professional-grade tools and expertise typically reserved for industry insiders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyBenefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-slate-800/50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-700/50 transition-colors">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Laundromat Section */}
      <FeaturedLaundromat />

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Start Your Laundromat Business?
              </h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Join successful entrepreneurs who've used our professional tools and guidance 
                to build profitable laundromat businesses.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link href="/onboarding">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4">
                    🇺🇸 Start Free Setup
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/ai-consulting">
                  <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 font-semibold text-lg px-8 py-4">
                    <Phone className="mr-2 h-5 w-5" />
                    Get Expert Consultation
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center justify-center space-x-8 text-sm text-slate-400">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>No upfront costs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Professional guidance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>USA-first platform</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img src={laundryGuysLogoPath} alt="Laundry Guys Logo" className="h-8 w-auto" />
                <span className="text-lg font-bold text-white">LaundryGuys</span>
              </div>
              <p className="text-slate-400 text-sm">
                Professional laundromat business services powered by 50+ years of industry expertise.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/location-analysis" className="hover:text-white transition-colors">Location Analysis</Link></li>
                <li><Link href="/ai-consulting" className="hover:text-white transition-colors">Expert Consulting</Link></li>
                <li><Link href="/professional-documents" className="hover:text-white transition-colors">Templates & Guides</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Markets</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/usa-market" className="hover:text-white transition-colors">🇺🇸 USA Marketplace</Link></li>
                <li><Link href="/global-market" className="hover:text-white transition-colors">🌍 Global Markets</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p>Professional Support</p>
                <p>🇺🇸 USA Priority Service</p>
                <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20 text-xs">
                  Multi-Tier Network
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700/50 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2025 The Laundromat Financial Group. Professional laundromat business services.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}