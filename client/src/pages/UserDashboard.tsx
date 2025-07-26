import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/useAuth';
import { SEOHead } from '@/components/SEOHead';
import { Link } from 'wouter';
import { 
  User, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Bell, 
  Settings, 
  Star,
  CheckCircle,
  ArrowRight,
  Target,
  Users,
  Briefcase
} from 'lucide-react';

export default function UserDashboard() {
  const { user } = useAuth();

  const businessJourneySteps = [
    { id: 1, name: 'Market Research', completed: true, current: false },
    { id: 2, name: 'Location Analysis', completed: true, current: false },
    { id: 3, name: 'Financing Setup', completed: false, current: true },
    { id: 4, name: 'Equipment Selection', completed: false, current: false },
    { id: 5, name: 'Business Launch', completed: false, current: false },
    { id: 6, name: 'Operations Optimization', completed: false, current: false },
    { id: 7, name: 'Scale & Growth', completed: false, current: false },
    { id: 8, name: 'Exit Strategy', completed: false, current: false }
  ];

  const completedSteps = businessJourneySteps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / businessJourneySteps.length) * 100;

  const recentActivity = [
    { 
      id: 1, 
      action: 'Location Analysis Completed', 
      location: 'Downtown Seattle', 
      score: 87, 
      date: '2 hours ago' 
    },
    { 
      id: 2, 
      action: 'Consultation Booked', 
      consultant: 'Nicholas Kremers', 
      date: 'Tomorrow 2:00 PM' 
    },
    { 
      id: 3, 
      action: 'Equipment Inquiry', 
      equipment: 'Speed Queen Front Load Washer', 
      date: '1 day ago' 
    }
  ];

  const quickActions = [
    { 
      title: 'Book Consultation', 
      description: 'Schedule with Nicholas Kremers', 
      href: '/consulting',
      icon: Calendar,
      urgent: true 
    },
    { 
      title: 'Analyze Location', 
      description: 'AI-powered market analysis', 
      href: '/location-analysis',
      icon: Target,
      urgent: false 
    },
    { 
      title: 'Browse Equipment', 
      description: 'Commercial laundry equipment', 
      href: '/equipment',
      icon: Briefcase,
      urgent: false 
    },
    { 
      title: 'Success Journey', 
      description: 'Continue your business path', 
      href: '/optimal-flow',
      icon: TrendingUp,
      urgent: false 
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <SEOHead seo={{
        title: "Dashboard | Laundry Guys - Your Laundromat Business Command Center",
        description: "Track your laundromat business journey with expert guidance from Nicholas Kremers. Access location analysis, equipment marketplace, and professional consulting.",
        keywords: "laundromat dashboard, business progress, Nicholas Kremers, commercial laundry, business journey"
      }} />
      
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user?.email?.split('@')[0] || 'Professional'}!
            </h1>
            <p className="text-gray-600 mt-1">
              Continue building your laundromat empire with expert guidance
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </div>
        </div>

        {/* Business Journey Progress */}
        <Card className="border-teal-200 bg-gradient-to-r from-teal-50 to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-teal-600" />
              Your Business Success Journey
            </CardTitle>
            <div className="flex items-center gap-4">
              <Progress value={progressPercentage} className="flex-1" />
              <Badge variant="secondary">
                {completedSteps}/8 Steps Complete
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {businessJourneySteps.slice(0, 4).map((step) => (
                <div key={step.id} className="flex items-center gap-2">
                  {step.completed ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : step.current ? (
                    <div className="w-4 h-4 border-2 border-teal-500 rounded-full bg-teal-100" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                  )}
                  <span className={`text-sm ${
                    step.completed ? 'text-green-600 font-medium' :
                    step.current ? 'text-teal-600 font-medium' :
                    'text-gray-500'
                  }`}>
                    {step.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-teal-100">
              <Link href="/optimal-flow">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  Continue Journey
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <p className="text-sm text-gray-600">
                  Fast access to your most important tools
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Card className={`cursor-pointer transition-all hover:shadow-md ${
                        action.urgent ? 'border-orange-200 bg-orange-50' : 'hover:border-teal-200'
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${
                              action.urgent ? 'bg-orange-100' : 'bg-teal-100'
                            }`}>
                              <action.icon className={`w-5 h-5 ${
                                action.urgent ? 'text-orange-600' : 'text-teal-600'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium">{action.title}</h3>
                              <p className="text-sm text-gray-600 mt-1">
                                {action.description}
                              </p>
                              {action.urgent && (
                                <Badge variant="destructive" className="mt-2 text-xs">
                                  Recommended
                                </Badge>
                              )}
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50">
                      <div className="w-2 h-2 bg-teal-500 rounded-full" />
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-gray-600">
                          {activity.location && `Location: ${activity.location}`}
                          {activity.consultant && `Consultant: ${activity.consultant}`}
                          {activity.equipment && `Equipment: ${activity.equipment}`}
                          {activity.score && ` • Score: ${activity.score}/100`}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">{activity.date}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Performance Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Business Score</span>
                  <Badge variant="secondary">87/100</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Locations Analyzed</span>
                  <Badge variant="outline">3</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Consultations</span>
                  <Badge variant="outline">1 Booked</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Equipment Saved</span>
                  <Badge variant="outline">12 Items</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Expert Guidance */}
            <Card className="border-teal-200 bg-teal-50">
              <CardHeader>
                <CardTitle className="text-teal-700">Expert Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-medium text-teal-700">Nicholas Kremers</p>
                    <p className="text-sm text-teal-600">Commercial Financing Expert</p>
                  </div>
                </div>
                <p className="text-sm text-teal-700 mb-4">
                  "Based on your progress, I recommend focusing on financing setup next. 
                  This will unlock better equipment opportunities."
                </p>
                <Link href="/consulting">
                  <Button size="sm" className="w-full bg-teal-600 hover:bg-teal-700">
                    Book Consultation ($399)
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Community
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-blue-600">65.1K</div>
                  <p className="text-sm text-gray-600">Active Members</p>
                  <p className="text-xs text-gray-500">
                    Join our Facebook group for daily insights and networking
                  </p>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    Join Community
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}