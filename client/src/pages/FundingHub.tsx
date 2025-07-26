import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  Clock, 
  Shield, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Building, 
  Calculator,
  Phone,
  Mail,
  MapPin,
  Star,
  Award
} from "lucide-react";
import SimpleSEOHead from "@/components/SimpleSEOHead";
import nicholasKremersImagePath from "@assets/Nick_1753417952693.jpg";

const fundingApplicationSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  ownerName: z.string().min(1, "Owner name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  fundingAmount: z.string().min(1, "Funding amount is required"),
  fundingPurpose: z.string().min(1, "Please select funding purpose"),
  annualRevenue: z.string().min(1, "Annual revenue is required"),
  timeInBusiness: z.string().min(1, "Time in business is required"),
  creditScore: z.string().min(1, "Credit score range is required"),
  collateral: z.string().min(1, "Collateral information is required"),
  businessDescription: z.string().min(50, "Please provide detailed business description (minimum 50 characters)"),
});

type FundingApplication = z.infer<typeof fundingApplicationSchema>;

export default function FundingHub() {
  const { toast } = useToast();
  
  const form = useForm<FundingApplication>({
    resolver: zodResolver(fundingApplicationSchema),
    defaultValues: {
      businessName: "",
      ownerName: "",
      email: "",
      phone: "",
      fundingAmount: "",
      fundingPurpose: "",
      annualRevenue: "",
      timeInBusiness: "",
      creditScore: "",
      collateral: "",
      businessDescription: "",
    },
  });

  const applyForFunding = useMutation({
    mutationFn: async (data: FundingApplication) => {
      return apiRequest("POST", "/api/funding/applications", data);
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted!",
        description: "Nicholas Kremers will contact you within 24 hours for pre-qualification.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Submission Error",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FundingApplication) => {
    applyForFunding.mutate(data);
  };

  const lenders = [
    {
      name: "Levr",
      type: "Primary Network",
      specialties: ["Equipment Financing", "Working Capital", "Term Loans"],
      rate: "Starting at 8.99%",
      speed: "24-48 hours",
      maxAmount: "$2.5M",
      features: ["100% retention rate", "50+ lender network", "AI-powered matching"]
    },
    {
      name: "LendingClub",
      type: "Primary Network", 
      specialties: ["Business Loans", "Lines of Credit", "Equipment"],
      rate: "Starting at 9.77%",
      speed: "Same day decisions",
      maxAmount: "$500K",
      features: ["Developer API integration", "Instant decisions", "Flexible terms"]
    },
    {
      name: "Lendflow",
      type: "Primary Network",
      specialties: ["Commercial Real Estate", "Asset-Based Lending", "SBA Loans"],
      rate: "Starting at 7.5%",
      speed: "48-72 hours",
      maxAmount: "$5M+",
      features: ["75+ lender network", "Commercial focus", "Relationship-based"]
    },
    {
      name: "Business Factors",
      type: "Alternative",
      specialties: ["Asset-Based Lending", "Factoring", "Inventory Financing"],
      rate: "Starting at 12%",
      speed: "24 hours",
      maxAmount: "$10M",
      features: ["ABL specialists", "Collateral-based", "Flexible structures"]
    },
    {
      name: "Eastern Funding",
      type: "Direct Lender",
      specialties: ["Equipment Financing", "Working Capital"],
      rate: "Competitive rates",
      speed: "Same day",
      maxAmount: "$1M",
      features: ["Direct relationship", "Quick approvals", "Industry expertise"]
    },
    {
      name: "ROK Financial",
      type: "Network Partner",
      specialties: ["SBA Loans", "Commercial Real Estate", "Business Acquisitions"],
      rate: "SBA rates available",
      speed: "5-10 business days",
      maxAmount: "$5M+",
      features: ["SBA preferred", "Acquisition specialists", "Long-term relationships"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="Commercial Financing Hub - Get Funded Fast | Laundry Guys"
        description="Access $50K-$2.5M through our multi-tier lending network. 24-48 hour approvals for equipment, working capital, and business acquisitions."
      />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Commercial Financing Hub
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Access $50K-$2.5M through our exclusive multi-tier lending network. 
            Skip bank rejections and get funded in 24-48 hours.
          </p>
          <div className="flex justify-center gap-6 text-lg">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              24-48 Hour Approvals
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Zero Upfront Fees
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Up to $2.5M Available
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Application Form */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-teal-200 dark:border-teal-800">
              <CardHeader>
                <CardTitle className="text-2xl text-teal-700 dark:text-teal-400">
                  Funding Application
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-300">
                  Complete the form below for instant pre-qualification through our lender network
                </p>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="businessName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Business Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your business name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="ownerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Owner Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fundingAmount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Funding Amount Needed</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select amount range" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                                  <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                                  <SelectItem value="250k-500k">$250K - $500K</SelectItem>
                                  <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                                  <SelectItem value="1m-2.5m">$1M - $2.5M</SelectItem>
                                  <SelectItem value="2.5m+">$2.5M+</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fundingPurpose"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Funding Purpose</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select purpose" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="equipment">Equipment Purchase</SelectItem>
                                  <SelectItem value="working-capital">Working Capital</SelectItem>
                                  <SelectItem value="real-estate">Real Estate Purchase</SelectItem>
                                  <SelectItem value="acquisition">Business Acquisition</SelectItem>
                                  <SelectItem value="expansion">Business Expansion</SelectItem>
                                  <SelectItem value="refinancing">Debt Refinancing</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="annualRevenue"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Annual Revenue</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select revenue range" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="under-100k">Under $100K</SelectItem>
                                  <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                                  <SelectItem value="250k-500k">$250K - $500K</SelectItem>
                                  <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                                  <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                                  <SelectItem value="2m+">$2M+</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="timeInBusiness"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time in Business</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select time range" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="startup">Startup (0-1 year)</SelectItem>
                                  <SelectItem value="1-2-years">1-2 years</SelectItem>
                                  <SelectItem value="2-5-years">2-5 years</SelectItem>
                                  <SelectItem value="5-10-years">5-10 years</SelectItem>
                                  <SelectItem value="10+ years">10+ years</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="creditScore"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Personal Credit Score</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select credit range" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="excellent">Excellent (750+)</SelectItem>
                                  <SelectItem value="good">Good (700-749)</SelectItem>
                                  <SelectItem value="fair">Fair (650-699)</SelectItem>
                                  <SelectItem value="poor">Poor (600-649)</SelectItem>
                                  <SelectItem value="bad">Bad (Below 600)</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="collateral"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Available Collateral</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select collateral type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="real-estate">Real Estate</SelectItem>
                                  <SelectItem value="equipment">Equipment</SelectItem>
                                  <SelectItem value="inventory">Inventory</SelectItem>
                                  <SelectItem value="accounts-receivable">Accounts Receivable</SelectItem>
                                  <SelectItem value="personal-guarantee">Personal Guarantee Only</SelectItem>
                                  <SelectItem value="none">No Collateral</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="businessDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Description & Funding Use</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe your business, how you plan to use the funding, and any additional details that would help with your application..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-lg"
                      disabled={applyForFunding.isPending}
                    >
                      {applyForFunding.isPending ? "Submitting..." : "Submit Application for Pre-Qualification"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Nicholas Kremers & Benefits */}
          <div className="space-y-6">
            {/* Nicholas Kremers Card */}
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="text-blue-700 dark:text-blue-400 flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Your Financing Expert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <img 
                    src={nicholasKremersImagePath} 
                    alt="Nicholas Kremers" 
                    className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="font-bold text-lg">Nicholas Kremers</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Commercial Financing Consultant</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>25+ Years Industry Experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    <span>96.7% Client Success Rate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-500" />
                    <span>&lt;1 Hour Response Time</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-teal-500" />
                    <span>Direct Line: Available 24/7</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    "I personally review every application and match you with the optimal lender from our network. 
                    No automated decisions - just expert guidance."
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Benefits Card */}
            <Card className="border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="text-green-700 dark:text-green-400">
                  Why Choose Our Network?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">Multi-Tier Network</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Access to 100+ lenders through Levr, LendingClub, Lendflow partnerships
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">Zero Upfront Fees</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Commission paid only when your loan closes and funds
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">Smart Routing</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        AI-powered matching to optimal lender based on your profile
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-sm">Industry Expertise</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Specialized knowledge of laundromat and commercial real estate financing
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-yellow-200 dark:border-yellow-800">
              <CardHeader>
                <CardTitle className="text-yellow-700 dark:text-yellow-400">
                  Network Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-teal-600">$2.5M</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Max Funding</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">24-48h</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Approval Time</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">100+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Lenders</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">0%</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Upfront Fees</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Lender Network Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Our Multi-Tier Lender Network
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lenders.map((lender, index) => (
              <Card key={index} className="border-2 hover:border-teal-300 dark:hover:border-teal-700 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{lender.name}</CardTitle>
                    <Badge variant={lender.type === "Primary Network" ? "default" : "secondary"}>
                      {lender.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">Specialties:</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {lender.specialties.join(", ")}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-green-600">Rate:</div>
                        <div className="text-xs">{lender.rate}</div>
                      </div>
                      <div>
                        <div className="font-semibold text-blue-600">Speed:</div>
                        <div className="text-xs">{lender.speed}</div>
                      </div>
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-purple-600">Max: {lender.maxAmount}</div>
                    </div>
                    <div className="space-y-1">
                      {lender.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-xs">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Process Timeline */}
        <div className="mt-12 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Simple 4-Step Process
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-teal-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Apply</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Complete our simple application form in under 5 minutes
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Review</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Nicholas personally reviews and matches you with optimal lenders
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Decide</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Receive multiple offers and choose the best terms for your needs
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Fund</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Close your loan and receive funds to grow your business
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}