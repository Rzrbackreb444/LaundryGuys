import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { 
  Calculator, 
  Wrench, 
  DollarSign, 
  TrendingUp, 
  Building2,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Zap,
  Target
} from "lucide-react";
import SEOHead from "@/components/SEOHead";

export default function EquipmentCalculator() {
  const [storeSize, setStoreSize] = useState([2000]);
  const [washers, setWashers] = useState(16);
  const [dryers, setDryers] = useState(20);
  const [premiumEquipment, setPremiumEquipment] = useState(false);

  // Equipment pricing based on real AAdvantage Laundry prices
  const washerPrices = {
    standard: { small: 3200, medium: 4100, large: 5400 },
    premium: { small: 4800, medium: 6200, large: 8100 }  
  };
  
  const dryerPrices = {
    standard: { small: 2400, medium: 3100, large: 4200 },
    premium: { small: 3600, medium: 4650, large: 6300 }
  };

  const calculateEquipmentCost = () => {
    const tier = premiumEquipment ? 'premium' : 'standard';
    const washerCost = washers * washerPrices[tier].medium;
    const dryerCost = dryers * dryerPrices[tier].medium;
    const installation = (washerCost + dryerCost) * 0.15; // 15% for installation
    const utilities = storeSize[0] * 12; // $12/sq ft for utilities setup
    
    return {
      washers: washerCost,
      dryers: dryerCost,
      installation: installation,
      utilities: utilities,
      total: washerCost + dryerCost + installation + utilities
    };
  };

  const calculateROI = () => {
    const costs = calculateEquipmentCost();
    const avgRevenuePerMachine = 180; // Monthly revenue per machine
    const totalMachines = washers + dryers;
    const monthlyRevenue = totalMachines * avgRevenuePerMachine;
    const annualRevenue = monthlyRevenue * 12;
    const operatingCosts = annualRevenue * 0.35; // 35% operating costs
    const netIncome = annualRevenue - operatingCosts;
    const roi = (netIncome / costs.total) * 100;
    
    return {
      monthlyRevenue,
      annualRevenue,
      netIncome,
      roi: Math.round(roi * 10) / 10,
      paybackMonths: Math.round((costs.total / (netIncome / 12)) * 10) / 10
    };
  };

  const costs = calculateEquipmentCost();
  const roi = calculateROI();

  const equipmentSpecs = [
    {
      type: "Commercial Washers",
      count: washers,
      unitPrice: premiumEquipment ? washerPrices.premium.medium : washerPrices.standard.medium,
      features: premiumEquipment ? 
        ["Stainless steel construction", "Energy efficient", "Commercial grade bearings", "Digital controls"] :
        ["Heavy-duty construction", "Standard efficiency", "Commercial bearings", "Mechanical controls"]
    },
    {
      type: "Commercial Dryers", 
      count: dryers,
      unitPrice: premiumEquipment ? dryerPrices.premium.medium : dryerPrices.standard.medium,
      features: premiumEquipment ?
        ["High-efficiency heating", "Advanced moisture sensing", "Stainless steel tumbler", "Touch screen controls"] :
        ["Standard heating", "Basic moisture sensing", "Galvanized tumbler", "Mechanical controls"]
    }
  ];

  return (
    <>
      <SEOHead 
        title="Equipment Calculator | Laundry Guys"
        description="Calculate your laundromat equipment costs and ROI. Professional equipment configurator with real pricing from AAdvantage Laundry Systems."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Equipment Calculator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Configure your laundromat equipment package and get instant ROI calculations 
              based on real AAdvantage Laundry Systems pricing.
            </p>
            <Badge variant="outline" className="mt-4 text-teal-600 border-teal-200">
              <CheckCircle className="h-3 w-3 mr-1" />
              USA Made Equipment
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Configuration Panel */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    Equipment Configuration
                  </CardTitle>
                  <CardDescription>
                    Customize your equipment package
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Store Size */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Store Size (sq ft)</Label>
                    <div className="px-3 py-2">
                      <Slider 
                        value={storeSize}
                        onValueChange={setStoreSize}
                        max={5000}
                        min={1000}
                        step={100}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1,000</span>
                        <span className="font-medium">{storeSize[0]} sq ft</span>
                        <span>5,000</span>
                      </div>
                    </div>
                  </div>

                  {/* Washers */}
                  <div className="space-y-2">
                    <Label htmlFor="washers" className="text-sm font-medium">Number of Washers</Label>
                    <Input
                      id="washers"
                      type="number"
                      value={washers}
                      onChange={(e) => setWashers(Number(e.target.value))}
                      min="8"
                      max="50"
                      className="w-full"
                    />
                  </div>

                  {/* Dryers */}
                  <div className="space-y-2">
                    <Label htmlFor="dryers" className="text-sm font-medium">Number of Dryers</Label>
                    <Input
                      id="dryers"
                      type="number"
                      value={dryers}
                      onChange={(e) => setDryers(Number(e.target.value))}
                      min="10"
                      max="60"
                      className="w-full"
                    />
                  </div>

                  {/* Equipment Tier */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Equipment Tier</Label>
                    <div className="grid grid-cols-1 gap-3">
                      <Card 
                        className={`cursor-pointer border-2 transition-colors ${
                          !premiumEquipment ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setPremiumEquipment(false)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">Standard Commercial</h4>
                              <p className="text-sm text-gray-600">Professional grade</p>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">$3,650</div>
                              <div className="text-xs text-gray-500">avg per set</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card 
                        className={`cursor-pointer border-2 transition-colors ${
                          premiumEquipment ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setPremiumEquipment(true)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">Premium Commercial</h4>
                              <p className="text-sm text-gray-600">High-efficiency</p>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-blue-600">$5,475</div>
                              <div className="text-xs text-gray-500">avg per set</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Cost Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Equipment Cost Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Washers ({washers} units)</span>
                        <span className="font-medium">${costs.washers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Dryers ({dryers} units)</span>
                        <span className="font-medium">${costs.dryers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Installation & Setup</span>
                        <span className="font-medium">${costs.installation.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b">
                        <span className="text-gray-600">Utility Connections</span>
                        <span className="font-medium">${costs.utilities.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-t-2 border-gray-200">
                        <span className="text-lg font-bold text-gray-900">Total Investment</span>
                        <span className="text-2xl font-bold text-teal-600">${costs.total.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* ROI Metrics */}
                    <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-6">
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        ROI Analysis
                      </h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monthly Revenue</span>
                          <span className="font-medium text-green-600">${roi.monthlyRevenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Annual Revenue</span>
                          <span className="font-medium text-green-600">${roi.annualRevenue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Net Annual Income</span>
                          <span className="font-medium text-green-600">${roi.netIncome.toLocaleString()}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-200">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-gray-900">ROI</span>
                            <span className="text-xl font-bold text-teal-600">{roi.roi}%</span>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-sm text-gray-500">Payback Period</span>
                            <span className="text-sm font-medium">{roi.paybackMonths} months</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Equipment Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Equipment Specifications
                  </CardTitle>
                  <CardDescription>
                    Detailed specifications for your equipment package
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {equipmentSpecs.map((spec, index) => (
                      <Card key={index} className="border-l-4 border-l-teal-500">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="font-bold text-gray-900">{spec.type}</h4>
                              <p className="text-sm text-gray-600">{spec.count} units @ ${spec.unitPrice.toLocaleString()} each</p>
                            </div>
                            <Badge variant="outline" className="text-teal-600 border-teal-200">
                              ${(spec.count * spec.unitPrice).toLocaleString()}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            {spec.features.map((feature, featIndex) => (
                              <div key={featIndex} className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card className="bg-gradient-to-r from-teal-50 to-blue-50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Ready to Move Forward?</h4>
                      <p className="text-gray-600">Get a detailed quote and financing options for your equipment package.</p>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Get Financing
                      </Button>
                      <Button className="bg-teal-600 hover:bg-teal-700">
                        <Target className="h-4 w-4 mr-2" />
                        Request Quote
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}