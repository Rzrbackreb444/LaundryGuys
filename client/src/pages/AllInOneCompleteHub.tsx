import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  MessageSquare, 
  Search, 
  Calculator, 
  DollarSign, 
  MapPin, 
  Building2,
  TrendingUp,
  Target,
  Wrench,
  Brain,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Phone,
  FileText,
  BarChart3,
  Zap,
  ShoppingCart,
  Settings,
  Globe,
  Briefcase,
  Award,
  Shield,
  Clock,
  PlayCircle,
  Lightbulb,
  Eye,
  ThumbsUp,
  BookOpen,
  Send,
  Filter,
  Plus
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";
import { useAuth } from "@/hooks/useAuth";

interface HubSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  metrics: { label: string; value: string; }[];
  quickActions: { title: string; href: string; icon: any; }[];
  liveData: string;
}

const hubSections: HubSection[] = [
  {
    id: 'ai-diagnostics',
    title: 'AI Diagnostics & Support',
    description: '24/7 intelligent equipment troubleshooting and business guidance',
    icon: MessageSquare,
    color: 'from-teal-500 to-cyan-500',
    metrics: [
      { label: 'Service Call Reduction', value: '80%' },
      { label: 'Response Time', value: '<1 min' },
      { label: 'Accuracy Rate', value: '96.7%' }
    ],
    quickActions: [
      { title: 'Ask AI Assistant', href: '/digital-assistant', icon: MessageSquare },
      { title: 'Equipment Diagnostics', href: '/equipment-diagnostics-pro', icon: Wrench },
      { title: 'Business Guidance', href: '/ai-consulting-pro', icon: Brain }
    ],
    liveData: '2,847 issues resolved this month'
  },
  {
    id: 'community-network',
    title: 'Community & Knowledge Network',
    description: '65,000+ successful owners sharing strategies and solutions',
    icon: Users,
    color: 'from-blue-500 to-indigo-500',
    metrics: [
      { label: 'Active Members', value: '65,127' },
      { label: 'Success Stories', value: '2,340' },
      { label: 'Problem Solution Rate', value: '94.7%' }
    ],
    quickActions: [
      { title: 'Browse Forum', href: '/community-forum', icon: Users },
      { title: 'Success Stories', href: '/community-forum', icon: Star },
      { title: 'Ask Community', href: '/community-forum', icon: MessageSquare }
    ],
    liveData: '147 new discussions today'
  },
  {
    id: 'financing-network',
    title: 'Financing & Capital Network',
    description: 'Direct access to SBA loans, equipment financing, and expert guidance',
    icon: DollarSign,
    color: 'from-green-500 to-emerald-500',
    metrics: [
      { label: 'Financing Facilitated', value: '$50M+' },
      { label: 'Approval Rate', value: '87%' },
      { label: 'Expert Success Rate', value: '96.7%' }
    ],
    quickActions: [
      { title: 'Expert Consultation', href: '/consulting', icon: Phone },
      { title: 'SBA Loan Guide', href: '/sba-loans', icon: FileText },
      { title: 'Equipment Financing', href: '/equipment-financing', icon: Calculator }
    ],
    liveData: '$3.2M in loans approved this week'
  },
  {
    id: 'marketplace-ecosystem',
    title: 'Equipment & Real Estate Marketplace',
    description: 'Comprehensive marketplace with FREE listings and escrow protection',
    icon: ShoppingCart,
    color: 'from-purple-500 to-pink-500',
    metrics: [
      { label: 'Active Listings', value: '4,267' },
      { label: 'Successful Sales', value: '1,890' },
      { label: 'Savings vs Retail', value: '25%' }
    ],
    quickActions: [
      { title: 'Browse Equipment', href: '/equipment-marketplace', icon: ShoppingCart },
      { title: 'Laundromats for Sale', href: '/laundry-locator', icon: Building2 },
      { title: 'List Your Equipment', href: '/list-equipment', icon: Plus }
    ],
    liveData: '67 new listings this week'
  },
  {
    id: 'intelligence-analytics',
    title: 'Location Intelligence & Analytics',
    description: 'Advanced demographic analysis and business performance tracking',
    icon: MapPin,
    color: 'from-orange-500 to-red-500',
    metrics: [
      { label: 'Locations Analyzed', value: '12,450' },
      { label: 'Success Prediction Rate', value: '91%' },
      { label: 'ROI Accuracy', value: '94%' }
    ],
    quickActions: [
      { title: 'Analyze Location', href: '/location-analysis', icon: MapPin },
      { title: 'Market Research', href: '/market-research', icon: BarChart3 },
      { title: 'Performance Dashboard', href: '/analytics-dashboard', icon: TrendingUp }
    ],
    liveData: '89 locations analyzed today'
  },
  {
    id: 'business-systems',
    title: 'Business Systems & Operations',
    description: 'Complete operational frameworks and business automation',
    icon: Settings,
    color: 'from-indigo-500 to-purple-500',
    metrics: [
      { label: 'Operational Templates', value: '47' },
      { label: 'Automation Systems', value: '23' },
      { label: 'Efficiency Gains', value: '60%' }
    ],
    quickActions: [
      { title: 'Business Templates', href: '/business-templates', icon: FileText },
      { title: 'Automation Systems', href: '/automation-systems', icon: Zap },
      { title: 'Operational Guide', href: '/operations-guide', icon: BookOpen }
    ],
    liveData: '156 businesses optimized this month'
  }
];

export default function AllInOneCompleteHub() {
  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="All-in-One Complete Business Hub - Total Laundromat Solutions | Laundry Guys"
        description="Complete immersive business platform: AI diagnostics, 65K+ community, expert financing, equipment marketplace, location intelligence, and operational systems - everything integrated."
      />
      
      {/* Optimal Flow Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Complete Business Hub
            </h1>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto mb-8">
              Everything you need. Optimal flow. Zero confusion.
            </p>
            
            {/* Immediate Action Buttons */}
            <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
              <Link href="/digital-assistant">
                <Button className="h-24 w-full bg-gradient-to-br from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-lg font-semibold">
                  <MessageSquare className="h-8 w-8 mb-2" />
                  <div>AI Help Now</div>
                </Button>
              </Link>
              <Link href="/consulting">
                <Button className="h-24 w-full bg-gradient-to-br from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-lg font-semibold">
                  <Phone className="h-8 w-8 mb-2" />
                  <div>Expert Call</div>
                </Button>
              </Link>
              <Link href="/equipment-marketplace">
                <Button className="h-24 w-full bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-lg font-semibold">
                  <ShoppingCart className="h-8 w-8 mb-2" />
                  <div>Buy Equipment</div>
                </Button>
              </Link>
              <Link href="/community-forum">
                <Button className="h-24 w-full bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg font-semibold">
                  <Users className="h-8 w-8 mb-2" />
                  <div>Join 65K+ Owners</div>
                </Button>
              </Link>
            </div>
            
            {/* Quick Search */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Ask anything or search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-16 text-xl bg-slate-800/50 border-slate-600 text-white"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Optimal Flow Paths */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Path 1: Start Here */}
          <Card className="bg-gradient-to-br from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 border-2 border-teal-500">
            <CardHeader>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">New to Laundromats?</CardTitle>
                <CardDescription className="text-lg">Start your journey right</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/location-analysis">
                <Button className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-lg">
                  <MapPin className="h-5 w-5 mr-3" />
                  Analyze Locations ($299)
                </Button>
              </Link>
              <Link href="/consulting">
                <Button className="w-full h-14 bg-green-600 hover:bg-green-700 text-lg">
                  <Phone className="h-5 w-5 mr-3" />
                  Expert Guidance ($299)
                </Button>
              </Link>
              <Link href="/community-forum">
                <Button variant="outline" className="w-full h-14 text-lg">
                  <Users className="h-5 w-5 mr-3" />
                  Learn from 65K+ Owners
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Path 2: Current Owners */}
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-slate-800 dark:to-slate-700 border-2 border-green-500">
            <CardHeader>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Current Owner?</CardTitle>
                <CardDescription className="text-lg">Optimize operations</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/digital-assistant">
                <Button className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-lg">
                  <MessageSquare className="h-5 w-5 mr-3" />
                  AI Equipment Help (Free)
                </Button>
              </Link>
              <Link href="/equipment-marketplace">
                <Button className="w-full h-14 bg-purple-600 hover:bg-purple-700 text-lg">
                  <ShoppingCart className="h-5 w-5 mr-3" />
                  Buy/Sell Equipment
                </Button>
              </Link>
              <Link href="/analytics-dashboard">
                <Button variant="outline" className="w-full h-14 text-lg">
                  <BarChart3 className="h-5 w-5 mr-3" />
                  Performance Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Path 3: Expanding */}
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-700 border-2 border-purple-500">
            <CardHeader>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Ready to Expand?</CardTitle>
                <CardDescription className="text-lg">Scale your business</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/laundry-locator">
                <Button className="w-full h-14 bg-orange-600 hover:bg-orange-700 text-lg">
                  <Building2 className="h-5 w-5 mr-3" />
                  Find Laundromats for Sale
                </Button>
              </Link>
              <Link href="/consulting">
                <Button className="w-full h-14 bg-green-600 hover:bg-green-700 text-lg">
                  <DollarSign className="h-5 w-5 mr-3" />
                  Expansion Financing
                </Button>
              </Link>
              <Link href="/business-valuation">
                <Button variant="outline" className="w-full h-14 text-lg">
                  <Calculator className="h-5 w-5 mr-3" />
                  Business Valuation
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Live Success Metrics */}
        <Card className="mb-8 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardContent className="p-8">
            <h3 className="text-3xl font-bold text-center mb-8">Platform Performance</h3>
            <div className="grid md:grid-cols-5 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-teal-400 mb-2">65,127</div>
                <div className="text-slate-300">Active Members</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">$180M+</div>
                <div className="text-slate-300">Business Value Created</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">2,847</div>
                <div className="text-slate-300">Problems Solved This Month</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">96.7%</div>
                <div className="text-slate-300">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-400 mb-2">4.2hrs</div>
                <div className="text-slate-300">Avg Response Time</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nicholas Kremers - Direct Access */}
        <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Need Direct Expert Help?</h3>
            <p className="text-xl text-green-100 mb-6">
              Nicholas Kremers: 25+ years, $50M+ financed, 96.7% success rate
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/consulting">
                <Button className="bg-white text-green-600 hover:bg-green-50 h-16 px-8 text-lg font-semibold">
                  <Phone className="h-6 w-6 mr-3" />
                  Book Expert Call ($299)
                </Button>
              </Link>
              <Link href="/digital-assistant">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 h-16 px-8 text-lg font-semibold">
                  <MessageSquare className="h-6 w-6 mr-3" />
                  Try AI Assistant (Free)
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}