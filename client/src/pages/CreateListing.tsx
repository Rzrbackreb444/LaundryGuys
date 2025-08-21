import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  Building2, 
  DollarSign, 
  Users, 
  Zap, 
  Shield, 
  TrendingUp, 
  Calculator,
  Star,
  CheckCircle,
  AlertTriangle,
  Info,
  Lightbulb,
  Target
} from 'lucide-react';

// MUTATION-GRADE LISTING SCHEMA
const mutationListingSchema = z.object({
  // ✅ REQUIRED FIELDS - Core Business Snapshot
  businessName: z.string().min(1, "Business name is required"),
  askingPrice: z.string().min(1, "Asking price is required"),
  businessOnlyOrRealEstate: z.string().min(1, "Please specify if business only or includes real estate"),
  yearsInOperation: z.string().min(1, "Years in operation is required"),
  openHours: z.string().min(1, "Operating hours are required"),
  totalMachines: z.string().min(1, "Total machines is required"),
  washers: z.string().min(1, "Number of washers is required"),
  dryers: z.string().min(1, "Number of dryers is required"),
  equipmentAge: z.string().min(1, "Equipment age is required"),
  paymentSystem: z.string().min(1, "Payment system is required"),
  selfServiceOnly: z.boolean(),
  washDryFold: z.boolean(),
  attendantOnSite: z.boolean(),
  monthlyRevenue: z.string().min(1, "Monthly revenue is required"),
  monthlyExpenses: z.string().min(1, "Monthly expenses is required"),
  netProfit: z.string().min(1, "Net profit is required"),
  leaseTerms: z.string().min(1, "Lease terms are required"),
  rentAmount: z.string().min(1, "Rent amount is required"),
  parkingAvailability: z.string().min(1, "Parking availability is required"),
  zoningPermits: z.string().min(1, "Zoning/permits information is required"),
  brokerContactInfo: z.string().min(1, "Broker contact info is required"),
  
  // ⚙️ STRATEGIC FIELDS - Enhanced listing intelligence
  reasonForSelling: z.string().optional(),
  ownershipType: z.string().optional(),
  equipmentBrands: z.string().optional(),
  waterHeaterHvacDetails: z.string().optional(),
  utilityCosts: z.string().optional(),
  pickupDelivery: z.boolean().optional(),
  commercialAccounts: z.boolean().optional(),
  realEstateOwnershipDetails: z.string().optional(),
  streetVisibilitySignage: z.string().optional(),
  footTrafficEstimate: z.string().optional(),
  nearbyHousingDensity: z.string().optional(),
  competitorProximity: z.string().optional(),
  escrowOptionAvailable: z.boolean().optional(),
  fundingOptionsAvailable: z.string().optional(),
  
  // 🔮 MUTATION FUEL - Premium intelligence & insights
  uniqueLocationTraits: z.string().optional(),
  survivalHistorySetbacks: z.string().optional(),
  contradictionsFaced: z.string().optional(),
  idealBuyerProfile: z.string().optional(),
  ritualsSystemsInPlace: z.string().optional(),
  doctrineEmbedPotential: z.string().optional(),
  maintenanceHistoryServiceContracts: z.string().optional(),
  dropOffLockersSmartTech: z.string().optional(),
  ownerVoiceover: z.string().optional(),
  listingFeaturedInFbGroup: z.boolean().optional(),
  
  // 🎯 CUSTOMER INTELLIGENCE
  peakHoursAnalysis: z.string().optional(),
  customerDemographics: z.string().optional(),
  averageCustomerSpend: z.string().optional(),
  customerRetentionPatterns: z.string().optional(),
  
  // 📈 GROWTH & COMPETITION INTEL
  untappedRevenueStreams: z.string().optional(),
  expansionPotential: z.string().optional(),
  competitiveAdvantages: z.string().optional(),
  marketShareEstimate: z.string().optional(),
  
  // 🔧 TECHNOLOGY & MODERNIZATION
  currentTechStack: z.string().optional(),
  upgradePotential: z.string().optional(),
  energyEfficiencyRating: z.string().optional(),
  smartFeatures: z.string().optional(),
  
  // ⚖️ RISK & REGULATORY
  adaComplianceStatus: z.string().optional(),
  environmentalPermits: z.string().optional(),
  insuranceCoverageDetails: z.string().optional(),
  marketRiskAssessment: z.string().optional(),
  
  // 🎯 EXIT STRATEGY INTELLIGENCE
  ownerTrainingPeriod: z.string().optional(),
  transitionTimeline: z.string().optional(),
  keyRelationshipTransfers: z.string().optional(),
  successProbability: z.string().optional(),
  
  // LEGACY FIELDS
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
});

type MutationListingForm = z.infer<typeof mutationListingSchema>;

interface PricingInfo {
  askingPrice: number;
  selectedTier: string;
  fee: number;
  tierPricing: {
    basic: number;
    strategic: number;
    mutation_grade: number;
  };
}

export default function CreateListing() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTier, setSelectedTier] = useState<string>('basic');
  const [pricingInfo, setPricingInfo] = useState<PricingInfo | null>(null);
  
  const form = useForm<MutationListingForm>({
    resolver: zodResolver(mutationListingSchema),
    defaultValues: {
      selfServiceOnly: true,
      washDryFold: false,
      attendantOnSite: false,
      pickupDelivery: false,
      commercialAccounts: false,
      escrowOptionAvailable: false,
      listingFeaturedInFbGroup: false,
    },
  });

  const askingPrice = form.watch('askingPrice');

  // Calculate pricing when asking price changes
  useEffect(() => {
    if (askingPrice && Number(askingPrice) > 0) {
      fetch(`/api/pricing/calculate?askingPrice=${askingPrice}&listingTier=${selectedTier}`)
        .then(res => res.json())
        .then(data => setPricingInfo(data))
        .catch(console.error);
    }
  }, [askingPrice, selectedTier]);

  // Submit listing
  const createListingMutation = useMutation({
    mutationFn: async (data: MutationListingForm & { listingTier: string }) => {
      const response = await apiRequest('POST', '/api/marketplace/listings', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Listing Created!",
        description: "Your mutation-grade listing is now live and generating leads.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/marketplace/listings'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: MutationListingForm) => {
    createListingMutation.mutate({ ...data, listingTier: selectedTier });
  };

  // Calculate field completion percentage
  const getCompletionStats = () => {
    const allFields = Object.keys(mutationListingSchema.shape);
    const completedFields = allFields.filter(field => {
      const value = form.getValues(field as keyof MutationListingForm);
      return value !== '' && value !== undefined && value !== null;
    });
    
    const requiredFields = [
      'businessName', 'askingPrice', 'businessOnlyOrRealEstate', 'yearsInOperation',
      'openHours', 'totalMachines', 'washers', 'dryers', 'equipmentAge',
      'paymentSystem', 'monthlyRevenue', 'monthlyExpenses', 'netProfit',
      'leaseTerms', 'rentAmount', 'parkingAvailability', 'zoningPermits',
      'brokerContactInfo', 'title', 'description', 'address', 'city', 'state', 'zipCode'
    ];
    
    const completedRequired = requiredFields.filter(field => {
      const value = form.getValues(field as keyof MutationListingForm);
      return value !== '' && value !== undefined && value !== null;
    });

    return {
      total: Math.round((completedFields.length / allFields.length) * 100),
      required: Math.round((completedRequired.length / requiredFields.length) * 100),
      requiredCount: completedRequired.length,
      requiredTotal: requiredFields.length
    };
  };

  const completionStats = getCompletionStats();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Create Mutation-Grade Listing
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            Turn your laundromat into a complete business intelligence report
          </p>
          
          {/* Completion Progress */}
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-teal-600" />
                  <span className="font-semibold">Listing Intelligence Score</span>
                </div>
                <Badge variant={completionStats.total >= 70 ? 'default' : 'secondary'}>
                  {completionStats.total}% Complete
                </Badge>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${completionStats.total}%` }}
                ></div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-lg">{completionStats.requiredCount}/{completionStats.requiredTotal}</div>
                  <div className="text-muted-foreground">Required Fields</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">${pricingInfo?.fee || '---'}</div>
                  <div className="text-muted-foreground">Listing Fee</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg capitalize">{selectedTier.replace('_', ' ')}</div>
                  <div className="text-muted-foreground">Intelligence Tier</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tier Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Choose Your Intelligence Tier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Basic Tier */}
              <div 
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedTier === 'basic' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedTier('basic')}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg">Basic</h3>
                  <Badge variant="outline">✅ Required</Badge>
                </div>
                <div className="text-2xl font-bold text-teal-600 mb-2">
                  ${pricingInfo?.tierPricing.basic || '---'}
                </div>
                <ul className="text-sm space-y-1">
                  <li>• Core business snapshot</li>
                  <li>• Financial overview</li>
                  <li>• Equipment details</li>
                  <li>• 30-day visibility</li>
                </ul>
              </div>

              {/* Strategic Tier */}
              <div 
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all relative ${
                  selectedTier === 'strategic' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedTier('strategic')}
              >
                <Badge className="absolute -top-2 -right-2 bg-orange-500">⚙️ Popular</Badge>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg">Strategic</h3>
                  <Badge variant="outline">⚙️ Enhanced</Badge>
                </div>
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  ${pricingInfo?.tierPricing.strategic || '---'}
                </div>
                <ul className="text-sm space-y-1">
                  <li>• Everything in Basic</li>
                  <li>• Market intelligence</li>
                  <li>• Growth analysis</li>
                  <li>• Risk assessment</li>
                  <li>• 60-day visibility</li>
                </ul>
              </div>

              {/* Mutation Grade Tier */}
              <div 
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all relative ${
                  selectedTier === 'mutation_grade' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedTier('mutation_grade')}
              >
                <Badge className="absolute -top-2 -right-2 bg-purple-500">🔮 Premium</Badge>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg">Mutation Grade</h3>
                  <Badge variant="outline">🔮 Intelligence</Badge>
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  ${pricingInfo?.tierPricing.mutation_grade || '---'}
                </div>
                <ul className="text-sm space-y-1">
                  <li>• Complete business DNA</li>
                  <li>• Customer intelligence</li>
                  <li>• Technology roadmap</li>
                  <li>• Exit strategy analysis</li>
                  <li>• 90-day visibility + FB group</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Tabs defaultValue="required" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="required" className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Required
                </TabsTrigger>
                <TabsTrigger value="strategic" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Strategic
                </TabsTrigger>
                <TabsTrigger value="mutation" className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Mutation
                </TabsTrigger>
                <TabsTrigger value="intelligence" className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Intelligence
                </TabsTrigger>
                <TabsTrigger value="media" className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Media
                </TabsTrigger>
              </TabsList>

              {/* REQUIRED FIELDS TAB */}
              <TabsContent value="required" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Core Business Snapshot
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="businessName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="e.g., Sunshine Laundromat" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="askingPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Asking Price *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="450000" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="businessOnlyOrRealEstate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Only or Includes Real Estate *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select option" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="business_only">Business Only</SelectItem>
                              <SelectItem value="includes_real_estate">Includes Real Estate</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="yearsInOperation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years in Operation *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="8" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="openHours"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Operating Hours *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="6 AM - 10 PM Daily" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="totalMachines"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Total Machines *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="24" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="washers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Washers *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="16" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dryers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dryers *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="8" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="equipmentAge"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Equipment Age (Years) *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="5" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="paymentSystem"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Payment System *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select payment system" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="coin">Coin Only</SelectItem>
                              <SelectItem value="card">Card Only</SelectItem>
                              <SelectItem value="app">Mobile App</SelectItem>
                              <SelectItem value="mixed">Mixed (Coin + Card)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Financial Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      Financial Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="monthlyRevenue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly Revenue *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="8500" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="monthlyExpenses"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly Expenses *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="4200" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="netProfit"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Net Profit *</FormLabel>
                          <FormControl>
                            <Input {...field} type="number" placeholder="4300" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Continue with other required fields... */}
              </TabsContent>

              {/* Continue with other tabs... */}
              
            </Tabs>

            <div className="flex justify-between items-center pt-8">
              <div className="text-sm text-muted-foreground">
                {completionStats.total}% Complete • {selectedTier.replace('_', ' ')} Tier
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                disabled={createListingMutation.isPending || completionStats.required < 100}
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700"
              >
                {createListingMutation.isPending ? 'Creating...' : `Create Listing - $${pricingInfo?.fee || '---'}`}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}