import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  DollarSign, 
  Users, 
  FileText, 
  ShoppingCart, 
  TrendingUp,
  Clock,
  CheckCircle,
  Star,
  CreditCard,
  ArrowRight,
  Target,
  Settings,
  Wrench,
  Zap,
  Building2
} from "lucide-react";
import { Link } from "wouter";

export default function UserDashboard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Welcome Header */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Welcome back, {user?.firstName || 'Laundry Professional'}!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Your complete business ecosystem - not just software, but your success partner
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-teal-600">
                Elite Member
              </Badge>
              <Button variant="outline" asChild>
                <Link href="/profile">Manage Profile</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Optimal Business Flow CTA */}
        <Card className="bg-gradient-to-r from-teal-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Your Business Success Journey</h2>
                <p className="text-teal-100 mb-4">
                  Follow our proven 8-step ecosystem from market analysis to profitable exit. 
                  Or access individual tools directly - everything integrates seamlessly.
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Guided Journey
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    Direct Tools
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    White Label Ready
                  </div>
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <Button asChild variant="secondary" size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
                  <Link href="/optimal-flow">
                    Success Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-teal-600">
                  <Link href="/tools-marketplace">
                    Browse All Tools
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Analyses Run</CardTitle>
              <MapPin className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
              <DollarSign className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,299</div>
              <p className="text-xs text-muted-foreground">Platform services</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">96.7%</div>
              <p className="text-xs text-muted-foreground">AI recommendations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <FileText className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Access Paths */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-teal-500 to-blue-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-6 h-6 mr-2" />
                Complete Success Journey
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Follow our proven 8-step ecosystem with progressive unlocking and integrated value chain.
              </p>
              <Button asChild variant="secondary" className="bg-white text-teal-600">
                <Link href="/optimal-flow">
                  Start Journey
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 dark:border-orange-800">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-600">
                <Settings className="w-6 h-6 mr-2" />
                Individual Tools Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Access specific tools directly. Perfect for focused solutions or white labeling.
              </p>
              <Button asChild variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50">
                <Link href="/tools-marketplace">
                  Browse Tools
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Tool Access */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Quick Tool Access
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/equipment">
                <div className="text-2xl mb-1">🏭</div>
                <span className="text-xs font-medium">Equipment</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/parts-marketplace">
                <div className="text-2xl mb-1">🛠️</div>
                <span className="text-xs font-medium">Parts</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/laundry-locator">
                <div className="text-2xl mb-1">🏢</div>
                <span className="text-xs font-medium">Real Estate</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/location-analysis">
                <div className="text-2xl mb-1">📊</div>
                <span className="text-xs font-medium">Analysis</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/consulting">
                <div className="text-2xl mb-1">💰</div>
                <span className="text-xs font-medium">Funding</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/servicetech-ai">
                <div className="text-2xl mb-1">🔧</div>
                <span className="text-xs font-medium">ServiceTech</span>
              </Link>
            </Button>

            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/professional-documents">
                <div className="text-2xl mb-1">📋</div>
                <span className="text-xs font-medium">Documents</span>
              </Link>
            </Button>

            <Button asChild variant="outline" className="h-20 flex flex-col hover:shadow-lg transition-shadow">
              <Link href="/innovation-lab">
                <div className="text-2xl mb-1">⚡</div>
                <span className="text-xs font-medium">Analytics</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Main Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Elite Location Analysis */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-teal-600" />
                  <CardTitle>Elite Location Analysis</CardTitle>
                </div>
                <Badge className="bg-teal-100 text-teal-800">Premium</Badge>
              </div>
              <CardDescription>
                AI-powered demographic analysis with real Census Bureau data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Analysis Credits</span>
                <span className="font-medium">8 remaining</span>
              </div>
              <Progress value={65} className="h-2" />
              <div className="flex gap-2">
                <Button asChild className="flex-1">
                  <Link href="/location-analysis">Run Analysis</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/purchases">Buy Credits</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Consulting Pro */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-teal-600" />
                  <CardTitle>AI Consulting Pro</CardTitle>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Elite</Badge>
              </div>
              <CardDescription>
                Advanced AI consulting with 50+ years methodology
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm">99% Success Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-green-500" />
                <span className="text-sm">&lt; 1 hour response</span>
              </div>
              <Button asChild className="w-full">
                <Link href="/ai-consulting-pro">Access Consulting</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Equipment Marketplace */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-6 w-6 text-teal-600" />
                <CardTitle>Equipment Marketplace</CardTitle>
              </div>
              <CardDescription>
                Premium equipment sourcing with USA-made focus
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Washer-Extractors</span>
                  <span className="font-medium">$45K - $85K</span>
                </div>
                <div className="flex justify-between">
                  <span>Stack Dryers</span>
                  <span className="font-medium">$12K - $25K</span>
                </div>
              </div>
              <Button asChild className="w-full">
                <Link href="/equipment">Browse Equipment</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Parts & Service */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-teal-600" />
                <CardTitle>Parts & Service Hub</CardTitle>
              </div>
              <CardDescription>
                Authentic parts marketplace and service directory
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>OEM Parts Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>24/7 Service Network</span>
                </div>
              </div>
              <Button asChild className="w-full">
                <Link href="/parts-marketplace">Browse Parts</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest platform interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <MapPin className="h-5 w-5 text-teal-600" />
                <div className="flex-1">
                  <p className="font-medium">Location Analysis Completed</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Downtown Portland, OR - Score: 8.7/10</p>
                </div>
                <span className="text-sm text-gray-500">2 hours ago</span>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <FileText className="h-5 w-5 text-teal-600" />
                <div className="flex-1">
                  <p className="font-medium">Document Downloaded</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Comprehensive Business Plan Template</p>
                </div>
                <span className="text-sm text-gray-500">1 day ago</span>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                <Users className="h-5 w-5 text-teal-600" />
                <div className="flex-1">
                  <p className="font-medium">Consulting Session Booked</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Elite Partnership Pro - Nicholas Kremers</p>
                </div>
                <span className="text-sm text-gray-500">3 days ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}