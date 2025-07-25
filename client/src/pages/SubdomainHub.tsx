import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Wrench, 
  Brain, 
  BarChart3, 
  ExternalLink,
  ArrowRight,
  Shield,
  Zap,
  Target
} from "lucide-react";

export default function SubdomainHub() {
  const subdomains = [
    {
      name: "AI Location Analysis",
      url: "location.laundryguys.net",
      description: "Instant AI-powered demographic analysis using Larry Larsen's PEP methodology with 3-minute results",
      icon: <Brain className="h-8 w-8" />,
      color: "from-purple-500 to-violet-600",
      features: ["3-Minute Analysis", "PEP Methodology", "99.2% Accuracy", "Revenue Projections"],
      status: "Live",
      commission: "$299 each"
    },
    {
      name: "ServiceTech AI",
      url: "servicetech.laundryguys.net", 
      description: "24/7 AI equipment diagnostics, predictive maintenance, and automated troubleshooting platform",
      icon: <Wrench className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-600",
      features: ["24/7 AI Support", "Predictive Maintenance", "40% Cost Reduction", "Equipment Optimization"],
      status: "Beta",
      commission: "$99-399/month"
    },
    {
      name: "Funding Hub",
      url: "funding.laundryguys.net",
      description: "Multi-tier commercial financing with Levr, LendingClub, and Lendflow integration",
      icon: <DollarSign className="h-8 w-8" />,
      color: "from-green-500 to-emerald-600",
      features: ["$50K-$5M Funding", "48hr Decisions", "Zero Cost Entry", "75+ Lenders"],
      status: "Live",
      commission: "Up to 3%"
    },
    {
      name: "Equipment Marketplace",
      url: "marketplace.laundryguys.net",
      description: "USA-made equipment sourcing with AAdvantage Laundry Systems and financing options",
      icon: <Target className="h-8 w-8" />,
      color: "from-amber-500 to-orange-600", 
      features: ["USA Made Equipment", "Direct Manufacturer", "Equipment Financing", "Installation Support"],
      status: "Live",
      commission: "1.5%"
    },
    {
      name: "Analytics Dashboard",
      url: "analytics.laundryguys.net",
      description: "Real-time market analytics, demographic insights, and industry performance tracking",
      icon: <BarChart3 className="h-8 w-8" />,
      color: "from-red-500 to-pink-600",
      features: ["Live Market Data", "Performance Tracking", "ROI Analytics", "Industry Benchmarks"],
      status: "Coming Soon", 
      commission: "Revenue Share"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24">
      {/* Header Section */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-6">
            🌐 Subdomain Ecosystem
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            LaundryGuys <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Ecosystem</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive business platform with specialized subdomains for funding, equipment, AI consulting, and analytics. 
            Each subdomain optimized for specific business functions while maintaining unified branding.
          </p>
        </div>
      </section>

      {/* Subdomain Grid */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {subdomains.map((subdomain, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 group">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${subdomain.color} mb-4`}>
                      {subdomain.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={`${
                          subdomain.status === 'Live' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                          subdomain.status === 'Beta' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                          'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        }`}
                      >
                        {subdomain.status}
                      </Badge>
                      <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                        {subdomain.commission}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-white text-2xl mb-2">{subdomain.name}</CardTitle>
                  <div className="text-slate-400 font-mono text-sm mb-3">{subdomain.url}</div>
                  <CardDescription className="text-slate-300 text-base leading-relaxed">
                    {subdomain.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {subdomain.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button 
                    className={`w-full bg-gradient-to-r ${subdomain.color} hover:opacity-90 transition-opacity group-hover:scale-105 transform duration-200`}
                    onClick={() => window.open(`https://${subdomain.url}`, '_blank')}
                    disabled={subdomain.status === 'Coming Soon'}
                  >
                    {subdomain.status === 'Coming Soon' ? 'Coming Soon' : 'Launch Platform'}
                    {subdomain.status !== 'Coming Soon' && <ExternalLink className="ml-2 h-4 w-4" />}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Benefits */}
      <section className="px-4 py-16 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Integrated Ecosystem Benefits</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Unified Branding</h3>
              <p className="text-slate-300">Consistent LaundryGuys experience across all specialized platforms</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Optimized Performance</h3>
              <p className="text-slate-300">Each subdomain optimized for specific business functions and speed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Targeted Solutions</h3>
              <p className="text-slate-300">Specialized tools and services for each aspect of laundromat business</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Explore the Ecosystem?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Start with funding to secure capital, then explore equipment and AI consulting options.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-90"
              onClick={() => window.open('https://funding.laundryguys.net', '_blank')}
            >
              Start with Funding
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
              onClick={() => window.open('https://equipment.laundryguys.net', '_blank')}
            >
              Browse Equipment
              <ExternalLink className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}