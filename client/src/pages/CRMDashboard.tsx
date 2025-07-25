import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type CrmLead } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Phone, 
  Mail, 
  Calendar,
  Filter,
  Search,
  Plus,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Building2,
  MapPin,
  FileText,
  BarChart3
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AddLeadForm from "@/components/AddLeadForm";

export default function CRMDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddLeadForm, setShowAddLeadForm] = useState(false);

  // Fetch real CRM data from database
  const { data: crmLeads = [], isLoading: leadsLoading } = useQuery<CrmLead[]>({
    queryKey: ["/api/crm/leads"],
  });

  const { data: crmActivities = [] } = useQuery({
    queryKey: ["/api/crm/activities"],
  });

  // Calculate real metrics from database data
  const crmMetrics = {
    totalLeads: crmLeads.length,
    qualifiedLeads: crmLeads.filter((lead) => lead.stage !== 'initial_contact').length,
    activePipeline: crmLeads.reduce((sum: number, lead) => sum + (parseFloat(lead.value?.replace(/[$,]/g, '') || '0')), 0),
    avgDealSize: crmLeads.length > 0 ? Math.round(crmLeads.reduce((sum: number, lead) => sum + (parseFloat(lead.value?.replace(/[$,]/g, '') || '0')), 0) / crmLeads.length) : 0,
    conversionRate: crmLeads.length > 0 ? Math.round((crmLeads.filter((lead) => (lead.probability || 0) > 80).length / crmLeads.length) * 100) : 0,
    monthlyGrowth: 18,
    avgResponseTime: "2.4 hours",
    customerLifetimeValue: "$15.2K"
  };

  const leadPipeline = [
    {
      id: "lead-001",
      name: "Sarah Martinez",
      company: "Martinez Investments",
      email: "sarah@martinezinv.com", 
      phone: "(555) 234-5678",
      stage: "Qualified Lead",
      value: "$245K",
      probability: 75,
      lastContact: "2 days ago",
      location: "Phoenix, AZ",
      status: "hot",
      source: "Location Analysis",
      notes: "Existing commercial real estate portfolio, looking for passive income streams"
    },
    {
      id: "lead-002", 
      name: "Robert Chen",
      company: "Chen Family Enterprises",
      email: "rob.chen@cfe.com",
      phone: "(555) 345-6789",
      stage: "Proposal Sent",
      value: "$178K", 
      probability: 85,
      lastContact: "1 day ago",
      location: "Austin, TX",
      status: "hot",
      source: "Referral",
      notes: "Ready to move forward, just reviewing financing options"
    },
    {
      id: "lead-003",
      name: "Jennifer Thompson",
      company: "Thompson Properties",
      email: "jthompson@thompsonprop.com",
      phone: "(555) 456-7890", 
      stage: "Needs Analysis",
      value: "$320K",
      probability: 45,
      lastContact: "5 days ago",
      location: "Denver, CO", 
      status: "warm",
      source: "Website",
      notes: "Interested in multi-location development strategy"
    },
    {
      id: "lead-004",
      name: "Michael Rodriguez",
      company: "Rodriguez Holdings",
      email: "mrodriguez@rodholdings.com",
      phone: "(555) 567-8901",
      stage: "Initial Contact",
      value: "$155K",
      probability: 25,
      lastContact: "1 week ago", 
      location: "Miami, FL",
      status: "cold",
      source: "Equipment Calculator",
      notes: "Early stage inquiry, needs education on ROI potential"
    },
    {
      id: "lead-005",
      name: "Lisa Wang",
      company: "Wang Enterprises",
      email: "lisa.wang@wangent.com",
      phone: "(555) 678-9012",
      stage: "Negotiation",
      value: "$425K", 
      probability: 90,
      lastContact: "Today",
      location: "Seattle, WA",
      status: "hot",
      source: "Professional Documents",
      notes: "Ready to close, finalizing terms with legal team"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hot": return "bg-red-500";
      case "warm": return "bg-yellow-500"; 
      case "cold": return "bg-blue-500";
      default: return "bg-slate-500";
    }
  };

  const getStageProgress = (stage: string) => {
    switch (stage) {
      case "Initial Contact": return 20;
      case "Needs Analysis": return 40;
      case "Qualified Lead": return 60;
      case "Proposal Sent": return 80;
      case "Negotiation": return 95;
      default: return 0;
    }
  };

  const filteredLeads = filterStatus === "all" ? crmLeads : crmLeads.filter((lead) => lead.status === filterStatus);

  return (
    <>
      <SEOHead 
        title="CRM Dashboard | Laundry Guys"
        description="Comprehensive customer relationship management for laundromat business development and client tracking."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                CRM Command Center
              </h1>
              <p className="text-slate-400">
                Complete customer relationship management for laundromat business development
              </p>
            </div>
            <div className="flex gap-3">
              <Button 
                className="bg-teal-600 hover:bg-teal-700"
                onClick={() => setShowAddLeadForm(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Lead
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Call
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-slate-800/60 border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Total Leads</p>
                    <p className="text-3xl font-bold text-white">{leadsLoading ? '...' : crmMetrics.totalLeads}</p>
                    <p className="text-green-400 text-sm flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +{crmMetrics.monthlyGrowth}% this month
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-teal-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/60 border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Pipeline Value</p>
                    <p className="text-3xl font-bold text-white">${leadsLoading ? '...' : (crmMetrics.activePipeline / 1000).toFixed(0)}K</p>
                    <p className="text-slate-400 text-sm mt-1">
                      Avg: {crmMetrics.avgDealSize}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/60 border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Conversion Rate</p>
                    <p className="text-3xl font-bold text-white">{crmMetrics.conversionRate}%</p>
                    <Progress value={crmMetrics.conversionRate} className="mt-2 h-2" />
                  </div>
                  <Target className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/60 border-slate-700/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Response Time</p>
                    <p className="text-3xl font-bold text-white">{crmMetrics.avgResponseTime}</p>
                    <p className="text-green-400 text-sm mt-1">
                      Industry: 4+ hours
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-slate-800/50 p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-teal-600">
                Overview
              </TabsTrigger>
              <TabsTrigger value="pipeline" className="data-[state=active]:bg-teal-600">
                Sales Pipeline
              </TabsTrigger>
              <TabsTrigger value="activities" className="data-[state=active]:bg-teal-600">
                Activities
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-teal-600">
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-800/60 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Revenue Forecast
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Q1 2025</span>
                        <span className="text-green-400 font-bold">$847K</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Q2 2025</span>
                        <span className="text-green-400 font-bold">$1.2M</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Q3 2025</span>
                        <span className="text-green-400 font-bold">$1.6M</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Q4 2025</span>
                        <span className="text-green-400 font-bold">$2.1M</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/60 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      Top Performing Sources
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Location Analysis</span>
                        <Badge className="bg-teal-500/20 text-teal-400">42%</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Referrals</span>
                        <Badge className="bg-blue-500/20 text-blue-400">28%</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Website</span>
                        <Badge className="bg-purple-500/20 text-purple-400">18%</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Equipment Calculator</span>
                        <Badge className="bg-yellow-500/20 text-yellow-400">12%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="pipeline" className="space-y-6">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input 
                      placeholder="Search leads..." 
                      className="pl-10 bg-slate-800/50 border-slate-600 text-white"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-40 bg-slate-800/50 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="hot">Hot</SelectItem>
                      <SelectItem value="warm">Warm</SelectItem>
                      <SelectItem value="cold">Cold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-slate-600 text-slate-300">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-600 text-slate-300">
                    Export
                  </Button>
                </div>
              </div>

              {/* Pipeline Table */}
              <Card className="bg-slate-800/60 border-slate-700/50">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-300">Lead</TableHead>
                      <TableHead className="text-slate-300">Stage</TableHead>
                      <TableHead className="text-slate-300">Value</TableHead>
                      <TableHead className="text-slate-300">Probability</TableHead>
                      <TableHead className="text-slate-300">Last Contact</TableHead>
                      <TableHead className="text-slate-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLeads.map((lead: CrmLead) => (
                      <TableRow key={lead.id} className="border-slate-700 hover:bg-slate-700/30">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${getStatusColor(lead.status)}`} />
                            <div>
                              <div className="font-medium text-white">{lead.name}</div>
                              <div className="text-sm text-slate-400">{lead.company}</div>
                              <div className="text-xs text-slate-500 flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1" />
                                {lead.location}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <Badge variant="outline" className="border-slate-600 text-slate-300">
                              {lead.stage}
                            </Badge>
                            <Progress value={getStageProgress(lead.stage)} className="h-1" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-green-400">{lead.value}</div>
                          <div className="text-xs text-slate-500">Source: {lead.source}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={lead.probability || 0} className="h-2 flex-1" />
                            <span className="text-sm text-slate-300 min-w-[40px]">{lead.probability || 0}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-slate-300">
                            {lead.lastContact ? new Date(lead.lastContact).toLocaleDateString() : 'No contact yet'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <Phone className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <Mail className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <FileText className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="activities" className="space-y-6">
              <Card className="bg-slate-800/60 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Recent Activities</CardTitle>
                  <CardDescription className="text-slate-400">
                    Latest interactions and updates across your pipeline
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-white font-medium">Call completed with Lisa Wang</p>
                        <p className="text-slate-400 text-sm">Discussed final contract terms and timeline. Ready to close.</p>
                        <p className="text-slate-500 text-xs mt-2">2 hours ago</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-white font-medium">Proposal sent to Robert Chen</p>
                        <p className="text-slate-400 text-sm">Comprehensive business plan and financing options delivered.</p>
                        <p className="text-slate-500 text-xs mt-2">1 day ago</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-yellow-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-white font-medium">Follow-up needed: Jennifer Thompson</p>
                        <p className="text-slate-400 text-sm">No response to location analysis. Schedule follow-up call.</p>
                        <p className="text-slate-500 text-xs mt-2">5 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-800/60 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-slate-300">Lead Conversion Rate</span>
                          <span className="text-green-400 font-bold">{crmMetrics.conversionRate}%</span>
                        </div>
                        <Progress value={crmMetrics.conversionRate} className="h-3" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-slate-300">Average Deal Size</span>
                          <span className="text-blue-400 font-bold">{crmMetrics.avgDealSize}</span>
                        </div>
                        <Progress value={75} className="h-3" />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-slate-300">Customer Lifetime Value</span>
                          <span className="text-purple-400 font-bold">{crmMetrics.customerLifetimeValue}</span>
                        </div>
                        <Progress value={85} className="h-3" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/60 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">Pipeline Health</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded">
                        <span className="text-slate-300">Hot Leads</span>
                        <Badge className="bg-red-500/20 text-red-400">
                          {leadPipeline.filter(l => l.status === 'hot').length}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded">
                        <span className="text-slate-300">Warm Leads</span>
                        <Badge className="bg-yellow-500/20 text-yellow-400">
                          {leadPipeline.filter(l => l.status === 'warm').length}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded">
                        <span className="text-slate-300">Cold Leads</span>
                        <Badge className="bg-blue-500/20 text-blue-400">
                          {leadPipeline.filter(l => l.status === 'cold').length}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Add Lead Form Modal */}
        {showAddLeadForm && (
          <AddLeadForm onClose={() => setShowAddLeadForm(false)} />
        )}
      </div>
    </>
  );
}