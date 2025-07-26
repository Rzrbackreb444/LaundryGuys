import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin,
  DollarSign,
  Wrench,
  Settings,
  FileText,
  Building2,
  Zap,
  TrendingUp,
  Star,
  Clock,
  ArrowRight,
  ExternalLink,
  Users,
  Calculator,
  Search
} from "lucide-react";
import { Link } from "wouter";

const individualTools = [
  {
    id: 'equipment-browse',
    title: 'Equipment Marketplace',
    description: 'Browse commercial laundry equipment with Made in USA focus',
    icon: Wrench,
    route: '/equipment',
    pricing: 'Free to Browse',
    commission: '1.5% on sales',
    category: 'Equipment',
    standalone: true,
    whiteLabel: true,
    features: [
      'AAdvantage Laundry Systems partnership',
      'Commercial washers $45K-$85K',
      'Stack dryers $12K-$25K',
      'Financing options available'
    ]
  },
  {
    id: 'parts-department',
    title: 'Parts Department',
    description: 'OEM parts marketplace with 24/7 service network',
    icon: Settings,
    route: '/parts-marketplace',
    pricing: 'Direct Access',
    commission: 'Market pricing',
    category: 'Service',
    standalone: true,
    whiteLabel: true,
    features: [
      'OEM parts availability',
      '24/7 service network',
      'Emergency repair support',
      'Maintenance scheduling'
    ]
  },
  {
    id: 'real-estate-finder',
    title: 'Real Estate Finder',
    description: 'Discover existing laundromats and prime locations',
    icon: Building2,
    route: '/laundry-locator',
    pricing: 'Free',
    commission: 'N/A',
    category: 'Location',
    standalone: true,
    whiteLabel: true,
    features: [
      'Google Places integration',
      'Live business data',
      'Location mapping',
      'Contact information'
    ]
  },
  {
    id: 'market-analysis',
    title: 'Market Analysis Pro',
    description: '47-point demographic analysis with 3D visualization',
    icon: MapPin,
    route: '/location-analysis',
    pricing: '$1,299',
    commission: 'Per analysis',
    category: 'Analytics',
    standalone: true,
    whiteLabel: true,
    features: [
      'Larry Larsen PEP methodology',
      'Real Census Bureau data',
      '3D neighborhood visualization',
      'Competition density mapping'
    ]
  },
  {
    id: 'funding-network',
    title: 'Multi-Tier Funding',
    description: 'Access 50+ lenders through premium partnerships',
    icon: DollarSign,
    route: '/consulting',
    pricing: 'Commission Only',
    commission: 'Up to 3%',
    category: 'Financing',
    standalone: true,
    whiteLabel: true,
    features: [
      'Levr.ai partnership (50+ lenders)',
      'LendingClub developer API',
      'Lendflow network access',
      'Automated qualification'
    ]
  },
  {
    id: 'servicetech-ai',
    title: 'ServiceTech AI',
    description: '24/7 equipment monitoring and diagnostics',
    icon: Zap,
    route: '/servicetech-ai',
    pricing: '$99-399/month',
    commission: 'Subscription',
    category: 'Operations',
    standalone: true,
    whiteLabel: true,
    features: [
      'Real-time equipment monitoring',
      'Predictive maintenance alerts',
      'Energy usage optimization',
      'Customer experience tracking'
    ]
  },
  {
    id: 'business-documents',
    title: 'Business Systems',
    description: 'Professional templates and legal frameworks',
    icon: FileText,
    route: '/professional-documents',
    pricing: '$299-2,999',
    commission: 'Per download',
    category: 'Legal',
    standalone: true,
    whiteLabel: true,
    features: [
      'LLC/Corporation templates',
      'Commercial lease guides',
      'Insurance frameworks',
      'Operational procedures'
    ]
  },
  {
    id: 'growth-analytics',
    title: 'Growth Analytics',
    description: 'Performance tracking and expansion planning',
    icon: TrendingUp,
    route: '/innovation-lab',
    pricing: '$199-999/month',
    commission: 'Subscription',
    category: 'Analytics',
    standalone: true,
    whiteLabel: true,
    features: [
      'Real-time revenue tracking',
      'Customer behavior analysis',
      'Expansion opportunities',
      'Portfolio optimization'
    ]
  },
  {
    id: 'expert-consulting',
    title: 'Expert Consulting',
    description: 'Nicholas Kremers - 50+ years industry expertise',
    icon: Users,
    route: '/consulting',
    pricing: '$399/hour',
    commission: 'Direct',
    category: 'Consulting',
    standalone: true,
    whiteLabel: false,
    features: [
      '96.7% success rate',
      '<1 hour response time',
      'Multi-tier lending expertise',
      'Business acquisition guidance'
    ]
  }
];

const categories = ['All', 'Equipment', 'Analytics', 'Financing', 'Operations', 'Legal', 'Service', 'Location', 'Consulting'];

export default function ToolsMarketplace() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Helmet>
        <title>Tools Marketplace - Individual Business Tools | Laundry Guys</title>
        <meta name="description" content="Access individual laundromat business tools separately or as part of the complete ecosystem. Equipment, funding, analytics, and more - all white label ready." />
      </Helmet>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge variant="secondary" className="text-teal-600 bg-teal-50 dark:bg-teal-900/20">
            Individual Tool Access
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Tools Marketplace
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Access each business tool individually or as part of the complete ecosystem. 
            Perfect for white labeling or focused solutions.
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button asChild variant="outline">
              <Link href="/optimal-flow">
                <ArrowRight className="w-4 h-4 mr-2" />
                View Complete Success Journey
              </Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">
                Dashboard Overview
              </Link>
            </Button>
          </div>
        </div>

        {/* Access Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-teal-500 to-blue-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="w-6 h-6 mr-2" />
                Bundled Ecosystem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Follow the complete 8-step success journey with integrated value chain 
                and progressive unlocking for maximum business value.
              </p>
              <Button asChild variant="secondary" className="bg-white text-teal-600">
                <Link href="/optimal-flow">
                  Start Success Journey
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-600">
                <ExternalLink className="w-6 h-6 mr-2" />
                Individual Tools
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Access specific tools directly for focused solutions. 
                Perfect for white labeling or when you need just one service.
              </p>
              <Button variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                Browse Tools Below
                <Search className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Tools Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Individual Business Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {individualTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card 
                  key={tool.id}
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  asChild
                >
                  <Link href={tool.route}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {tool.category}
                        </Badge>
                        {tool.whiteLabel && (
                          <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
                            White Label
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="flex items-center text-lg">
                        <Icon className="w-6 h-6 mr-3 text-teal-600" />
                        {tool.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {tool.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Pricing:</span>
                          <span className="font-medium text-teal-600">{tool.pricing}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Commission:</span>
                          <span className="font-medium">{tool.commission}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Key Features:</p>
                        <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                          {tool.features.slice(0, 3).map((feature, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-teal-600 mr-1">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-teal-600 font-medium">
                          {tool.standalone ? 'Standalone Ready' : 'Ecosystem Only'}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>

        {/* White Label Information */}
        <Card className="bg-slate-50 dark:bg-slate-800">
          <CardHeader>
            <CardTitle className="text-center">White Label & Integration Options</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Most tools are white label ready and can be integrated into your existing platform. 
              Each tool maintains its data integrity and can function independently while offering 
              seamless integration with the complete ecosystem when desired.
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Standalone Access</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Each tool functions independently with its own authentication and data management
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Ecosystem Integration</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Seamless data flow between tools when used as part of the complete journey
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">White Label Ready</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Customizable branding and integration options for partners and resellers
                </p>
              </div>
            </div>
            <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700">
              <Link href="/contact">
                Discuss White Label Partnership
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}