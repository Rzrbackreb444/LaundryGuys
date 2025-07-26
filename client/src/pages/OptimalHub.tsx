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
            <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight leading-tight">
              Everything Laundry Business<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400">
                Complete Business
              </span><br />
              <span className="text-5xl md:text-6xl text-slate-200">Intelligence Hub</span>
            </h1>
            <p className="text-2xl text-slate-300 mb-12 leading-relaxed max-w-4xl mx-auto">
              The complete business intelligence platform for the $19.77B commercial laundry industry.<br />
              <span className="text-teal-400 font-semibold">Market Research • Location Intelligence • Equipment Marketplace • Financing Hub • Expert Network • Community</span>
            </p>
            
            {/* Complete Business Intelligence Hub */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-7xl mx-auto mb-12">
              <Link href="/industry-research">
                <Button className="w-full h-20 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-lg font-semibold border-2 border-blue-400/50 shadow-lg shadow-blue-500/25 transform hover:scale-105 transition-all">
                  <BarChart3 className="h-6 w-6 mr-2" />
                  Market Intelligence
                </Button>
              </Link>
              <Link href="/digital-assistant">
                <Button className="w-full h-20 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-lg font-semibold border-2 border-teal-400/50 shadow-lg shadow-teal-500/25 transform hover:scale-105 transition-all">
                  <MessageSquare className="h-6 w-6 mr-2" />
                  AI Diagnostics
                </Button>
              </Link>
              <Link href="/equipment-marketplace">
                <Button className="w-full h-20 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-lg font-semibold border-2 border-purple-400/50 shadow-lg shadow-purple-500/25 transform hover:scale-105 transition-all">
                  <ShoppingCart className="h-6 w-6 mr-2" />
                  Equipment Hub
                </Button>
              </Link>
              <Link href="/financing-hub">
                <Button className="w-full h-20 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-lg font-semibold border-2 border-green-400/50 shadow-lg shadow-green-500/25 transform hover:scale-105 transition-all">
                  <DollarSign className="h-6 w-6 mr-2" />
                  Financing Hub
                </Button>
              </Link>
              <Link href="/real-estate-hub">
                <Button className="w-full h-20 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-lg font-semibold border-2 border-orange-400/50 shadow-lg shadow-orange-500/25 transform hover:scale-105 transition-all">
                  <Building2 className="h-6 w-6 mr-2" />
                  Real Estate
                </Button>
              </Link>
              <Link href="/consulting-marketplace">
                <Button className="w-full h-20 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 text-lg font-semibold border-2 border-pink-400/50 shadow-lg shadow-pink-500/25 transform hover:scale-105 transition-all">
                  <Users className="h-6 w-6 mr-2" />
                  Expert Network
                </Button>
              </Link>
            </div>
            
            {/* Featured Success Journey */}
            <div className="max-w-4xl mx-auto">
              <Link href="/success-journey">
                <Button className="w-full h-16 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 text-xl font-bold text-white shadow-2xl transform hover:scale-105 transition-all">
                  <Star className="h-6 w-6 mr-3" />
                  Complete 8-Step Success Journey
                  <ArrowRight className="h-6 w-6 ml-3" />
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
            Complete Business Intelligence Platform
          </h2>
          
          {/* Platform Overview */}
          <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-2xl p-8 mb-16 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">Everything You Need in One Platform</h3>
            <p className="text-xl text-slate-300 mb-6">
              Comprehensive business intelligence covering every aspect of commercial laundry success
            </p>
            <div className="grid md:grid-cols-6 gap-3 text-center">
              <div className="bg-blue-600/20 rounded-lg p-3 border border-blue-400/30">
                <BarChart3 className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                <div className="text-sm font-semibold">Market Research</div>
                <div className="text-xs text-slate-400">Demographics & Analysis</div>
              </div>
              <div className="bg-teal-600/20 rounded-lg p-3 border border-teal-400/30">
                <MessageSquare className="h-6 w-6 mx-auto mb-2 text-teal-400" />
                <div className="text-sm font-semibold">AI Diagnostics</div>
                <div className="text-xs text-slate-400">24/7 Expert System</div>
              </div>
              <div className="bg-purple-600/20 rounded-lg p-3 border border-purple-400/30">
                <ShoppingCart className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                <div className="text-sm font-semibold">Equipment Hub</div>
                <div className="text-xs text-slate-400">Buy/Sell Marketplace</div>
              </div>
              <div className="bg-green-600/20 rounded-lg p-3 border border-green-400/30">
                <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-400" />
                <div className="text-sm font-semibold">Financing Hub</div>
                <div className="text-xs text-slate-400">Capital & Loans</div>
              </div>
              <div className="bg-orange-600/20 rounded-lg p-3 border border-orange-400/30">
                <Building2 className="h-6 w-6 mx-auto mb-2 text-orange-400" />
                <div className="text-sm font-semibold">Real Estate</div>
                <div className="text-xs text-slate-400">Location Intelligence</div>
              </div>
              <div className="bg-pink-600/20 rounded-lg p-3 border border-pink-400/30">
                <Users className="h-6 w-6 mx-auto mb-2 text-pink-400" />
                <div className="text-sm font-semibold">Expert Network</div>
                <div className="text-xs text-slate-400">Professional Guidance</div>
              </div>
            </div>
          </div>
          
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

        {/* Complete Platform Integration */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-12 text-white">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold mb-6 text-center">Complete Business Intelligence Ecosystem</h3>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed text-center">
              Everything integrated into one powerful platform - from initial research to profitable operations.<br />
              <span className="text-white font-semibold">AI-Powered • Real-Time Data • Expert Network • Community Support</span>
            </p>
            
            {/* Integrated Platform Features */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/industry-research">
                <div className="bg-blue-600/20 border border-blue-400/30 rounded-xl p-6 hover:bg-blue-600/30 transition-all transform hover:scale-105">
                  <BarChart3 className="h-8 w-8 text-blue-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Market Intelligence</h4>
                  <p className="text-blue-100 text-sm mb-4">Demographics, competition analysis, location scoring</p>
                  <div className="text-blue-300 font-semibold">$299 - $1,299</div>
                </div>
              </Link>
              
              <Link href="/digital-assistant">
                <div className="bg-teal-600/20 border border-teal-400/30 rounded-xl p-6 hover:bg-teal-600/30 transition-all transform hover:scale-105">
                  <MessageSquare className="h-8 w-8 text-teal-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">AI Diagnostics</h4>
                  <p className="text-teal-100 text-sm mb-4">24/7 equipment troubleshooting and optimization</p>
                  <div className="text-teal-300 font-semibold">$29 - $399</div>
                </div>
              </Link>
              
              <Link href="/equipment-marketplace">
                <div className="bg-purple-600/20 border border-purple-400/30 rounded-xl p-6 hover:bg-purple-600/30 transition-all transform hover:scale-105">
                  <ShoppingCart className="h-8 w-8 text-purple-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Equipment Marketplace</h4>
                  <p className="text-purple-100 text-sm mb-4">Buy, sell, and source commercial laundry equipment</p>
                  <div className="text-purple-300 font-semibold">FREE Listings</div>
                </div>
              </Link>
              
              <Link href="/financing-hub">
                <div className="bg-green-600/20 border border-green-400/30 rounded-xl p-6 hover:bg-green-600/30 transition-all transform hover:scale-105">
                  <DollarSign className="h-8 w-8 text-green-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Financing Hub</h4>
                  <p className="text-green-100 text-sm mb-4">SBA loans, equipment financing, working capital</p>
                  <div className="text-green-300 font-semibold">3% Commission</div>
                </div>
              </Link>
              
              <Link href="/real-estate-hub">
                <div className="bg-orange-600/20 border border-orange-400/30 rounded-xl p-6 hover:bg-orange-600/30 transition-all transform hover:scale-105">
                  <Building2 className="h-8 w-8 text-orange-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Real Estate Intelligence</h4>
                  <p className="text-orange-100 text-sm mb-4">Location analysis, lease negotiations, site development</p>
                  <div className="text-orange-300 font-semibold">$399 - $799</div>
                </div>
              </Link>
              
              <Link href="/consulting-marketplace">
                <div className="bg-pink-600/20 border border-pink-400/30 rounded-xl p-6 hover:bg-pink-600/30 transition-all transform hover:scale-105">
                  <Users className="h-8 w-8 text-pink-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Expert Network</h4>
                  <p className="text-pink-100 text-sm mb-4">Professional consultants and industry specialists</p>
                  <div className="text-pink-300 font-semibold">$249 - $599/hr</div>
                </div>
              </Link>
            </div>
            
            {/* Platform Stats */}
            <div className="grid md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-600">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">$19.77B</div>
                <div className="text-slate-400">Market Size</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">95%</div>
                <div className="text-slate-400">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-slate-400">AI Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">65K+</div>
                <div className="text-slate-400">Community</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}