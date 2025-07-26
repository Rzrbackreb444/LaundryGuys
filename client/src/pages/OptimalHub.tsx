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
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
              <Link href="/digital-assistant">
                <Button className="w-full h-16 bg-teal-600 hover:bg-teal-700 text-lg font-medium">
                  <MessageSquare className="h-5 w-5 mr-3" />
                  Get AI Help Now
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
        
        {/* User Paths */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
            Choose Your Path
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* New Owners */}
            <Card className="border-2 border-teal-200 hover:border-teal-400 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">New to Laundromats</h3>
                <p className="text-slate-600 mb-8">Start with location analysis and expert guidance</p>
                
                <div className="space-y-3">
                  <Link href="/location-analysis">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700">
                      <MapPin className="h-4 w-4 mr-2" />
                      Analyze Locations
                    </Button>
                  </Link>
                  <Link href="/consulting">
                    <Button variant="outline" className="w-full">
                      <Phone className="h-4 w-4 mr-2" />
                      Expert Consultation
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Current Owners */}
            <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Settings className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Current Owners</h3>
                <p className="text-slate-600 mb-8">Optimize operations and solve problems</p>
                
                <div className="space-y-3">
                  <Link href="/digital-assistant">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      AI Equipment Help
                    </Button>
                  </Link>
                  <Link href="/equipment-marketplace">
                    <Button variant="outline" className="w-full">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Buy/Sell Equipment
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Expanding */}
            <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Ready to Expand</h3>
                <p className="text-slate-600 mb-8">Scale your laundromat business</p>
                
                <div className="space-y-3">
                  <Link href="/laundry-locator">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      <Building2 className="h-4 w-4 mr-2" />
                      Find Laundromats
                    </Button>
                  </Link>
                  <Link href="/consulting">
                    <Button variant="outline" className="w-full">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Expansion Financing
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="bg-slate-50 rounded-2xl p-12 mb-20">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12 text-slate-900">Platform Performance</h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-teal-600 mb-2">65,127</div>
                <div className="text-slate-600">Active Members</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">$180M+</div>
                <div className="text-slate-600">Business Value</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">96.7%</div>
                <div className="text-slate-600">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">2,847</div>
                <div className="text-slate-600">Issues Solved</div>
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