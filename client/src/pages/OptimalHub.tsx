import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MessageSquare, 
  Search, 
  Phone, 
  ShoppingCart, 
  Users,
  MapPin,
  Building2,
  TrendingUp,
  Settings,
  Star,
  DollarSign,
  Calculator,
  BarChart3,
  ArrowRight,
  Zap
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function OptimalHub() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-white">
      <SimpleSEOHead 
        title="Laundry Business Hub - Everything You Need | Laundry Guys"
        description="Complete laundromat business platform. AI diagnostics, expert consultation, equipment marketplace, and 65K+ owner community."
      />
      
      {/* Clean Hero */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6 tracking-tight">
              Everything Laundry Business
            </h1>
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              AI diagnostics, expert guidance, equipment marketplace, and community support.<br />
              Everything you need in one clean platform.
            </p>
            
            {/* Primary Actions */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <Link href="/digital-assistant">
                <Button className="w-full h-16 bg-teal-600 hover:bg-teal-700 text-lg font-medium">
                  <MessageSquare className="h-5 w-5 mr-3" />
                  Get AI Help Now
                </Button>
              </Link>
              <Link href="/industry-research">
                <Button className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-lg font-medium">
                  <BarChart3 className="h-5 w-5 mr-3" />
                  Industry Research
                </Button>
              </Link>
              <Link href="/consulting">
                <Button className="w-full h-16 bg-green-600 hover:bg-green-700 text-lg font-medium">
                  <Phone className="h-5 w-5 mr-3" />
                  Talk to Expert ($299)
                </Button>
              </Link>
            </div>
            
            {/* Universal Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-slate-800 border-slate-700 text-white placeholder-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        
        {/* Immersive User Journey Paths */}
        <div className="max-w-7xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
            Your Complete Business Journey
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Prospective Owners - Getting Into Business */}
            <Card className="border-2 border-teal-500 bg-gradient-to-br from-teal-50 to-blue-50 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Star className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-slate-900">Prospective Owners</h3>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Complete immersive journey from research to your first profitable laundromat acquisition
                  </p>
                </div>
                
                {/* Journey Steps */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-teal-600">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Market Research & Location Analysis</h4>
                      <p className="text-sm text-slate-600">Demographics, competition, site selection criteria</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-teal-600">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Business Plan & Financial Modeling</h4>
                      <p className="text-sm text-slate-600">Pro formas, cash flow projections, ROI analysis</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-teal-600">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Financing & Capital Structure</h4>
                      <p className="text-sm text-slate-600">SBA loans, equipment financing, investor presentations</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-teal-600">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Acquisition & Launch Strategy</h4>
                      <p className="text-sm text-slate-600">Due diligence, negotiations, grand opening systems</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/prospective-owner-journey">
                    <Button className="w-full h-14 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-lg font-semibold">
                      <Zap className="h-5 w-5 mr-3" />
                      Start Complete Journey
                    </Button>
                  </Link>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/location-analysis">
                      <Button variant="outline" className="w-full h-12">
                        <MapPin className="h-4 w-4 mr-2" />
                        Location Analysis
                      </Button>
                    </Link>
                    <Link href="/consulting">
                      <Button variant="outline" className="w-full h-12">
                        <Phone className="h-4 w-4 mr-2" />
                        Expert Guidance
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Current Owners - Optimize & Expand */}
            <Card className="border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Settings className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-slate-900">Current Owners</h3>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Immersive optimization platform for maximum profitability and strategic expansion
                  </p>
                </div>
                
                {/* Optimization Areas */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">AI Operations Assistant</h4>
                      <p className="text-sm text-slate-600">24/7 equipment diagnostics, maintenance scheduling</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <BarChart3 className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Performance Analytics</h4>
                      <p className="text-sm text-slate-600">Revenue optimization, customer analytics, benchmarking</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Expansion Strategy</h4>
                      <p className="text-sm text-slate-600">Multi-location scaling, acquisition targets, portfolio management</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <ShoppingCart className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Equipment Marketplace</h4>
                      <p className="text-sm text-slate-600">Buy/sell equipment, trade-in programs, financing options</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/current-owner-dashboard">
                    <Button className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-lg font-semibold">
                      <Zap className="h-5 w-5 mr-3" />
                      Enter Owner Dashboard
                    </Button>
                  </Link>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/digital-assistant">
                      <Button variant="outline" className="w-full h-12">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        AI Assistant
                      </Button>
                    </Link>
                    <Link href="/analytics-dashboard">
                      <Button variant="outline" className="w-full h-12">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Analytics
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community & Support Network */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 mb-20 text-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold mb-6">65,000+ Owner Community</h3>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  Connect with successful laundromat owners, share strategies, get real-time help, and access exclusive industry insights from the largest laundry business community.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-blue-200" />
                    <span className="text-blue-100">Daily success stories and case studies</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-blue-200" />
                    <span className="text-blue-100">Real-time equipment troubleshooting</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-blue-200" />
                    <span className="text-blue-100">Market trends and optimization strategies</span>
                  </div>
                </div>
                
                <Link href="/community-forum">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 h-14 px-8 text-lg font-semibold">
                    <Users className="h-5 w-5 mr-3" />
                    Join Community
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-blue-500/20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">65,127</div>
                  <div className="text-blue-200">Active Members</div>
                </div>
                <div className="bg-blue-500/20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">2,847</div>
                  <div className="text-blue-200">Monthly Posts</div>
                </div>
                <div className="bg-blue-500/20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">94.7%</div>
                  <div className="text-blue-200">Problem Resolution</div>
                </div>
                <div className="bg-blue-500/20 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold mb-2">$180M+</div>
                  <div className="text-blue-200">Business Value Created</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expert Access */}
        <div className="bg-green-600 rounded-2xl p-12 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Need Expert Help?</h3>
            <p className="text-xl text-green-100 mb-8">
              Nicholas Kremers: 25+ years experience, $50M+ financed, 96.7% success rate
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/consulting">
                <Button className="bg-white text-green-600 hover:bg-green-50 h-14 px-8 text-lg font-medium">
                  <Phone className="h-5 w-5 mr-3" />
                  Book Expert Call ($299)
                </Button>
              </Link>
              <Link href="/digital-assistant">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 h-14 px-8 text-lg font-medium">
                  <MessageSquare className="h-5 w-5 mr-3" />
                  Try AI Assistant (Free)
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}