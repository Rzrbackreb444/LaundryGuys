import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AuthStatus from "@/components/AuthStatus";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  FileText, 
  Building2,
  Users,
  Target,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Star,
  Zap,
  Brain,
  Settings,
  BookOpen,
  Calculator,
  Phone
} from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";

export default function Dashboard() {
  const [activeProjects] = useState([
    {
      id: 1,
      name: "Downtown Location Analysis",
      type: "Location Study",
      progress: 75,
      status: "In Progress",
      dueDate: "Jan 30, 2025",
      priority: "High"
    },
    {
      id: 2,
      name: "SBA Loan Application",
      type: "Funding",
      progress: 45,
      status: "Pending Documents",
      dueDate: "Feb 15, 2025",
      priority: "Medium"
    },
    {
      id: 3,
      name: "Equipment Package Quote",
      type: "Equipment",
      progress: 90,
      status: "Final Review",
      dueDate: "Feb 5, 2025",
      priority: "High"
    }
  ]);

  const businessMetrics = [
    {
      title: "Projected ROI",
      value: "28.5%",
      change: "+2.3%",
      trend: "up",
      icon: <TrendingUp className="h-4 w-4" />
    },
    {
      title: "Total Investment",
      value: "$485,000",
      change: "Updated",
      trend: "neutral",
      icon: <DollarSign className="h-4 w-4" />
    },
    {
      title: "Break-even Month",
      value: "Month 18",
      change: "-2 months",
      trend: "up",
      icon: <BarChart3 className="h-4 w-4" />
    },
    {
      title: "Market Score",
      value: "8.7/10",
      change: "Excellent",
      trend: "up",
      icon: <Target className="h-4 w-4" />
    }
  ];

  const quickActions = [
    {
      title: "New Location Analysis",
      description: "Get demographic analysis in 3 minutes",
      icon: <MapPin className="h-5 w-5" />,
      href: "/location-analysis",
      color: "bg-teal-500"
    },
    {
      title: "Apply for Funding",
      description: "Multi-tier lending network access",
      icon: <DollarSign className="h-5 w-5" />,
      href: "/funding",
      color: "bg-green-500"
    },
    {
      title: "Equipment Calculator",
      description: "Configure your equipment package",
      icon: <Calculator className="h-5 w-5" />,
      href: "/equipment-calculator",
      color: "bg-blue-500"
    },
    {
      title: "Book Consultation",
      description: "50+ years expertise consultation",
      icon: <Phone className="h-5 w-5" />,
      href: "/consultation",
      color: "bg-purple-500"
    }
  ];

  const recentDocuments = [
    { name: "Market Analysis Report", type: "PDF", date: "Jan 22, 2025", status: "Complete" },
    { name: "Financial Projections", type: "Excel", date: "Jan 20, 2025", status: "Updated" },
    { name: "Equipment Specifications", type: "PDF", date: "Jan 18, 2025", status: "Draft" },
    { name: "Site Selection Checklist", type: "PDF", date: "Jan 15, 2025", status: "Complete" }
  ];

  return (
    <>
      <SEOHead 
        title="Business Dashboard | Laundry Guys"
        description="Your comprehensive laundromat business command center. Track projects, analyze metrics, and manage your complete business journey."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Business Dashboard</h1>
                <p className="text-gray-600 mt-1">Your comprehensive laundromat business command center</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-green-600 border-green-200">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Active Projects: {activeProjects.length}
                </Badge>
                <Button size="sm" variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {businessMetrics.map((metric, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {metric.title}
                  </CardTitle>
                  <div className="text-gray-400">
                    {metric.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">
                    {metric.value}
                  </div>
                  <div className={`text-xs flex items-center mt-1 ${
                    metric.trend === 'up' ? 'text-green-600' : 
                    metric.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {metric.trend === 'up' && <TrendingUp className="h-3 w-3 mr-1" />}
                    {metric.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Active Projects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Active Projects
                  </CardTitle>
                  <CardDescription>
                    Track your ongoing business development projects
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activeProjects.map((project) => (
                      <div key={project.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-gray-900">{project.name}</h4>
                            <p className="text-sm text-gray-600">{project.type}</p>
                          </div>
                          <Badge 
                            variant={project.priority === 'High' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {project.priority}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{project.progress}%</span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Due: {project.dueDate}</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {project.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Projects
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>
                    Jump into key business development tools
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quickActions.map((action, index) => (
                      <Link key={index} href={action.href}>
                        <Card className="cursor-pointer hover:shadow-md transition-shadow border-l-4" style={{borderLeftColor: action.color.replace('bg-', '#')}}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className={`${action.color} p-2 rounded-lg text-white`}>
                                {action.icon}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 mb-1">
                                  {action.title}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {action.description}
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-gray-400" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Recent Documents */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Recent Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                            <p className="text-xs text-gray-500">{doc.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {doc.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-3 text-teal-600">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Document Library
                  </Button>
                </CardContent>
              </Card>

              {/* Business Health Score */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Business Health Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-green-600 mb-1">87/100</div>
                    <div className="flex items-center justify-center gap-1 text-yellow-400 mb-2">
                      {[1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                      <Star className="h-4 w-4" />
                    </div>
                    <p className="text-sm text-gray-600">Excellent Business Readiness</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Market Analysis</span>
                      <div className="flex items-center gap-2">
                        <Progress value={95} className="w-16 h-2" />
                        <span className="text-xs font-medium">95%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Financial Planning</span>
                      <div className="flex items-center gap-2">
                        <Progress value={85} className="w-16 h-2" />
                        <span className="text-xs font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Equipment Selection</span>
                      <div className="flex items-center gap-2">
                        <Progress value={78} className="w-16 h-2" />
                        <span className="text-xs font-medium">78%</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full mt-4">
                    View Detailed Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}