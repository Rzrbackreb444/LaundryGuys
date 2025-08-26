import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, DollarSign, Users, Activity, Plus, Filter, Eye, Edit, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Affiliates() {
  const [showAddPartner, setShowAddPartner] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const [showPartnerDetails, setShowPartnerDetails] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch dashboard data
  const { data: dashboard, isLoading: dashboardLoading } = useQuery({
    queryKey: ["/api/affiliates/dashboard"],
    retry: false,
  });

  // Fetch all partners
  const { data: partners = [], isLoading: partnersLoading } = useQuery({
    queryKey: ["/api/affiliates/partners"],
    retry: false,
  });

  // Fetch recent transactions
  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: ["/api/affiliates/transactions"],
    retry: false,
  });

  // Add partner mutation
  const addPartnerMutation = useMutation({
    mutationFn: async (partnerData: any) => {
      return apiRequest("POST", "/api/affiliates/partners", partnerData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/affiliates/partners"] });
      queryClient.invalidateQueries({ queryKey: ["/api/affiliates/dashboard"] });
      setShowAddPartner(false);
      toast({
        title: "Success",
        description: "Affiliate partner added successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add affiliate partner",
        variant: "destructive",
      });
    },
  });

  const handleAddPartner = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const partnerData = {
      companyName: formData.get('companyName'),
      contactName: formData.get('contactName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      partnershipType: formData.get('partnershipType'),
      commissionStructure: {
        rate: parseFloat(formData.get('commissionRate') as string),
        type: formData.get('commissionType'),
        notes: formData.get('commissionNotes')
      },
      contractStartDate: formData.get('contractStartDate'),
      contractEndDate: formData.get('contractEndDate')
    };

    addPartnerMutation.mutate(partnerData);
  };

  if (dashboardLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="animate-spin w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-gray-300">Loading affiliate dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
              Affiliate Partnership Hub
            </h1>
            <p className="text-gray-300 mt-2">Manage your revenue-generating partnerships</p>
          </div>
          
          <Dialog open={showAddPartner} onOpenChange={setShowAddPartner}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700" data-testid="button-add-partner">
                <Plus className="w-4 h-4 mr-2" />
                Add Partner
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Affiliate Partner</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddPartner} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      name="companyName"
                      className="bg-slate-700 border-slate-600"
                      required
                      data-testid="input-company-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactName">Contact Name</Label>
                    <Input
                      id="contactName"
                      name="contactName"
                      className="bg-slate-700 border-slate-600"
                      required
                      data-testid="input-contact-name"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      className="bg-slate-700 border-slate-600"
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      className="bg-slate-700 border-slate-600"
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="partnershipType">Partnership Type</Label>
                  <Select name="partnershipType" required>
                    <SelectTrigger className="bg-slate-700 border-slate-600" data-testid="select-partnership-type">
                      <SelectValue placeholder="Select partnership type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="equipment_dealer">Equipment Dealer</SelectItem>
                      <SelectItem value="distributor">Distributor</SelectItem>
                      <SelectItem value="manufacturer">Manufacturer</SelectItem>
                      <SelectItem value="service_provider">Service Provider</SelectItem>
                      <SelectItem value="financing">Financing Partner</SelectItem>
                      <SelectItem value="pos_system">POS System Provider</SelectItem>
                      <SelectItem value="atm_provider">ATM Provider</SelectItem>
                      <SelectItem value="consultant">Consultant Network</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                    <Input
                      id="commissionRate"
                      name="commissionRate"
                      type="number"
                      step="0.01"
                      className="bg-slate-700 border-slate-600"
                      required
                      data-testid="input-commission-rate"
                    />
                  </div>
                  <div>
                    <Label htmlFor="commissionType">Commission Type</Label>
                    <Select name="commissionType" required>
                      <SelectTrigger className="bg-slate-700 border-slate-600" data-testid="select-commission-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="flat_fee">Flat Fee</SelectItem>
                        <SelectItem value="tiered">Tiered</SelectItem>
                        <SelectItem value="recurring">Recurring</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="contractStartDate">Contract Start</Label>
                    <Input
                      id="contractStartDate"
                      name="contractStartDate"
                      type="date"
                      className="bg-slate-700 border-slate-600"
                      data-testid="input-contract-start"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="commissionNotes">Commission Notes</Label>
                  <Textarea
                    id="commissionNotes"
                    name="commissionNotes"
                    className="bg-slate-700 border-slate-600"
                    placeholder="Additional commission structure details..."
                    data-testid="textarea-commission-notes"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="bg-teal-600 hover:bg-teal-700" data-testid="button-submit-partner">
                    Add Partner
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddPartner(false)} data-testid="button-cancel">
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Dashboard Overview */}
        {dashboard && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Partners</CardTitle>
                <Users className="h-4 w-4 text-teal-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-total-partners">
                  {(dashboard as any)?.overallStats?.totalPartners || 0}
                </div>
                <p className="text-xs text-gray-400">
                  {(dashboard as any)?.overallStats?.activePartners || 0} active
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Commissions</CardTitle>
                <DollarSign className="h-4 w-4 text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-total-commissions">
                  ${parseFloat((dashboard as any)?.overallStats?.totalCommissions || '0').toLocaleString()}
                </div>
                <p className="text-xs text-gray-400">
                  All-time earnings
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Sales</CardTitle>
                <TrendingUp className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-total-sales">
                  {(dashboard as any)?.overallStats?.totalSales || 0}
                </div>
                <p className="text-xs text-gray-400">
                  Completed referrals
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Avg Conversion</CardTitle>
                <Activity className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white" data-testid="text-avg-conversion">
                  {parseFloat((dashboard as any)?.overallStats?.avgConversionRate || '0').toFixed(1)}%
                </div>
                <p className="text-xs text-gray-400">
                  Lead to sale rate
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content Tabs */}
        <Tabs defaultValue="partners" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="partners" data-testid="tab-partners">Partners</TabsTrigger>
            <TabsTrigger value="transactions" data-testid="tab-transactions">Transactions</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Partners Tab */}
          <TabsContent value="partners" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Affiliate Partners</CardTitle>
                <CardDescription className="text-gray-300">
                  Manage your revenue-generating partnerships
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-gray-300">Company</TableHead>
                      <TableHead className="text-gray-300">Type</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                      <TableHead className="text-gray-300">Sales</TableHead>
                      <TableHead className="text-gray-300">Commissions</TableHead>
                      <TableHead className="text-gray-300">Conversion</TableHead>
                      <TableHead className="text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(partners as any[]).map((partner: any) => (
                      <TableRow key={partner.id} className="border-slate-700">
                        <TableCell className="text-white">
                          <div>
                            <div className="font-medium" data-testid={`text-company-${partner.id}`}>
                              {partner.companyName}
                            </div>
                            <div className="text-sm text-gray-400">{partner.contactName}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-slate-700 text-gray-300" data-testid={`badge-type-${partner.id}`}>
                            {partner.partnershipType?.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={partner.status === 'active' ? 'default' : 'secondary'}
                            className={partner.status === 'active' ? 'bg-green-600' : 'bg-yellow-600'}
                            data-testid={`badge-status-${partner.id}`}
                          >
                            {partner.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-white" data-testid={`text-sales-${partner.id}`}>
                          {partner.completedSales}
                        </TableCell>
                        <TableCell className="text-white" data-testid={`text-commissions-${partner.id}`}>
                          ${parseFloat(partner.totalCommissions || '0').toLocaleString()}
                        </TableCell>
                        <TableCell className="text-white" data-testid={`text-conversion-${partner.id}`}>
                          {parseFloat(partner.conversionRate || '0').toFixed(1)}%
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedPartner(partner);
                                setShowPartnerDetails(true);
                              }}
                              data-testid={`button-view-${partner.id}`}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" data-testid={`button-edit-${partner.id}`}>
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Recent Transactions</CardTitle>
                <CardDescription className="text-gray-300">
                  Track affiliate commissions and payments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-gray-300">Partner</TableHead>
                      <TableHead className="text-gray-300">Type</TableHead>
                      <TableHead className="text-gray-300">Sale Amount</TableHead>
                      <TableHead className="text-gray-300">Commission</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                      <TableHead className="text-gray-300">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(transactions as any[]).slice(0, 10).map((transaction: any) => (
                      <TableRow key={transaction.id} className="border-slate-700">
                        <TableCell className="text-white" data-testid={`text-partner-${transaction.id}`}>
                          {transaction.companyName}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-slate-700 text-gray-300" data-testid={`badge-txn-type-${transaction.id}`}>
                            {transaction.transactionType?.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-white" data-testid={`text-sale-amount-${transaction.id}`}>
                          ${parseFloat(transaction.saleAmount || '0').toLocaleString()}
                        </TableCell>
                        <TableCell className="text-green-400" data-testid={`text-commission-amount-${transaction.id}`}>
                          ${parseFloat(transaction.commissionAmount || '0').toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={transaction.status === 'paid' ? 'default' : 'secondary'}
                            className={transaction.status === 'paid' ? 'bg-green-600' : 'bg-yellow-600'}
                            data-testid={`badge-txn-status-${transaction.id}`}
                          >
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-300" data-testid={`text-date-${transaction.id}`}>
                          {new Date(transaction.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Performers */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Top Performers</CardTitle>
                  <CardDescription className="text-gray-300">
                    Highest earning partners
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboard as any)?.topPerformers?.map((partner: any, index: number) => (
                      <div key={partner.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-teal-600 flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-medium text-white" data-testid={`text-top-partner-${index}`}>
                              {partner.companyName}
                            </div>
                            <div className="text-sm text-gray-400">{partner.partnershipType}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-400" data-testid={`text-top-earnings-${index}`}>
                            ${parseFloat(partner.totalCommissions || '0').toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-400">{partner.completedSales} sales</div>
                        </div>
                      </div>
                    )) || <p className="text-gray-400">No data available</p>}
                  </div>
                </CardContent>
              </Card>

              {/* Commission by Type */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Revenue by Type</CardTitle>
                  <CardDescription className="text-gray-300">
                    Commission breakdown by category
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboard as any)?.commissionsByType?.map((item: any, index: number) => (
                      <div key={item.transactionType} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-teal-400"></div>
                          <span className="text-white capitalize" data-testid={`text-revenue-type-${index}`}>
                            {item.transactionType?.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-white" data-testid={`text-revenue-amount-${index}`}>
                            ${parseFloat(item.totalCommissions || '0').toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-400">{item.transactionCount} transactions</div>
                        </div>
                      </div>
                    )) || <p className="text-gray-400">No data available</p>}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}