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
      
      {/* BADASS HERO */}
      <div className="bg-gradient-to-br from-black via-slate-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-blue-600/20"></div>
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tight leading-none">
              THE ULTIMATE<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400">
                LAUNDROMAT
              </span><br />
              <span className="text-6xl md:text-7xl text-slate-200">DOMINATION</span><br />
              <span className="text-5xl md:text-6xl text-teal-400">PLATFORM</span>
            </h1>
            <p className="text-2xl text-slate-300 mb-12 leading-relaxed max-w-4xl mx-auto">
              Dominate the $19.77B commercial laundry industry with comprehensive AI-powered intelligence.<br />
              <span className="text-teal-400 font-semibold">Advanced diagnostics • Market domination • Equipment empire • AI business mastery • Elite community</span>
            </p>
            
            {/* Power Features Grid */}
            <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
              <Link href="/digital-assistant">
                <Button className="w-full h-20 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-xl font-bold border-2 border-teal-400 shadow-xl shadow-teal-500/30 transform hover:scale-110 transition-all">
                  <MessageSquare className="h-6 w-6 mr-3" />
                  AI DOMINATION
                </Button>
              </Link>
              <Link href="/industry-research">
                <Button className="w-full h-20 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-xl font-bold border-2 border-blue-400 shadow-xl shadow-blue-500/30 transform hover:scale-110 transition-all">
                  <BarChart3 className="h-6 w-6 mr-3" />
                  MARKET MASTERY
                </Button>
              </Link>
              <Link href="/equipment-marketplace">
                <Button className="w-full h-20 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-xl font-bold border-2 border-purple-400 shadow-xl shadow-purple-500/30 transform hover:scale-110 transition-all">
                  <ShoppingCart className="h-6 w-6 mr-3" />
                  EQUIPMENT EMPIRE
                </Button>
              </Link>
              <Link href="/ai-advisor">
                <Button className="w-full h-20 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-xl font-bold border-2 border-green-400 shadow-xl shadow-green-500/30 transform hover:scale-110 transition-all">
                  <Zap className="h-6 w-6 mr-3" />
                  BUSINESS SUPREMACY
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
          <h2 className="text-5xl font-black text-center mb-16 text-slate-900">
            DOMINATE YOUR MARKET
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
                    <Link href="/ai-advisor">
                      <Button variant="outline" className="w-full h-12">
                        <Zap className="h-4 w-4 mr-2" />
                        AI Business Advisor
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

        {/* THE LAUNDROMAT COMMUNITY */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-12 mb-20 text-white border-4 border-blue-500/30 shadow-2xl">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                  The Laundromat<br />Community
                </h3>
                <p className="text-2xl text-slate-300 mb-8 leading-relaxed">
                  Connect with successful laundromat owners, share strategies, get real-time help, and access exclusive industry insights from the premier laundry business community.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-blue-800/20 rounded-lg border border-blue-500/30">
                    <Users className="h-6 w-6 text-blue-300" />
                    <span className="text-lg text-slate-200 font-medium">Daily success stories and case studies</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-blue-800/20 rounded-lg border border-blue-500/30">
                    <MessageSquare className="h-6 w-6 text-blue-300" />
                    <span className="text-lg text-slate-200 font-medium">Real-time equipment troubleshooting</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-blue-800/20 rounded-lg border border-blue-500/30">
                    <TrendingUp className="h-6 w-6 text-blue-300" />
                    <span className="text-lg text-slate-200 font-medium">Market trends and optimization strategies</span>
                  </div>
                </div>
                
                <a href="https://facebook.com/groups/thelaundromat" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 h-16 px-10 text-lg font-semibold border-2 border-blue-400/50 shadow-lg shadow-blue-500/25 transform hover:scale-105 transition-all">
                    <Users className="h-6 w-6 mr-3" />
                    Join The Laundromat
                  </Button>
                </a>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-600/30 to-teal-600/30 rounded-xl p-8 text-center border border-blue-400/30 shadow-lg">
                  <div className="text-3xl font-bold mb-3 text-blue-300">Extensive</div>
                  <div className="text-lg text-blue-200 font-medium">Community Scale</div>
                </div>
                <div className="bg-gradient-to-br from-teal-600/30 to-green-600/30 rounded-xl p-8 text-center border border-teal-400/30 shadow-lg">
                  <div className="text-3xl font-bold mb-3 text-teal-300">Active</div>
                  <div className="text-lg text-teal-200 font-medium">Daily Engagement</div>
                </div>
                <div className="bg-gradient-to-br from-green-600/30 to-blue-600/30 rounded-xl p-8 text-center border border-green-400/30 shadow-lg">
                  <div className="text-3xl font-bold mb-3 text-green-300">Professional</div>
                  <div className="text-lg text-green-200 font-medium">Expert Network</div>
                </div>
                <div className="bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-xl p-8 text-center border border-purple-400/30 shadow-lg">
                  <div className="text-3xl font-bold mb-3 text-purple-300">Proven</div>
                  <div className="text-lg text-purple-200 font-medium">Success Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI-Powered Business Intelligence */}
        <div className="bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 rounded-2xl p-12 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-5xl font-black mb-6">ULTIMATE AI SUPREMACY</h3>
            <p className="text-2xl text-green-100 mb-8 leading-relaxed">
              Advanced AI weaponized with 25+ years of industry domination data, $50M+ in crushing transactions.<br />
              <span className="text-white font-bold">24/7 Market Domination • Instant Intelligence • Zero Human Weakness</span>
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Link href="/digital-assistant">
                <Button className="w-full bg-white text-green-600 hover:bg-green-50 h-16 px-6 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all">
                  <MessageSquare className="h-6 w-6 mr-3" />
                  AI Diagnostics
                </Button>
              </Link>
              <Link href="/ai-advisor">
                <Button className="w-full bg-white text-teal-600 hover:bg-teal-50 h-16 px-6 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all">
                  <Zap className="h-6 w-6 mr-3" />
                  AI Business Advisor
                </Button>
              </Link>
              <Link href="/industry-research">
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 h-16 px-6 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all">
                  <BarChart3 className="h-6 w-6 mr-3" />
                  AI Market Intelligence
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}