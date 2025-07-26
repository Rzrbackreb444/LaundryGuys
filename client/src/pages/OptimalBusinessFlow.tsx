import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin,
  DollarSign,
  Wrench,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Clock,
  Users,
  Target,
  Zap,
  Award,
  TrendingUp,
  Shield,
  BookOpen,
  Building2,
  Calculator,
  FileText,
  Handshake,
  Settings,
  MessageSquare,
  Star
} from "lucide-react";
import { Link } from "wouter";

interface FlowStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  estimatedTime: string;
  value: string;
  dependencies: string[];
  outcomes: string[];
  nextSteps: string[];
  route: string;
}

const businessFlow: FlowStep[] = [
  {
    id: 'market-analysis',
    title: 'Elite Market Intelligence',
    description: 'Professional demographic analysis using Larry Larsen PEP methodology with real Census data',
    icon: MapPin,
    status: 'available',
    estimatedTime: '2-4 hours',
    value: '$1,299',
    dependencies: [],
    outcomes: [
      '47-point demographic risk analysis',
      '3D neighborhood visualization',
      'Competition density mapping',
      'Revenue projection models'
    ],
    nextSteps: ['funding-strategy', 'equipment-planning'],
    route: '/location-analysis'
  },
  {
    id: 'funding-strategy',
    title: 'Multi-Tier Financing Network',
    description: 'Access to 50+ lenders through Levr.ai, LendingClub, and Lendflow partnerships',
    icon: DollarSign,
    status: 'available',
    estimatedTime: '1-3 days',
    value: 'Up to 3% commission',
    dependencies: ['market-analysis'],
    outcomes: [
      'Pre-qualified loan amounts',
      'Optimal interest rate matching',
      'Equipment-specific financing',
      'Working capital solutions'
    ],
    nextSteps: ['equipment-planning', 'business-setup'],
    route: '/consulting'
  },
  {
    id: 'equipment-planning',
    title: 'USA Equipment Sourcing',
    description: 'AAdvantage Laundry Systems partnership for Made in USA commercial equipment',
    icon: Wrench,
    status: 'locked',
    estimatedTime: '3-5 days',
    value: '1.5% commission',
    dependencies: ['market-analysis', 'funding-strategy'],
    outcomes: [
      'Custom equipment configurations',
      'ROI calculations per machine',
      'Installation coordination',
      'Warranty and service setup'
    ],
    nextSteps: ['business-setup', 'operations-training'],
    route: '/equipment'
  },
  {
    id: 'business-setup',
    title: 'Professional Business Systems',
    description: 'Complete legal, operational, and financial framework establishment',
    icon: FileText,
    status: 'locked',
    estimatedTime: '2-4 weeks',
    value: '$299-$2,999',
    dependencies: ['funding-strategy'],
    outcomes: [
      'LLC/Corporation formation',
      'Commercial lease negotiation',
      'Insurance and permits',
      'Accounting system setup'
    ],
    nextSteps: ['operations-training', 'marketing-systems'],
    route: '/professional-documents'
  },
  {
    id: 'operations-training',
    title: 'ServiceTech AI Operations',
    description: '24/7 AI-powered equipment diagnostics and maintenance optimization',
    icon: Settings,
    status: 'locked',
    estimatedTime: 'Ongoing',
    value: '$99-$399/month',
    dependencies: ['equipment-planning'],
    outcomes: [
      'Predictive maintenance alerts',
      'Real-time equipment monitoring',
      'Energy usage optimization',
      'Customer experience tracking'
    ],
    nextSteps: ['marketing-systems', 'growth-optimization'],
    route: '/servicetech-ai'
  },
  {
    id: 'marketing-systems',
    title: 'Customer Acquisition Strategy',
    description: 'Local marketing systems and community engagement programs',
    icon: Users,
    status: 'locked',
    estimatedTime: '1-2 weeks',
    value: '$499-$1,999',
    dependencies: ['business-setup'],
    outcomes: [
      'Grand opening campaign',
      'Loyalty program setup',
      'Social media automation',
      'Community partnerships'
    ],
    nextSteps: ['growth-optimization'],
    route: '/ai-consulting-pro'
  },
  {
    id: 'growth-optimization',
    title: 'Performance Analytics & Scaling',
    description: 'Advanced business intelligence and expansion planning',
    icon: TrendingUp,
    status: 'locked',
    estimatedTime: 'Ongoing',
    value: '$199-$999/month',
    dependencies: ['operations-training', 'marketing-systems'],
    outcomes: [
      'Real-time revenue tracking',
      'Customer behavior analysis',
      'Expansion opportunity identification',
      'Portfolio optimization'
    ],
    nextSteps: ['exit-strategy'],
    route: '/innovation-lab'
  },
  {
    id: 'exit-strategy',
    title: 'Portfolio Management & Exit',
    description: 'Business valuation, portfolio expansion, and strategic exit planning',
    icon: Award,
    status: 'locked',
    estimatedTime: '3-7 years',
    value: '1-2% of sale',
    dependencies: ['growth-optimization'],
    outcomes: [
      'Business valuation analysis',
      'Multiple location strategy',
      'Investment portfolio management',
      'Strategic buyer connections'
    ],
    nextSteps: [],
    route: '/consulting'
  }
];

export default function OptimalBusinessFlow() {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [userProgress, setUserProgress] = useState<Record<string, 'locked' | 'available' | 'in-progress' | 'completed'>>({
    'market-analysis': 'available',
    'funding-strategy': 'available',
    'equipment-planning': 'locked',
    'business-setup': 'locked',
    'operations-training': 'locked',
    'marketing-systems': 'locked',
    'growth-optimization': 'locked',
    'exit-strategy': 'locked'
  });

  const calculateOverallProgress = () => {
    const completed = Object.values(userProgress).filter(status => status === 'completed').length;
    return (completed / businessFlow.length) * 100;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'available': return 'bg-teal-500';
      default: return 'bg-gray-300';
    }
  };

  const canAccessStep = (step: FlowStep) => {
    if (step.dependencies.length === 0) return true;
    return step.dependencies.every(dep => userProgress[dep] === 'completed');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Helmet>
        <title>Optimal Business Flow - Complete Laundromat Success Journey | Laundry Guys</title>
        <meta name="description" content="Follow the proven step-by-step business journey from market analysis to profitable exit. Comprehensive laundromat business ecosystem with 50+ years of industry expertise." />
      </Helmet>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge variant="secondary" className="text-teal-600 bg-teal-50 dark:bg-teal-900/20">
            Complete Business Ecosystem
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Optimal Laundromat Success Flow
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Follow our proven 8-step journey from market analysis to profitable exit. 
            This isn't just software – it's your complete business partner.
          </p>
          
          {/* Overall Progress */}
          <div className="max-w-md mx-auto space-y-2">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>Your Journey Progress</span>
              <span>{Math.round(calculateOverallProgress())}% Complete</span>
            </div>
            <Progress value={calculateOverallProgress()} className="h-3" />
          </div>
        </div>

        {/* Business Flow Visualization */}
        <div className="space-y-6">
          {businessFlow.map((step, index) => {
            const Icon = step.icon;
            const isSelected = selectedStep === step.id;
            const stepStatus = userProgress[step.id];
            const isAccessible = canAccessStep(step);

            return (
              <Card 
                key={step.id}
                className={`transition-all duration-300 hover:shadow-lg cursor-pointer ${
                  isSelected ? 'ring-2 ring-teal-500 shadow-lg' : ''
                } ${!isAccessible ? 'opacity-60' : ''}`}
                onClick={() => setSelectedStep(isSelected ? null : step.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${getStatusColor(stepStatus)}`}>
                          {stepStatus === 'completed' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <span className="text-sm font-bold">{index + 1}</span>
                          )}
                        </div>
                        <div>
                          <CardTitle className="text-xl">{step.title}</CardTitle>
                          <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                        </div>
                      </div>
                      <Icon className="w-8 h-8 text-teal-600" />
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-teal-600">{step.value}</div>
                        <div className="text-sm text-gray-500">{step.estimatedTime}</div>
                      </div>
                      <Badge variant={stepStatus === 'available' ? 'default' : 'secondary'}>
                        {stepStatus.charAt(0).toUpperCase() + stepStatus.slice(1).replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                {isSelected && (
                  <CardContent className="space-y-6 border-t bg-slate-50 dark:bg-slate-800/50">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Outcomes */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Target className="w-4 h-4 mr-2 text-teal-600" />
                          Expected Outcomes
                        </h4>
                        <ul className="space-y-2">
                          {step.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Next Steps */}
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <ArrowRight className="w-4 h-4 mr-2 text-teal-600" />
                          Unlocks Next Steps
                        </h4>
                        {step.nextSteps.length > 0 ? (
                          <ul className="space-y-2">
                            {step.nextSteps.map((nextStep, i) => {
                              const nextStepData = businessFlow.find(s => s.id === nextStep);
                              return (
                                <li key={i} className="flex items-center">
                                  <Zap className="w-4 h-4 text-yellow-500 mr-2" />
                                  <span className="text-sm text-gray-700 dark:text-gray-300">
                                    {nextStepData?.title}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        ) : (
                          <p className="text-sm text-gray-500">Final step - Portfolio complete!</p>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center pt-4 border-t">
                      <Button 
                        asChild 
                        className="bg-teal-600 hover:bg-teal-700"
                        disabled={!isAccessible}
                      >
                        <Link href={step.route}>
                          {stepStatus === 'completed' ? 'Review & Optimize' : 'Start This Step'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Success Metrics */}
        <Card className="bg-gradient-to-r from-teal-500 to-blue-600 text-white">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Ecosystem Success Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold">$68.5M</div>
                <div className="text-teal-100">Total Revenue Potential</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-teal-100">Years Industry Expertise</div>
              </div>
              <div>
                <div className="text-3xl font-bold">96.7%</div>
                <div className="text-teal-100">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold">65.1K</div>
                <div className="text-teal-100">Community Members</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Direct Access Tools */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Direct Tool Access</CardTitle>
            <p className="text-center text-gray-600 dark:text-gray-400">
              Need something specific? Access individual tools directly while maintaining your progress in the success journey.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/equipment">
                  <Wrench className="w-6 h-6 mb-2" />
                  Browse Equipment
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/parts-marketplace">
                  <Settings className="w-6 h-6 mb-2" />
                  Parts Department
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/laundry-locator">
                  <Building2 className="w-6 h-6 mb-2" />
                  Real Estate Finder
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/location-analysis">
                  <MapPin className="w-6 h-6 mb-2" />
                  Market Analysis
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/consulting">
                  <MessageSquare className="w-6 h-6 mb-2" />
                  Expert Consulting
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-20 flex flex-col">
                <Link href="/professional-documents">
                  <FileText className="w-6 h-6 mb-2" />
                  Business Documents
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Value Proposition */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Beyond SaaS - Your Complete Business Partner
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Follow the guided success journey above for optimal results, or access individual tools directly. 
            Everything integrates seamlessly - your progress and data flows between all services for maximum value.
          </p>
          
          <div className="flex justify-center space-x-4 pt-6">
            <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700">
              <Link href="/dashboard">
                Access Your Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/consulting">
                Schedule Expert Consultation
                <MessageSquare className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}