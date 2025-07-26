import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Calculator, 
  DollarSign, 
  MapPin, 
  MessageSquare,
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
  ShoppingCart
} from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: any;
  price: string;
  savings: string;
  href: string;
  category: 'pre' | 'post' | 'regular' | 'universal';
  popularity: number;
}

const services: ServiceCard[] = [
  // Universal Services (for everyone)
  {
    id: 'digital-assistant',
    title: 'Digital Service Tech Assistant',
    description: '24/7 AI equipment diagnostics. Reduce service calls by 80% with instant troubleshooting.',
    icon: MessageSquare,
    price: '$99/month',
    savings: 'Save $2,400/month',
    href: '/digital-assistant',
    category: 'universal',
    popularity: 95
  },
  {
    id: 'location-analysis',
    title: 'AI Location Intelligence',
    description: 'Demographic analysis, competition mapping, and profitability scoring for any location.',
    icon: MapPin,
    price: '$199',
    savings: 'Avoid $50K mistakes',
    href: '/location-analysis',
    category: 'universal',
    popularity: 89
  },
  {
    id: 'financing-consultation',
    title: 'Commercial Financing Expert',
    description: 'Direct access to Nicholas Kremers for SBA loans, equipment financing, and investment capital.',
    icon: DollarSign,
    price: '$299',
    savings: 'Save 2-4% interest',
    href: '/consulting',
    category: 'universal',
    popularity: 87
  },

  // Pre-Acquisition (want to buy)
  {
    id: 'market-research',
    title: 'Market Research & ROI Calculator',
    description: 'Complete market analysis with 5-year ROI projections and startup cost calculations.',
    icon: Calculator,
    price: '$149',
    savings: 'Validate $500K investment',
    href: '/equipment-calculator',
    category: 'pre',
    popularity: 92
  },
  {
    id: 'site-selection',
    title: 'Site Selection & Due Diligence',
    description: 'Professional site evaluation, lease negotiation support, and zoning compliance review.',
    icon: Building2,
    price: '$399',
    savings: 'Negotiate better deals',
    href: '/laundry-locator',
    category: 'pre',
    popularity: 84
  },

  // Post-Acquisition (just bought)
  {
    id: 'equipment-procurement',
    title: 'Equipment Procurement Network',
    description: 'Best pricing on washers, dryers, and auxiliary equipment with preferred vendor partnerships.',
    icon: ShoppingCart,
    price: '1.5% commission',
    savings: 'Save $15K-25K',
    href: '/equipment-marketplace',
    category: 'post',
    popularity: 91
  },
  {
    id: 'operations-setup',
    title: 'Operations Setup & Management',
    description: 'Complete operational framework including staffing, scheduling, and maintenance protocols.',
    icon: Target,
    price: '$299',
    savings: 'Launch faster',
    href: '/business-templates',
    category: 'post',
    popularity: 86
  },

  // Regular Operations (already own)
  {
    id: 'performance-analytics',
    title: 'Performance Analytics Dashboard',
    description: 'Monthly revenue analysis, operational efficiency review, and growth opportunity identification.',
    icon: BarChart3,
    price: '$99/month',
    savings: 'Increase revenue 15%',
    href: '/analytics-dashboard',
    category: 'regular',
    popularity: 88
  },
  {
    id: 'expansion-planning',
    title: 'Multi-Location Expansion Strategy',
    description: 'Portfolio optimization, acquisition opportunities, and strategic growth planning.',
    icon: TrendingUp,
    price: '$599',
    savings: 'Scale efficiently',
    href: '/expansion-planning',
    category: 'regular',
    popularity: 82
  }
];

const categories = [
  { id: 'all', name: 'All Services', description: 'Complete platform overview' },
  { id: 'universal', name: 'For Everyone', description: 'Essential tools for all owners' },
  { id: 'pre', name: 'Want to Buy', description: 'Pre-acquisition guidance' },
  { id: 'post', name: 'Just Bought', description: 'Post-acquisition setup' },
  { id: 'regular', name: 'Already Own', description: 'Ongoing operations' }
];

export default function UnifiedPlatform() {
  const [activeCategory, setActiveCategory] = useState('all');

  const getFilteredServices = () => {
    if (activeCategory === 'all') return services;
    return services.filter(service => service.category === activeCategory);
  };

  const getCategoryInfo = () => {
    const category = categories.find(cat => cat.id === activeCategory);
    return category || categories[0];
  };

  const getPopularityColor = (popularity: number) => {
    if (popularity >= 90) return 'bg-green-100 text-green-800';
    if (popularity >= 85) return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  const categoryInfo = getCategoryInfo();
  const filteredServices = getFilteredServices();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SEOHead 
        title="Complete Laundromat Business Platform - Pre, Post & Regular Owners | Laundry Guys"
        description="Comprehensive business platform for every stage of laundromat ownership. AI diagnostics, location intelligence, financing, and operational excellence in one unified system."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            The Complete Laundromat Platform
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-6">
            Everything you need for laundromat success - from acquisition research to profitable operations and strategic exit planning
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge className="bg-teal-100 text-teal-800">
              65,000+ Community Members
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              $180M+ Business Value Created
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              96.7% Success Rate
            </Badge>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {categories.map(category => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                variant={activeCategory === category.id ? "default" : "outline"}
                className={`${activeCategory === category.id ? 'bg-teal-600 hover:bg-teal-700' : ''}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              {categoryInfo.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {categoryInfo.description}
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredServices.map(service => {
            const Icon = service.icon;
            return (
              <Card key={service.id} className="hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <Badge className={getPopularityColor(service.popularity)}>
                      {service.popularity}% popular
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                        {service.price}
                      </div>
                      <div className="text-sm text-green-600 font-semibold">
                        {service.savings}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="capitalize">
                        {service.category === 'universal' ? 'Everyone' : service.category.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                  <Link href={service.href}>
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 group-hover:scale-105 transition-transform">
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Success Stories */}
        <Card className="mb-12 bg-gradient-to-r from-green-50 to-teal-50 dark:from-slate-800 dark:to-slate-700">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Platform Success Stories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Mike Thompson</h3>
                <p className="text-sm text-gray-600 mb-2">Pre-Acquisition User</p>
                <p className="text-sm">"Location analysis saved me from a $400K mistake. Found a better location that generates 40% more revenue."</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Sarah Rodriguez</h3>
                <p className="text-sm text-gray-600 mb-2">Digital Service Tech User</p>
                <p className="text-sm">"Reduced service calls from 12/month to 2/month. Saving $2,100 monthly on technician costs."</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">David Chen</h3>
                <p className="text-sm text-gray-600 mb-2">Multi-Location Owner</p>
                <p className="text-sm">"Expanded from 1 to 4 locations using platform guidance. Portfolio now worth $3.2M."</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nicholas Kremers Expert Section */}
        <Card className="mb-12 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Expert Guidance from Nicholas Kremers</h3>
                <p className="text-slate-300 mb-6">
                  25+ years in commercial financing and laundromat operations. Independent consultant with direct lender relationships including Levr, LendingClub, and Lendflow. 96.7% client success rate.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">$50M+ in commercial financing facilitated</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">500+ successful laundromat transactions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Direct SBA and equipment financing relationships</span>
                  </div>
                </div>
                <Link href="/consulting">
                  <Button className="bg-white text-slate-900 hover:bg-slate-100">
                    <Phone className="h-4 w-4 mr-2" />
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-400 mb-2">$299</div>
                <div className="text-slate-300 mb-4">Initial Consultation</div>
                <div className="space-y-1 text-sm text-slate-400">
                  <div>• 1-hour strategic session</div>
                  <div>• Financing options review</div>
                  <div>• Customized action plan</div>
                  <div>• Follow-up support included</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Get Started Section */}
        <Card className="bg-gradient-to-r from-teal-600 to-blue-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Laundromat Business?</h3>
            <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
              Join 65,000+ successful laundromat owners using our platform to maximize profitability and operational efficiency
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <Link href="/digital-assistant" className="flex-1">
                <Button className="w-full bg-white text-teal-600 hover:bg-teal-50 text-lg py-3">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Start with AI Assistant
                </Button>
              </Link>
              <Link href="/owner-journey" className="flex-1">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-teal-600 text-lg py-3">
                  <Target className="h-5 w-5 mr-2" />
                  Follow Owner Journey
                </Button>
              </Link>
              <Link href="/consulting" className="flex-1">
                <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-teal-600 text-lg py-3">
                  <Phone className="h-5 w-5 mr-2" />
                  Expert Consultation
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}