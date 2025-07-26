import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Coins, 
  Zap, 
  Package, 
  Crown, 
  Calculator,
  MapPin,
  Wrench,
  Store,
  Users,
  CreditCard,
  Gift,
  TrendingUp,
  Star,
  Sparkles
} from "lucide-react";

export default function CreditsSystem() {
  const [selectedPlan, setSelectedPlan] = useState("professional");
  const [userCredits, setUserCredits] = useState(1250);

  const creditPackages = [
    {
      id: "starter",
      name: "Starter Pack",
      credits: 500,
      price: 49,
      bonus: 2,
      popular: false,
      description: "Perfect for single location owners",
      features: ["5 AI Location Analyses", "16 Service Tech Diagnoses", "Basic marketplace access"]
    },
    {
      id: "professional", 
      name: "Professional Pack",
      credits: 2000,
      price: 189,
      bonus: 5,
      popular: true,
      description: "Most popular for growing businesses",
      features: ["20 AI Location Analyses", "66 Service Tech Diagnoses", "Premium marketplace features", "Priority support"]
    },
    {
      id: "enterprise",
      name: "Enterprise Pack", 
      credits: 10000,
      price: 899,
      bonus: 11,
      popular: false,
      description: "Best value for large operations",
      features: ["100 AI Location Analyses", "333 Service Tech Diagnoses", "Unlimited marketplace listings", "Dedicated account manager"]
    }
  ];

  const servicesPricing = [
    {
      category: "AI Analysis",
      services: [
        { name: "AI Location Analysis", credits: 50, price: "$5.00", description: "Complete demographic and financial analysis", icon: MapPin },
        { name: "AI Service Tech Diagnosis", credits: 30, price: "$3.00", description: "Equipment troubleshooting and repair guides", icon: Wrench },
        { name: "Market Competition Report", credits: 40, price: "$4.00", description: "Competitor analysis and positioning", icon: TrendingUp }
      ]
    },
    {
      category: "Marketplace",
      services: [
        { name: "Equipment Listing", credits: 100, price: "$10.00", description: "30-day premium equipment listing", icon: Package },
        { name: "Business Marketplace Post", credits: 75, price: "$7.50", description: "Laundromat business for sale listing", icon: Store },
        { name: "Featured Listing Boost", credits: 25, price: "$2.50", description: "3-day featured placement", icon: Star }
      ]
    },
    {
      category: "Consulting",
      services: [
        { name: "Expert Consultation Hour", credits: 200, price: "$20.00", description: "1-on-1 session with industry expert", icon: Users },
        { name: "Business Plan Review", credits: 150, price: "$15.00", description: "Professional business plan analysis", icon: Calculator },
        { name: "Premium Expert Session", credits: 300, price: "$30.00", description: "Direct consultation with $2M+ proven industry expert", icon: Crown }
      ]
    }
  ];

  const usageStats = {
    thisMonth: 285,
    lastMonth: 340,
    totalUsed: 8750,
    favoriteService: "AI Location Analysis"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">LaundryGuys Credits</h1>
              <p className="text-xl text-slate-300">Pay-as-you-go credits for all platform services</p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-3 mb-2">
                <Coins className="h-8 w-8 text-amber-400" />
                <div className="text-3xl font-bold text-amber-400">{userCredits.toLocaleString()}</div>
              </div>
              <div className="text-sm text-slate-400">Available Credits</div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-400 mb-1">{usageStats.thisMonth}</div>
                <div className="text-sm text-slate-400">Credits This Month</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">{usageStats.totalUsed.toLocaleString()}</div>
                <div className="text-sm text-slate-400">Total Credits Used</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">
                  {((usageStats.lastMonth - usageStats.thisMonth) / usageStats.lastMonth * 100).toFixed(0)}%
                </div>
                <div className="text-sm text-slate-400">Usage Change</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-purple-400 mb-1">{usageStats.favoriteService}</div>
                <div className="text-sm text-slate-400">Most Used Service</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="packages" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="packages">Credit Packages</TabsTrigger>
            <TabsTrigger value="pricing">Service Pricing</TabsTrigger>
            <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="packages" className="space-y-8">
            {/* Credit Packages */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Choose Your Credit Package</h2>
              <p className="text-xl text-slate-300">Flexible pricing that scales with your business</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {creditPackages.map((pkg) => (
                <Card 
                  key={pkg.id}
                  className={`relative bg-slate-800/50 border-slate-700/50 ${
                    pkg.popular ? 'ring-2 ring-amber-500' : ''
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-amber-500 text-slate-900 font-semibold">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <CardTitle className="text-white text-xl">{pkg.name}</CardTitle>
                    <CardDescription className="text-slate-300">{pkg.description}</CardDescription>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center space-x-2">
                        <Coins className="h-6 w-6 text-amber-400" />
                        <span className="text-3xl font-bold text-white">{pkg.credits.toLocaleString()}</span>
                        <span className="text-slate-400">credits</span>
                      </div>
                      <div className="text-2xl font-bold text-amber-400">${pkg.price}</div>
                      {pkg.bonus > 0 && (
                        <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                          <Gift className="h-3 w-3 mr-1" />
                          {pkg.bonus}% Bonus Credits
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {pkg.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-slate-300">
                          <Zap className="h-4 w-4 text-amber-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      className={`w-full ${
                        pkg.popular 
                          ? 'bg-amber-500 hover:bg-amber-600 text-slate-900' 
                          : 'bg-slate-700 hover:bg-slate-600 text-white'
                      } font-semibold`}
                      onClick={() => setSelectedPlan(pkg.id)}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Purchase Credits
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Enterprise Custom */}
            <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
              <CardContent className="p-8 text-center">
                <Crown className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Need More Credits?</h3>
                <p className="text-slate-300 mb-4">
                  Custom enterprise packages available with volume discounts up to 25%
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold">
                  Contact Enterprise Sales
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Service Pricing</h2>
              <p className="text-xl text-slate-300">Transparent credit pricing for all platform services</p>
            </div>

            {servicesPricing.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-4">
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service, serviceIndex) => (
                    <Card key={serviceIndex} className="bg-slate-800/50 border-slate-700/50">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="p-2 bg-amber-500/10 rounded-lg">
                            <service.icon className="h-6 w-6 text-amber-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{service.name}</h4>
                            <p className="text-sm text-slate-400">{service.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Coins className="h-4 w-4 text-amber-400" />
                            <span className="text-lg font-bold text-white">{service.credits}</span>
                            <span className="text-sm text-slate-400">credits</span>
                          </div>
                          <div className="text-lg font-semibold text-amber-400">{service.price}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="usage" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Usage Analytics</h2>
              <p className="text-xl text-slate-300">Track your credit usage and optimize spending</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Monthly Usage Trend</CardTitle>
                  <CardDescription className="text-slate-300">
                    Credit consumption over the last 6 months
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { month: "Jan", usage: 320, percentage: 85 },
                      { month: "Feb", usage: 280, percentage: 75 },
                      { month: "Mar", usage: 410, percentage: 95 },
                      { month: "Apr", usage: 365, percentage: 90 },
                      { month: "May", usage: 340, percentage: 88 },
                      { month: "Jun", usage: 285, percentage: 78 }
                    ].map((data, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">{data.month}</span>
                          <span className="text-amber-400 font-semibold">{data.usage} credits</span>
                        </div>
                        <Progress value={data.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Service Breakdown</CardTitle>
                  <CardDescription className="text-slate-300">
                    How you're using your credits this month
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { service: "AI Location Analysis", credits: 150, percentage: 53, color: "bg-amber-500" },
                      { service: "Service Tech Diagnosis", credits: 90, percentage: 32, color: "bg-blue-500" },
                      { service: "Equipment Listings", credits: 30, percentage: 11, color: "bg-green-500" },
                      { service: "Consulting Sessions", credits: 15, percentage: 4, color: "bg-purple-500" }
                    ].map((data, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">{data.service}</span>
                          <span className="text-white font-semibold">{data.credits} credits ({data.percentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div 
                            className={`${data.color} h-2 rounded-full transition-all duration-500`}
                            style={{ width: `${data.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Optimization Suggestions */}
            <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-green-400" />
                  Optimization Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                    <div>
                      <div className="text-white font-semibold">Consider the Professional Pack</div>
                      <div className="text-slate-300 text-sm">Based on your usage, you'd save $23/month with bulk credits</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full mt-2"></div>
                    <div>
                      <div className="text-white font-semibold">Peak Usage Alert</div>
                      <div className="text-slate-300 text-sm">You typically use 40% more credits mid-month - plan accordingly</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                    <div>
                      <div className="text-white font-semibold">Unused Potential</div>
                      <div className="text-slate-300 text-sm">Try consulting services - high ROI for business growth</div>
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