import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  Send
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";
import { useAuth } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: any;
  action: () => void;
  category: 'immediate' | 'planning' | 'operational';
}

interface UserType {
  id: 'pre' | 'post' | 'regular';
  title: string;
  description: string;
  icon: any;
  color: string;
  urgentActions: string[];
  keyMetrics: { label: string; value: string; }[];
}

const userTypes: UserType[] = [
  {
    id: 'pre',
    title: 'Want to Buy a Laundromat',
    description: 'Research, financing, and acquisition guidance',
    icon: Search,
    color: 'from-blue-500 to-cyan-500',
    urgentActions: [
      'Market research and location analysis',
      'Financing options and SBA loan preparation',
      'Site selection and due diligence',
      'Business plan development'
    ],
    keyMetrics: [
      { label: 'Average Investment', value: '$200K-500K' },
      { label: 'ROI Timeline', value: '3-5 years' },
      { label: 'Success Rate', value: '89%' }
    ]
  },
  {
    id: 'post',
    title: 'Just Bought a Laundromat',
    description: 'Setup, operations, and optimization',
    icon: Building2,
    color: 'from-green-500 to-emerald-500',
    urgentActions: [
      'Equipment procurement and installation',
      'Operational procedures setup',
      'Staff hiring and training',
      'Marketing and grand opening'
    ],
    keyMetrics: [
      { label: 'Setup Timeline', value: '30-60 days' },
      { label: 'Break-even', value: '6-12 months' },
      { label: 'First Year Revenue', value: '$150K-300K' }
    ]
  },
  {
    id: 'regular',
    title: 'Already Own Laundromats',
    description: 'Optimization, expansion, and exit planning',
    icon: TrendingUp,
    color: 'from-purple-500 to-pink-500',
    urgentActions: [
      'Performance analysis and optimization',
      'Expansion planning and acquisition',
      'Advanced automation implementation',
      'Exit strategy and business valuation'
    ],
    keyMetrics: [
      { label: 'Avg Profit Margin', value: '25-35%' },
      { label: 'Expansion ROI', value: '40-60%' },
      { label: 'Business Value', value: '3-5x Revenue' }
    ]
  }
];

export default function ImmersiveHub() {
  const [selectedUserType, setSelectedUserType] = useState<'pre' | 'post' | 'regular' | null>(null);
  const [quickQuestion, setQuickQuestion] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{id: string, type: 'user' | 'assistant', content: string}>>([]);
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  const quickAnswerMutation = useMutation({
    mutationFn: async (question: string) => {
      return apiRequest('POST', '/api/quick-answer', { question, userType: selectedUserType });
    },
    onSuccess: (data: any) => {
      setChatMessages(prev => [
        ...prev,
        { id: Date.now().toString(), type: 'user', content: quickQuestion },
        { id: (Date.now() + 1).toString(), type: 'assistant', content: data.answer || 'I can help you with that specific question.' }
      ]);
      setQuickQuestion('');
    },
    onError: () => {
      toast({
        title: "Unable to get answer",
        description: "Please try again or contact support",
        variant: "destructive"
      });
    }
  });

  const handleQuickAnswer = () => {
    if (!quickQuestion.trim()) return;
    quickAnswerMutation.mutate(quickQuestion);
  };

  const getQuickActionsForType = (type: 'pre' | 'post' | 'regular'): QuickAction[] => {
    const baseActions = {
      pre: [
        {
          id: 'location-analysis',
          title: 'Analyze Location',
          description: 'Get demographic analysis and profitability score',
          icon: MapPin,
          action: () => window.location.href = '/location-analysis',
          category: 'immediate' as const
        },
        {
          id: 'roi-calculator',
          title: 'Calculate ROI',
          description: 'Project 5-year returns and startup costs',
          icon: Calculator,
          action: () => window.location.href = '/equipment-calculator',
          category: 'planning' as const
        },
        {
          id: 'financing-consultation',
          title: 'Get Financing',
          description: 'Connect with Nicholas Kremers for SBA loans',
          icon: DollarSign,
          action: () => window.location.href = '/consulting',
          category: 'immediate' as const
        }
      ],
      post: [
        {
          id: 'equipment-marketplace',
          title: 'Buy Equipment',
          description: 'Get best pricing on washers and dryers',
          icon: ShoppingCart,
          action: () => window.location.href = '/equipment-marketplace',
          category: 'immediate' as const
        },
        {
          id: 'operations-setup',
          title: 'Setup Operations',
          description: 'Complete operational framework and procedures',
          icon: Settings,
          action: () => window.location.href = '/business-templates',
          category: 'operational' as const
        },
        {
          id: 'digital-service-tech',
          title: 'Install Service Tech',
          description: 'AI diagnostics to reduce service calls 80%',
          icon: Wrench,
          action: () => window.location.href = '/digital-assistant',
          category: 'operational' as const
        }
      ],
      regular: [
        {
          id: 'performance-analytics',
          title: 'Analyze Performance',
          description: 'Revenue optimization and efficiency review',
          icon: BarChart3,
          action: () => window.location.href = '/analytics-dashboard',
          category: 'operational' as const
        },
        {
          id: 'expansion-planning',
          title: 'Plan Expansion',
          description: 'Multi-location growth and acquisition strategy',
          icon: TrendingUp,
          action: () => window.location.href = '/expansion-planning',
          category: 'planning' as const
        },
        {
          id: 'business-valuation',
          title: 'Value Business',
          description: 'Exit strategy and sale preparation',
          icon: Star,
          action: () => window.location.href = '/business-valuation',
          category: 'planning' as const
        }
      ]
    };
    return baseActions[type];
  };

  if (!selectedUserType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <SimpleSEOHead 
          title="All-in-One Laundromat Business Hub - Total Solutions | Laundry Guys"
          description="Complete immersive business hub with total solutions. AI diagnostics, financing, operations, community forum - everything laundromat owners need in one platform."
        />
        
        <div className="container mx-auto px-4 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              All-in-One Laundromat
              <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent"> Business Hub</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto mb-8">
              Complete immersive platform with total solutions: AI diagnostics, 65K+ community, expert financing, equipment marketplace, location intelligence, and structured business guidance - everything in one hub.
            </p>
            
            {/* Quick Access Hub */}
            <div className="grid md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-8">
              <Link href="/digital-assistant">
                <Button className="h-20 w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 flex flex-col items-center gap-2">
                  <MessageSquare className="h-6 w-6" />
                  <span>AI Assistant</span>
                </Button>
              </Link>
              <Link href="/community-forum">
                <Button className="h-20 w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 flex flex-col items-center gap-2">
                  <Users className="h-6 w-6" />
                  <span>65K+ Community</span>
                </Button>
              </Link>
              <Link href="/consulting">
                <Button className="h-20 w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 flex flex-col items-center gap-2">
                  <Phone className="h-6 w-6" />
                  <span>Expert Financing</span>
                </Button>
              </Link>
              <Link href="/equipment-marketplace">
                <Button className="h-20 w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 flex flex-col items-center gap-2">
                  <ShoppingCart className="h-6 w-6" />
                  <span>Equipment Hub</span>
                </Button>
              </Link>
            </div>
            <div className="flex justify-center gap-6 flex-wrap">
              <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2">
                65,000+ Community Members
              </Badge>
              <Badge className="bg-blue-100 text-blue-800 text-lg px-4 py-2">
                $180M+ Business Value Created
              </Badge>
              <Badge className="bg-purple-100 text-purple-800 text-lg px-4 py-2">
                96.7% Success Rate
              </Badge>
            </div>
          </div>

          {/* User Type Selection */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {userTypes.map(userType => {
              const Icon = userType.icon;
              return (
                <Card 
                  key={userType.id}
                  className="hover:scale-105 transition-all duration-300 cursor-pointer border-2 hover:border-teal-400 bg-slate-800 border-slate-600"
                  onClick={() => setSelectedUserType(userType.id)}
                >
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${userType.color} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-center text-white">{userType.title}</CardTitle>
                    <CardDescription className="text-center text-slate-300">{userType.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <h4 className="font-semibold text-white">Urgent Actions:</h4>
                      {userType.urgentActions.map((action, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                          {action}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {userType.keyMetrics.map((metric, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-slate-400">{metric.label}</span>
                          <span className="text-white font-semibold">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                    <Button className={`w-full mt-6 bg-gradient-to-r ${userType.color} hover:opacity-90`}>
                      Start Your Journey
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* All-in-One Features Grid */}
          <Card className="bg-slate-800 border-slate-600 mb-12">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-white">Total Solutions Platform</CardTitle>
              <CardDescription className="text-center text-slate-300">
                Immersive business ecosystem - everything connected, everything works together
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
                <div className="text-center">
                  <MessageSquare className="h-10 w-10 text-teal-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">AI Assistant</h3>
                  <p className="text-xs text-slate-400">24/7 diagnostics</p>
                </div>
                <div className="text-center">
                  <Users className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">Community</h3>
                  <p className="text-xs text-slate-400">65K+ owners</p>
                </div>
                <div className="text-center">
                  <DollarSign className="h-10 w-10 text-green-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">Financing</h3>
                  <p className="text-xs text-slate-400">Expert guidance</p>
                </div>
                <div className="text-center">
                  <ShoppingCart className="h-10 w-10 text-purple-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">Equipment</h3>
                  <p className="text-xs text-slate-400">Best pricing</p>
                </div>
                <div className="text-center">
                  <MapPin className="h-10 w-10 text-orange-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">Location Intel</h3>
                  <p className="text-xs text-slate-400">Site analysis</p>
                </div>
                <div className="text-center">
                  <BarChart3 className="h-10 w-10 text-pink-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-1 text-sm">Analytics</h3>
                  <p className="text-xs text-slate-400">Performance</p>
                </div>
              </div>
              
              <div className="text-center mt-8">
                <h4 className="text-lg font-semibold text-white mb-3">Integrated Workflow Example:</h4>
                <div className="flex items-center justify-center gap-3 text-sm text-slate-300 flex-wrap">
                  <span className="bg-slate-700 px-3 py-1 rounded">Location Analysis</span>
                  <ArrowRight className="h-4 w-4" />
                  <span className="bg-slate-700 px-3 py-1 rounded">Community Discussion</span>
                  <ArrowRight className="h-4 w-4" />
                  <span className="bg-slate-700 px-3 py-1 rounded">Expert Financing</span>
                  <ArrowRight className="h-4 w-4" />
                  <span className="bg-slate-700 px-3 py-1 rounded">Equipment Purchase</span>
                  <ArrowRight className="h-4 w-4" />
                  <span className="bg-slate-700 px-3 py-1 rounded">AI Support</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expert Consultation */}
          <Card className="bg-gradient-to-r from-teal-600 to-blue-600 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-3xl font-bold mb-4">Expert Guidance Available</h3>
              <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
                Nicholas Kremers - 25+ years experience, $50M+ in commercial financing, 96.7% success rate
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto">
                <Button className="bg-white text-teal-600 hover:bg-teal-50 text-lg py-3 px-6">
                  <Phone className="h-5 w-5 mr-2" />
                  Schedule Consultation ($299)
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 text-lg py-3 px-6">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Quick Question (Free)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Selected User Type Dashboard
  const currentUserType = userTypes.find(ut => ut.id === selectedUserType)!;
  const quickActions = getQuickActionsForType(selectedUserType);
  const Icon = currentUserType.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title={`${currentUserType.title} - Complete Solutions Hub | Laundry Guys`}
        description={`Comprehensive solutions for ${currentUserType.title.toLowerCase()}. ${currentUserType.description} with expert guidance and proven systems.`}
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentUserType.color} flex items-center justify-center`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{currentUserType.title}</h1>
              <p className="text-gray-600 dark:text-gray-300">{currentUserType.description}</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setSelectedUserType(null)}
            className="hidden md:flex"
          >
            Change Path
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {currentUserType.keyMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{metric.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Immediate Actions</CardTitle>
            <CardDescription>Take these steps to move forward quickly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {quickActions.map(action => {
                const ActionIcon = action.icon;
                return (
                  <Button
                    key={action.id}
                    onClick={action.action}
                    className="h-auto p-6 flex flex-col items-center gap-3 bg-white dark:bg-slate-800 border-2 hover:border-teal-400 text-gray-900 dark:text-white hover:text-teal-600"
                    variant="outline"
                  >
                    <ActionIcon className="h-8 w-8" />
                    <div className="text-center">
                      <div className="font-semibold">{action.title}</div>
                      <div className="text-sm opacity-70">{action.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Q&A */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Question Assistant</CardTitle>
            <CardDescription>Get instant answers to your specific questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 mb-4">
              <Input
                value={quickQuestion}
                onChange={(e) => setQuickQuestion(e.target.value)}
                placeholder="Ask anything about your laundromat journey..."
                onKeyPress={(e) => e.key === 'Enter' && handleQuickAnswer()}
                disabled={quickAnswerMutation.isPending}
              />
              <Button 
                onClick={handleQuickAnswer}
                disabled={!quickQuestion.trim() || quickAnswerMutation.isPending}
                className="bg-teal-600 hover:bg-teal-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            {chatMessages.length > 0 && (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {chatMessages.map(message => (
                  <div
                    key={message.id}
                    className={`p-3 rounded-lg ${
                      message.type === 'user' 
                        ? 'bg-teal-100 dark:bg-teal-900 ml-8' 
                        : 'bg-gray-100 dark:bg-gray-800 mr-8'
                    }`}
                  >
                    <div className="text-sm font-semibold mb-1">
                      {message.type === 'user' ? 'You' : 'Assistant'}
                    </div>
                    <div>{message.content}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Urgent Actions Checklist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Action Plan</CardTitle>
            <CardDescription>Complete these critical steps in order</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentUserType.urgentActions.map((action, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{action}</div>
                  </div>
                  <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                    Start
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expert Consultation CTA */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Need Personal Guidance?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Schedule a consultation with Nicholas Kremers for personalized guidance specific to your situation and goals.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link href="/consulting">
                <Button className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-3">
                  <Phone className="h-5 w-5 mr-2" />
                  Schedule Consultation ($299)
                </Button>
              </Link>
              <Link href="/digital-assistant">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 text-lg px-8 py-3">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Try AI Assistant
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}