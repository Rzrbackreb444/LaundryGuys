import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, FileText, Download, Mail, Phone, Target, DollarSign, TrendingUp, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { partnerRouter, getRevenueProjections, calculateExpectedMonthlyRevenue } from "@/lib/partner-routing";
import { qualifyLead } from "@/lib/qualification-logic";

interface Lead {
  id: string;
  contactName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  fundingPurpose: string;
  annualRevenue: number;
  desiredAmount: string;
  timeInBusiness: number;
  creditScore?: number;
  qualifiedPrograms: string[];
  isQualified: boolean;
  routedPartners?: string[];
  primaryTier?: string;
  partnerStatuses?: Record<string, string>;
  createdAt: string;
}

interface ConsultationRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  financingNeed: string;
  message?: string;
  createdAt: string;
}

export default function Admin() {
  const { data: leads, isLoading: leadsLoading } = useQuery<Lead[]>({
    queryKey: ['/api/leads'],
  });

  const { data: consultationRequests, isLoading: consultationsLoading } = useQuery<ConsultationRequest[]>({
    queryKey: ['/api/consultation-requests'],
  });

  // Calculate partner setup progress and revenue metrics
  const setupProgress = partnerRouter.getSetupProgress();
  const revenueProjections = getRevenueProjections();
  const currentMonth = new Date().getMonth() + 1;
  
  // Calculate current metrics
  const totalLeads = leads?.length || 0;
  const qualifiedLeads = leads?.filter(l => l.isQualified).length || 0;
  const tier1Leads = leads?.filter(l => l.primaryTier === '1').length || 0;
  const estimatedRevenue = calculateExpectedMonthlyRevenue(totalLeads, 300000, 25, 0.015);

  const exportToCSV = (data: any[], filename: string) => {
    if (!data.length) return;
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => 
      Object.values(item).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(',')
    );
    
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const emailSummary = () => {
    const subject = encodeURIComponent('TLFG Form Submissions Summary');
    const body = encodeURIComponent(`
New form submissions summary:

Qualification Forms: ${leads?.length || 0}
Consultation Requests: ${consultationRequests?.length || 0}

Please check the admin dashboard for full details.
    `);
    window.location.href = `mailto:thelaundromatfinancialgroupfb@gmail.com?subject=${subject}&body=${body}`;
  };

  if (leadsLoading || consultationsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-primary"></div>
          <p className="mt-4 text-gray-600">Loading submissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Multi-Tier Lending Platform Dashboard</h1>
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-teal-800 font-medium">Partner Setup Progress</p>
                <p className="text-teal-600 text-sm">
                  {setupProgress.completed} of {setupProgress.total} partners configured
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-teal-800">{setupProgress.percentage}%</p>
                <Progress value={setupProgress.percentage} className="w-32 mt-1" />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => leads && exportToCSV(leads, 'qualification-leads.csv')}
              className="bg-teal-primary hover:bg-teal-dark"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Leads
            </Button>
            <Button 
              onClick={() => consultationRequests && exportToCSV(consultationRequests, 'consultation-requests.csv')}
              className="bg-teal-primary hover:bg-teal-dark"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Consultations
            </Button>
            <Button 
              onClick={emailSummary}
              variant="outline"
              className="border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email Summary
            </Button>
          </div>
        </div>

        {/* Multi-Tier Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="partners">Partners</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="setup">Setup</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalLeads}</div>
                  <p className="text-xs text-muted-foreground">
                    {qualifiedLeads} qualified ({qualifiedLeads > 0 ? Math.round((qualifiedLeads/totalLeads)*100) : 0}%)
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tier 1 Leads</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{tier1Leads}</div>
                  <p className="text-xs text-muted-foreground">
                    Premium banking qualified
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Est. Monthly Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${Math.round(estimatedRevenue).toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    Based on current lead volume
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Partners Active</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{setupProgress.completed}</div>
                  <p className="text-xs text-muted-foreground">
                    {setupProgress.total - setupProgress.completed} pending setup
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Qualification Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leads?.slice(0, 5).map((lead) => (
                    <div key={lead.id} className="flex items-center justify-between border-b pb-2">
                      <div>
                        <p className="font-medium">{lead.businessName}</p>
                        <p className="text-sm text-gray-600">{lead.contactName} • {format(new Date(lead.createdAt), 'MMM d, h:mm a')}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant={lead.isQualified ? "default" : "secondary"}>
                          {lead.isQualified ? "Qualified" : "Unqualified"}
                        </Badge>
                        {lead.primaryTier && (
                          <Badge variant="outline">Tier {lead.primaryTier}</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Partners Tab */}
          <TabsContent value="partners" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Tier 1 Partners */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Tier 1 - Premium Banking
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Levr.ai</span>
                      <Badge variant="outline">100% Retention</Badge>
                    </div>
                    <p className="text-sm text-gray-600">50+ lenders, API integration</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">LendingClub</span>
                      <Badge variant="outline">Developer API</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Real-time decisions</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Lendflow</span>
                      <Badge variant="outline">75+ Lenders</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Embedded credit platform</p>
                  </div>
                </CardContent>
              </Card>

              {/* Tier 2 Partners */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    Tier 2 - Alternative
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Fora Financial</span>
                      <Badge variant="outline">MCA</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Merchant cash advance</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Business Factors</span>
                      <Badge variant="outline">ABL</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Asset-based lending</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">ROK Financial</span>
                      <Badge variant="outline">Network</Badge>
                    </div>
                    <p className="text-sm text-gray-600">75+ partner network</p>
                  </div>
                </CardContent>
              </Card>

              {/* Tier 3 Partners */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Tier 3 - Specialized
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Advance Credit</span>
                      <Badge variant="outline">25% Commission</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Invoice factoring</p>
                  </div>
                  <div className="p-3 bg-teal-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Eastern Funding</span>
                      <Badge variant="outline">Direct Lender</Badge>
                    </div>
                    <p className="text-sm text-gray-600">27 years laundry experience</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Card>
              <CardHeader>
                <CardTitle>Lead Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Business</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tier</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {leads?.map((lead) => (
                        <tr key={lead.id}>
                          <td className="px-4 py-3">
                            <div>
                              <div className="font-medium">{lead.businessName}</div>
                              <div className="text-sm text-gray-500">{lead.businessType}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <div>{lead.contactName}</div>
                              <div className="text-sm text-gray-500">{lead.email}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            ${lead.annualRevenue.toLocaleString()}
                          </td>
                          <td className="px-4 py-3">
                            {lead.primaryTier && (
                              <Badge variant="outline">Tier {lead.primaryTier}</Badge>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={lead.isQualified ? "default" : "secondary"}>
                              {lead.isQualified ? "Qualified" : "Review"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {format(new Date(lead.createdAt), 'MMM d, h:mm a')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Projections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {revenueProjections.slice(0, 6).map((projection) => (
                      <div key={projection.month} className="flex justify-between items-center">
                        <span>Month {projection.month}</span>
                        <div className="text-right">
                          <div className="font-medium">${projection.revenue.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">{projection.funded} funded</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Commission Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Levr.ai (100% retention)</span>
                      <span className="font-medium">1.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>LendingClub</span>
                      <span className="font-medium">1.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Advance Credit (Factoring)</span>
                      <span className="font-medium">25% of factor fee</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Eastern Funding</span>
                      <span className="font-medium">2.0%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Setup Tab */}
          <TabsContent value="setup" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Partnership Setup Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      Week 1: Core Partnership Setup
                    </h3>
                    <div className="ml-7 space-y-2">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Submit Levr.ai partnership application</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Apply for LendingClub developer API</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Request Lendflow partnership demo</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3 flex items-center">
                      <AlertCircle className="w-5 h-5 text-yellow-500 mr-2" />
                      Week 2: Alternative Partner Outreach
                    </h3>
                    <div className="ml-7 space-y-2">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Contact Advance Credit Funding for factoring partnership</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Apply to Fora Financial broker program</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span>Reach out to Business Factors Corporation</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Quick Start Links</h4>
                    <div className="space-y-1 text-sm">
                      <div><strong>Levr.ai:</strong> https://levr.ai/ → "Become a Partner"</div>
                      <div><strong>LendingClub:</strong> https://www.lendingclub.com/developers/api-overview</div>
                      <div><strong>Lendflow:</strong> https://www.lendflow.com/ → "Request Demo"</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}