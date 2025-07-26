import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  ShoppingCart,
  Settings,
  Globe,
  Briefcase,
  Award,
  Shield,
  Clock,
  PlayCircle,
  BookOpen,
  Lightbulb
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

interface Solution {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: 'foundation' | 'operations' | 'growth' | 'advanced';
  price: string;
  timeframe: string;
  outcome: string;
  href: string;
  prerequisites?: string[];
  nextSteps?: string[];
}

interface StructuredPath {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  totalValue: string;
  timeframe: string;
  solutions: Solution[];
}

const structuredPaths: StructuredPath[] = [
  {
    id: 'acquisition',
    title: 'Acquisition Path',
    description: 'Complete structured journey from research to ownership',
    icon: Search,
    color: 'from-blue-500 to-cyan-500',
    totalValue: '$8.5M - $12M Business Value',
    timeframe: '6-12 months',
    solutions: [
      {
        id: 'market-research',
        title: 'Market Research & Feasibility',
        description: 'Comprehensive market analysis with demographic data and competition mapping',
        icon: BarChart3,
        category: 'foundation',
        price: '$199',
        timeframe: '3-5 days',
        outcome: 'Market validation report',
        href: '/location-analysis'
      },
      {
        id: 'financial-modeling',
        title: 'Financial Modeling & ROI',
        description: '5-year projections, startup costs, and break-even analysis',
        icon: Calculator,
        category: 'foundation',
        price: '$149',
        timeframe: '2-3 days',
        outcome: 'Complete financial model',
        href: '/equipment-calculator',
        prerequisites: ['Market Research']
      },
      {
        id: 'financing-strategy',
        title: 'Financing & Capital Strategy',
        description: 'SBA loans, equipment financing, and investor capital connections',
        icon: DollarSign,
        category: 'foundation',
        price: '$299',
        timeframe: '1-2 weeks',
        outcome: 'Financing approval',
        href: '/consulting',
        prerequisites: ['Financial Modeling']
      },
      {
        id: 'site-acquisition',
        title: 'Site Selection & Acquisition',
        description: 'Location scouting, due diligence, and lease negotiation',
        icon: Building2,
        category: 'operations',
        price: '$599',
        timeframe: '4-8 weeks',
        outcome: 'Secured location',
        href: '/laundry-locator',
        prerequisites: ['Financing Strategy']
      }
    ]
  },
  {
    id: 'operations',
    title: 'Operations Path',
    description: 'Complete operational setup and optimization system',
    icon: Settings,
    color: 'from-green-500 to-emerald-500',
    totalValue: '$15M - $25M Business Value',
    timeframe: '3-6 months',
    solutions: [
      {
        id: 'equipment-procurement',
        title: 'Equipment Procurement',
        description: 'Best pricing on commercial washers, dryers, and auxiliary equipment',
        icon: ShoppingCart,
        category: 'foundation',
        price: '1.5% commission',
        timeframe: '2-4 weeks',
        outcome: '$15K-25K savings',
        href: '/equipment-marketplace'
      },
      {
        id: 'operational-systems',
        title: 'Operational Systems Setup',
        description: 'Complete procedures, staff training, and management systems',
        icon: Target,
        category: 'operations',
        price: '$399',
        timeframe: '2-3 weeks',
        outcome: 'Operational excellence',
        href: '/business-templates',
        prerequisites: ['Equipment Procurement']
      },
      {
        id: 'digital-service-tech',
        title: 'Digital Service Tech Implementation',
        description: 'AI-powered diagnostics reducing service calls by 80%',
        icon: Wrench,
        category: 'operations',
        price: '$299/month',
        timeframe: 'Ongoing',
        outcome: '$2,400/month savings',
        href: '/digital-assistant',
        prerequisites: ['Operational Systems']
      },
      {
        id: 'marketing-launch',
        title: 'Marketing & Customer Acquisition',
        description: 'Grand opening campaigns and customer retention systems',
        icon: Target,
        category: 'growth',
        price: '$299',
        timeframe: '3-4 weeks',
        outcome: '40% faster customer base',
        href: '/marketing-templates',
        prerequisites: ['Digital Service Tech']
      }
    ]
  },
  {
    id: 'optimization',
    title: 'Optimization Path',
    description: 'Performance analysis and continuous improvement system',
    icon: TrendingUp,
    color: 'from-purple-500 to-pink-500',
    totalValue: '$25M - $50M+ Business Value',
    timeframe: 'Ongoing',
    solutions: [
      {
        id: 'performance-analytics',
        title: 'Performance Analytics Dashboard',
        description: 'Real-time revenue tracking and operational efficiency metrics',
        icon: BarChart3,
        category: 'foundation',
        price: '$199/month',
        timeframe: 'Monthly',
        outcome: '15% revenue increase',
        href: '/analytics-dashboard'
      },
      {
        id: 'automation-systems',
        title: 'Advanced Automation Systems',
        description: 'IoT sensors, automated maintenance, and smart monitoring',
        icon: Zap,
        category: 'advanced',
        price: '$899',
        timeframe: '4-6 weeks',
        outcome: '60% operational efficiency',
        href: '/automation-systems',
        prerequisites: ['Performance Analytics']
      },
      {
        id: 'expansion-strategy',
        title: 'Multi-Location Expansion',
        description: 'Portfolio optimization and strategic growth planning',
        icon: Globe,
        category: 'growth',
        price: '$999',
        timeframe: '6-8 weeks',
        outcome: '2-5x business scaling',
        href: '/expansion-planning',
        prerequisites: ['Automation Systems']
      },
      {
        id: 'exit-strategy',
        title: 'Exit Strategy & Valuation',
        description: 'Business valuation, sale preparation, and buyer matching',
        icon: Star,
        category: 'advanced',
        price: '$1,299',
        timeframe: '8-12 weeks',
        outcome: '3-5x revenue exit value',
        href: '/business-valuation',
        prerequisites: ['Expansion Strategy']
      }
    ]
  }
];

export default function StructuredSolutions() {
  const [activePath, setActivePath] = useState(structuredPaths[0].id);
  const [completedSolutions, setCompletedSolutions] = useState<string[]>([]);

  const currentPath = structuredPaths.find(path => path.id === activePath)!;
  
  const getSolutionStatus = (solution: Solution): 'available' | 'locked' | 'completed' => {
    if (completedSolutions.includes(solution.id)) return 'completed';
    if (!solution.prerequisites || solution.prerequisites.length === 0) return 'available';
    
    const prerequisitesMet = solution.prerequisites.every(prereq => 
      completedSolutions.some(completed => 
        currentPath.solutions.find(s => s.id === completed)?.title === prereq
      )
    );
    
    return prerequisitesMet ? 'available' : 'locked';
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'foundation': return 'bg-blue-100 text-blue-800';
      case 'operations': return 'bg-green-100 text-green-800';
      case 'growth': return 'bg-purple-100 text-purple-800';
      case 'advanced': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgress = () => {
    const total = currentPath.solutions.length;
    const completed = currentPath.solutions.filter(s => completedSolutions.includes(s.id)).length;
    return (completed / total) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="Structured Total Solutions - Complete Laundromat Business Framework | Laundry Guys"
        description="Comprehensive structured approach to laundromat success. Complete solutions organized by acquisition, operations, and optimization paths with clear prerequisites and outcomes."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Structured Total Solutions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-6">
            Complete structured framework with clear paths, prerequisites, and outcomes. Every solution builds on the previous one for maximum success.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge className="bg-teal-100 text-teal-800">
              Structured Approach
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              Clear Prerequisites
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              Guaranteed Outcomes
            </Badge>
          </div>
        </div>

        {/* Path Selection */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {structuredPaths.map(path => {
            const Icon = path.icon;
            const isActive = activePath === path.id;
            
            return (
              <Card 
                key={path.id}
                className={`cursor-pointer transition-all duration-300 ${
                  isActive 
                    ? 'ring-2 ring-teal-500 shadow-lg scale-105' 
                    : 'hover:shadow-lg hover:scale-102'
                }`}
                onClick={() => setActivePath(path.id)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${path.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-center">{path.title}</CardTitle>
                  <CardDescription className="text-center">{path.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Business Value:</span>
                      <span className="font-semibold">{path.totalValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Timeline:</span>
                      <span className="font-semibold">{path.timeframe}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Solutions:</span>
                      <span className="font-semibold">{path.solutions.length} steps</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Current Path Details */}
        <Card className="mb-8 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{currentPath.title}</CardTitle>
                <CardDescription className="text-lg mt-2">{currentPath.description}</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Progress</div>
                <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">{Math.round(getProgress())}%</div>
                <Progress value={getProgress()} className="w-24 mt-2" />
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Solutions Grid */}
        <div className="space-y-6">
          {currentPath.solutions.map((solution, index) => {
            const Icon = solution.icon;
            const status = getSolutionStatus(solution);
            
            return (
              <Card 
                key={solution.id} 
                className={`transition-all duration-300 ${
                  status === 'locked' ? 'opacity-50' : 'hover:shadow-lg'
                } ${status === 'completed' ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : ''}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Step Number & Icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        status === 'completed' 
                          ? 'bg-green-100 dark:bg-green-900' 
                          : status === 'locked' 
                          ? 'bg-gray-100 dark:bg-gray-800' 
                          : 'bg-teal-100 dark:bg-teal-900'
                      }`}>
                        {status === 'completed' ? (
                          <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                        ) : (
                          <Icon className={`h-8 w-8 ${
                            status === 'locked' 
                              ? 'text-gray-400' 
                              : 'text-teal-600 dark:text-teal-400'
                          }`} />
                        )}
                      </div>
                      <div className="text-center mt-2">
                        <Badge variant="outline" className="text-xs">
                          Step {index + 1}
                        </Badge>
                      </div>
                    </div>

                    {/* Solution Content */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {solution.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-3">
                            {solution.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <Badge className={getCategoryColor(solution.category)}>
                              {solution.category}
                            </Badge>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {solution.timeframe}
                            </span>
                            <span className="text-green-600 dark:text-green-400 font-semibold">
                              {solution.outcome}
                            </span>
                          </div>
                        </div>
                        <div className="text-right ml-6">
                          <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                            {solution.price}
                          </div>
                        </div>
                      </div>

                      {/* Prerequisites */}
                      {solution.prerequisites && solution.prerequisites.length > 0 && (
                        <div className="mb-4">
                          <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Prerequisites:
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            {solution.prerequisites.map(prereq => (
                              <Badge key={prereq} variant="outline" className="text-xs">
                                {prereq}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {status === 'completed' && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                          {status === 'locked' && (
                            <Badge variant="outline" className="text-gray-500">
                              Prerequisites Required
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex gap-3">
                          {status === 'available' && (
                            <>
                              <Button variant="outline" size="sm">
                                <BookOpen className="h-4 w-4 mr-2" />
                                Learn More
                              </Button>
                              <Link href={solution.href}>
                                <Button 
                                  className="bg-teal-600 hover:bg-teal-700"
                                  onClick={() => setCompletedSolutions(prev => [...prev, solution.id])}
                                >
                                  <PlayCircle className="h-4 w-4 mr-2" />
                                  Start Now
                                </Button>
                              </Link>
                            </>
                          )}
                          {status === 'completed' && (
                            <Button variant="outline" size="sm">
                              <ArrowRight className="h-4 w-4 mr-2" />
                              Next Step
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Expert Guidance */}
        <Card className="mt-12 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Expert Guidance Throughout Your Journey</h3>
                <p className="text-slate-300 mb-6">
                  Nicholas Kremers provides personal guidance at every step. 25+ years experience, $50M+ in financing, and 96.7% success rate with structured approach.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Structured path customization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Progress review and optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Direct financing relationships</span>
                  </div>
                </div>
                <Link href="/consulting">
                  <Button className="bg-white text-slate-900 hover:bg-slate-100">
                    <Phone className="h-4 w-4 mr-2" />
                    Schedule Strategic Session ($299)
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-teal-400">96.7%</div>
                    <div className="text-sm text-slate-400">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">$50M+</div>
                    <div className="text-sm text-slate-400">Financing Facilitated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">500+</div>
                    <div className="text-sm text-slate-400">Successful Projects</div>
                  </div>
                  <div className="text-center">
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