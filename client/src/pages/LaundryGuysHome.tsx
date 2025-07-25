import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Brain, 
  Building2, 
  Wrench, 
  GraduationCap,
  BarChart3,
  Handshake,
  ShoppingCart,
  Calendar,
  Star,
  CheckCircle,
  ArrowRight,
  MapPin,
  Calculator,
  FileText,
  Briefcase
} from "lucide-react";
import { Link } from "wouter";

export default function LaundryGuysHome() {
  const [email, setEmail] = useState("");

  const revenueStreams = [
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Premium Templates",
      description: "Professional business plans, financial models, and operational guides",
      potential: "$300K",
      pricing: "$49-$599"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI Location Analysis",
      description: "Demographic analysis, competition mapping, and ROI projections",
      potential: "$500K",
      pricing: "$99-$299"
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Financing Hub",
      description: "Multi-lender platform with SBA, equipment, and alternative funding",
      potential: "$800K",
      pricing: "1-3% commission"
    },
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Equipment Marketplace",
      description: "New and used equipment with financing integration",
      potential: "$600K",
      pricing: "10-25% markup"
    },
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "Real Estate Platform",
      description: "Business listings, property search, and transaction services",
      potential: "$750K",
      pricing: "3-6% commission"
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "AI Service Tech",
      description: "Predictive maintenance and automated service scheduling",
      potential: "$400K",
      pricing: "$199/month"
    },
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Consulting Services",
      description: "Expert guidance from startup to optimization",
      potential: "$600K",
      pricing: "$99-$2,500/month"
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Educational Platform",
      description: "Courses, certifications, and industry training",
      potential: "$400K",
      pricing: "$199-$799"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Technology Platform",
      description: "SaaS solutions for business management and analytics",
      potential: "$500K",
      pricing: "$99-$299/month"
    },
    {
      icon: <Handshake className="h-6 w-6" />,
      title: "Affiliate Partnerships",
      description: "ATM placement, POS systems, and service integrations",
      potential: "$300K",
      pricing: "Commission-based"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Events & Networking",
      description: "Industry conferences, workshops, and certification programs",
      potential: "$200K",
      pricing: "Registration fees"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Product Sales",
      description: "Supplies, accessories, and branded merchandise",
      potential: "$250K",
      pricing: "25-50% markup"
    }
  ];

  const features = [
    {
      icon: <MapPin className="h-8 w-8 text-amber-500" />,
      title: "AI Location Analysis",
      description: "Revolutionary demographic analysis and site selection optimization with 50+ data points"
    },
    {
      icon: <Calculator className="h-8 w-8 text-amber-500" />,
      title: "Smart Financial Modeling",
      description: "Interactive ROI calculators, cash flow projections, and risk assessment tools"
    },
    {
      icon: <Users className="h-8 w-8 text-amber-500" />,
      title: "Expert Partnership",
      description: "Direct access to Larry Larsen's 50+ years of industry expertise and proven strategies"
    },
    {
      icon: <Zap className="h-8 w-8 text-amber-500" />,
      title: "Complete Ecosystem",
      description: "From startup planning to exit strategy - everything you need in one platform"
    }
  ];

  const stats = [
    { label: "Revenue Streams", value: "12", icon: <TrendingUp className="h-5 w-5" /> },
    { label: "Year 1 Potential", value: "$3.95M", icon: <DollarSign className="h-5 w-5" /> },
    { label: "Facebook Community", value: "65K+", icon: <Users className="h-5 w-5" /> },
    { label: "Global Reach", value: "6 Countries", icon: <Building2 className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/75">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-lg">LG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">LaundryGuys</h1>
                <p className="text-xs text-amber-400">Complete Industry Solutions</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link href="/equipment" className="text-slate-300 hover:text-amber-400 transition-colors">Equipment</Link>
              <Link href="/marketplace" className="text-slate-300 hover:text-amber-400 transition-colors">Marketplace</Link>
              <Link href="/consulting" className="text-slate-300 hover:text-amber-400 transition-colors">Consulting</Link>
              <Link href="/ai-consulting" className="text-slate-300 hover:text-purple-400 transition-colors">AI Pro Consulting</Link>
              <Link href="/ai-location" className="text-slate-300 hover:text-amber-400 transition-colors">AI Location</Link>
              <Link href="/ai-service" className="text-slate-300 hover:text-amber-400 transition-colors">AI Service</Link>
              <Link href="/credits" className="text-slate-300 hover:text-amber-400 transition-colors">Credits</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6 bg-amber-500/10 text-amber-400 border-amber-500/20">
            Industry Domination Platform
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Own the <span className="text-amber-400">Entire</span><br />
            Laundromat Industry
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            The world's first comprehensive A-Z laundromat ecosystem. From AI-powered location analysis to 
            exit strategies - everything you need to dominate the $13+ billion industry.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <div className="text-amber-400">{stat.icon}</div>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                </div>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex space-x-4">
              <Link href="/usa-market">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-semibold">
                  🇺🇸 USA Market
                </Button>
              </Link>
              <Link href="/global-market">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  🌍 Global Market
                </Button>
              </Link>
            </div>
            <Link href="/credits">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                Get Credits <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Revolutionary Industry Solutions</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Powered by AI, backed by 50+ years of expertise, distributed through our 65K+ community
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Streams Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">12 Integrated Revenue Streams</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Maximize customer lifetime value with our comprehensive ecosystem approach
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {revenueStreams.map((stream, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-amber-400 group-hover:scale-110 transition-transform duration-300">
                      {stream.icon}
                    </div>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                      {stream.potential}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-lg">{stream.title}</CardTitle>
                  <CardDescription className="text-slate-300">{stream.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-semibold">{stream.pricing}</span>
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-amber-400">
                      Learn More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Total Revenue Potential</h3>
              <div className="text-5xl font-bold text-amber-400 mb-2">$5.6M+</div>
              <p className="text-slate-300">Annual revenue potential across all streams</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-6 bg-amber-500/10 text-amber-400 border-amber-500/20">
                Industry Partnership
              </Badge>
              <h2 className="text-4xl font-bold text-white mb-6">
                Powered by Larry Larsen's<br />
                <span className="text-amber-400">50+ Years of Expertise</span>
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-300">50+ laundromats owned and operated</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-300">135+ facilities designed and built</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-300">Court-recognized expert witness</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-slate-300">Established industry authority</span>
                </div>
              </div>
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                Meet Larry Larsen
              </Button>
            </div>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Partnership Benefits</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center">
                    <Brain className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Industry Expertise</h4>
                    <p className="text-slate-300 text-sm">Decades of hands-on experience in every aspect of the laundromat business</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Proven Network</h4>
                    <p className="text-slate-300 text-sm">Access to established industry relationships and proven methodologies</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Quality Assurance</h4>
                    <p className="text-slate-300 text-sm">Every solution backed by real-world testing and proven results</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Dominate the Industry?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join the revolution. Get early access to the complete LaundryGuys ecosystem.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
              />
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold whitespace-nowrap">
                Get Started
              </Button>
            </div>
            <p className="text-sm text-slate-400 mt-4">
              Join 65,000+ industry professionals already in our community
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/95 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-slate-900 font-bold">LG</span>
                </div>
                <span className="text-white font-bold">LaundryGuys</span>
              </div>
              <p className="text-slate-400 text-sm">
                The complete A-Z laundromat industry ecosystem.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>AI Location Analysis</div>
                <div>Business Templates</div>
                <div>Financing Hub</div>
                <div>Equipment Marketplace</div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>Technology Solutions</div>
                <div>Consulting Services</div>
                <div>Educational Courses</div>
                <div>Community Access</div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <div>thelaundromatfb@gmail.com</div>
                <div>Facebook Community</div>
                <div>Industry Events</div>
                <div>Partner Network</div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700/50 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 LaundryGuys. All rights reserved. Built for industry domination.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}