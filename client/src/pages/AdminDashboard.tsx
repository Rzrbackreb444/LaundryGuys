import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminNavigation } from "@/components/AdminNavigation";
import { 
  Database, 
  Zap, 
  FileText, 
  Settings, 
  BarChart3, 
  Users, 
  Building2, 
  DollarSign,
  TrendingUp,
  Activity,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  Eye
} from "lucide-react";

export default function AdminDashboard() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  // Quick stats queries
  const { data: dashboardStats } = useQuery({
    queryKey: ["/api/admin/dashboard-stats"],
    retry: false,
  });

  const adminTools = [
    {
      id: "database",
      name: "Database Manager",
      description: "Manage tables, add data, run queries",
      icon: Database,
      color: "bg-blue-600",
      features: ["Table Management", "Data Import/Export", "Query Builder", "AI Data Generation"]
    },
    {
      id: "ai-assistant",
      name: "AI Assistant",
      description: "Generate content, populate data, automate tasks",
      icon: Zap,
      color: "bg-purple-600",
      features: ["Content Generation", "Data Population", "Task Automation", "Smart Suggestions"]
    },
    {
      id: "content-manager",
      name: "Content Manager",
      description: "Edit pages, manage content, update settings",
      icon: FileText,
      color: "bg-green-600",
      features: ["Page Editor", "Media Library", "SEO Management", "Content Templates"]
    },
    {
      id: "settings",
      name: "Platform Settings",
      description: "Configure platform, manage users, system settings",
      icon: Settings,
      color: "bg-gray-600",
      features: ["User Management", "System Config", "API Settings", "Security Settings"]
    }
  ];

  const quickActions = [
    { name: "Add New Partner", icon: Users, action: () => {}, color: "bg-teal-600" },
    { name: "Create Listing", icon: Building2, action: () => {}, color: "bg-blue-600" },
    { name: "Add Equipment", icon: Settings, action: () => {}, color: "bg-purple-600" },
    { name: "Generate Content", icon: Zap, action: () => {}, color: "bg-green-600" },
  ];

  const recentActivity = [
    { action: "New equipment added", type: "Equipment", time: "2 hours ago", user: "Admin" },
    { action: "Partnership created", type: "Affiliate", time: "4 hours ago", user: "Admin" },
    { action: "Listing published", type: "Marketplace", time: "6 hours ago", user: "Admin" },
    { action: "Content updated", type: "Content", time: "1 day ago", user: "Admin" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900">
      <AdminNavigation />
      
      <div className="md:ml-64 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-300 mt-2">WordPress-style control for your LaundryGuys Network</p>
            </div>
            
            <div className="flex gap-2">
              <Button className="bg-teal-600 hover:bg-teal-700" data-testid="button-add-content">
                <Plus className="w-4 h-4 mr-2" />
                Quick Add
              </Button>
              <Button variant="outline" className="border-slate-600 text-gray-300" data-testid="button-view-site">
                <Eye className="w-4 h-4 mr-2" />
                View Site
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Users</CardTitle>
                <Users className="h-4 w-4 text-teal-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-total-users">1,247</div>
                <p className="text-xs text-gray-400">+12% from last month</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Active Listings</CardTitle>
                <Building2 className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-active-listings">89</div>
                <p className="text-xs text-gray-400">+5 this week</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-revenue">$47,291</div>
                <p className="text-xs text-gray-400">+23% from last month</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Active Partners</CardTitle>
                <Activity className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-active-partners">24</div>
                <p className="text-xs text-gray-400">All verified</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Admin Tools */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">WordPress-Style Admin Tools</CardTitle>
                  <CardDescription className="text-gray-300">
                    Manage everything with ease - just like WordPress
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {adminTools.map((tool) => (
                    <Card key={tool.id} className="bg-slate-700/50 border-slate-600 hover:bg-slate-700/70 transition-colors cursor-pointer"
                          onClick={() => setSelectedTool(tool.id)}
                          data-testid={`admin-tool-${tool.id}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${tool.color}`}>
                            <tool.icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-sm text-white">{tool.name}</CardTitle>
                            <CardDescription className="text-xs text-gray-400">
                              {tool.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-wrap gap-1">
                          {tool.features.slice(0, 2).map((feature) => (
                            <Badge key={feature} variant="secondary" className="text-xs bg-slate-600 text-gray-300">
                              {feature}
                            </Badge>
                          ))}
                          {tool.features.length > 2 && (
                            <Badge variant="secondary" className="text-xs bg-slate-600 text-gray-300">
                              +{tool.features.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                  <CardDescription className="text-gray-300">
                    Common tasks at your fingertips
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {quickActions.map((action) => (
                      <Button
                        key={action.name}
                        variant="outline"
                        className="h-20 flex-col gap-2 border-slate-600 text-gray-300 hover:bg-slate-700"
                        onClick={action.action}
                        data-testid={`quick-action-${action.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className={`p-2 rounded-lg ${action.color}`}>
                          <action.icon className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-xs text-center">{action.name}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30">
                      <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white" data-testid={`activity-${index}`}>{activity.action}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs bg-slate-600 text-gray-300">
                            {activity.type}
                          </Badge>
                          <span className="text-xs text-gray-400">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* System Status */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Server Status</span>
                    <Badge className="bg-green-600" data-testid="status-server">Online</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Database</span>
                    <Badge className="bg-green-600" data-testid="status-database">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">AI Services</span>
                    <Badge className="bg-green-600" data-testid="status-ai">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">Backups</span>
                    <Badge className="bg-yellow-600" data-testid="status-backups">Scheduled</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}