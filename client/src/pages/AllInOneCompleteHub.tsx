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
      
      {/* Header with Live Dashboard */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              All-in-One Complete Hub
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-6">
              Total solutions platform - AI, community, financing, marketplace, intelligence, and operations all working together
            </p>
            
            {/* Live Stats Bar */}
            <div className="grid md:grid-cols-5 gap-4 max-w-5xl mx-auto">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-teal-400">65,127</div>
                <div className="text-xs text-slate-400">Active Members</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-400">$180M+</div>
                <div className="text-xs text-slate-400">Business Value</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-400">2,847</div>
                <div className="text-xs text-slate-400">Issues Solved</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-400">4,267</div>
                <div className="text-xs text-slate-400">Marketplace Items</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-2xl font-bold text-orange-400">96.7%</div>
                <div className="text-xs text-slate-400">Success Rate</div>
              </div>
            </div>
          </div>
          
          {/* Quick Universal Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Search anything: equipment issues, financing options, locations, community posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg bg-slate-800/50 border-slate-600 text-white"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Hub Sections Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {hubSections.map(section => {
            const Icon = section.icon;
            
            return (
              <Card key={section.id} className="hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${section.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{section.title}</CardTitle>
                        <CardDescription>{section.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      <Eye className="h-3 w-3 mr-1" />
                      Live
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Live Data Banner */}
                  <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-lg p-3 mb-4">
                    <div className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                      🔴 LIVE: {section.liveData}
                    </div>
                  </div>
                  
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {section.metrics.map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">{metric.value}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Quick Actions:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {section.quickActions.map((action, index) => {
                        const ActionIcon = action.icon;
                        return (
                          <Link key={index} href={action.href}>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full h-auto p-2 flex flex-col items-center gap-1 text-xs hover:bg-teal-50"
                            >
                              <ActionIcon className="h-4 w-4" />
                              {action.title}
                            </Button>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Integration Workflow */}
        <Card className="mb-8 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Complete Integration Workflow</CardTitle>
            <CardDescription className="text-center">
              See how all platform components work together for maximum success
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-3 text-sm flex-wrap">
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow">
                <Search className="h-4 w-4 text-blue-500" />
                <span>Research Location</span>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow">
                <Users className="h-4 w-4 text-green-500" />
                <span>Ask Community</span>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow">
                <DollarSign className="h-4 w-4 text-purple-500" />
                <span>Get Financing</span>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow">
                <ShoppingCart className="h-4 w-4 text-orange-500" />
                <span>Buy Equipment</span>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
              <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow">
                <MessageSquare className="h-4 w-4 text-teal-500" />
                <span>AI Support</span>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Every component is connected and shares data to provide seamless business growth
              </p>
              <Button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700">
                <PlayCircle className="h-4 w-4 mr-2" />
                Start Your Complete Journey
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Expert Access */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Nicholas Kremers - Platform Expert</h3>
                <p className="text-slate-300 mb-6">
                  25+ years experience, $50M+ financing facilitated, 96.7% success rate. Direct access to the architect of this complete platform ecosystem.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Complete platform guidance and optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Direct financing relationships and SBA expertise</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Multi-tier lending network access</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/consulting">
                    <Button className="bg-white text-slate-900 hover:bg-slate-100">
                      <Phone className="h-4 w-4 mr-2" />
                      Expert Consultation ($299)
                    </Button>
                  </Link>
                  <Link href="/digital-assistant">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      AI Assistant (Free)
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="text-center">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-3xl font-bold text-teal-400">$50M+</div>
                    <div className="text-sm text-slate-400">Financing Facilitated</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-400">500+</div>
                    <div className="text-sm text-slate-400">Successful Projects</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-400">96.7%</div>
                    <div className="text-sm text-slate-400">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-400">25+</div>
                    <div className="text-sm text-slate-400">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}