import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, Coins, Settings, Calculator } from "lucide-react";
import { 
  DualChoiceConfig as DualChoiceConfigType, 
  INDUSTRY_TEMPLATES, 
  updateCapitalRates,
  updateTokenPricing,
  switchPricingModel,
  calculateCapitalReturn,
  calculateTokenValue,
  PricingModel
} from "../../../shared/dualChoiceConfig";

export default function DualChoiceConfig() {
  const [config, setConfig] = useState<DualChoiceConfigType>(INDUSTRY_TEMPLATES.laundromat);
  const [selectedIndustry, setSelectedIndustry] = useState("laundromat");

  const handleIndustryChange = (industry: string) => {
    setSelectedIndustry(industry);
    setConfig(INDUSTRY_TEMPLATES[industry]);
  };

  const handlePricingModelChange = (model: PricingModel) => {
    setConfig(switchPricingModel(config, model));
  };

  const handleCapitalRateUpdate = (type: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setConfig(updateCapitalRates(config, { [type]: numValue }));
  };

  const handleTokenPackageUpdate = (index: number, field: string, value: string) => {
    const numValue = field === 'title' ? value : (parseFloat(value) || 0);
    setConfig(updateTokenPricing(config, index, { [field]: numValue }));
  };

  const exampleCapitalReturn = calculateCapitalReturn(
    250000, // $250K deal
    36,     // 36 months
    config.capitalOption,
    'equipment'
  );

  const exampleTokenValue = calculateTokenValue(
    500, // 500 tokens used
    config.tokenOption
  );

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-teal-600">Dual Choice Configuration</h1>
        <p className="text-lg text-gray-600">
          Choose between Real Capital or Token-based pricing. Edit all values to fit your business model.
        </p>
      </div>

      {/* Industry Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Industry & Partnership Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Industry Template</Label>
              <Select value={selectedIndustry} onValueChange={handleIndustryChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="laundromat">Laundromat</SelectItem>
                  <SelectItem value="autorepair">Auto Repair</SelectItem>
                  <SelectItem value="restaurant">Restaurant</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Partner Name</Label>
              <Input 
                value={config.partnerName}
                onChange={(e) => setConfig({...config, partnerName: e.target.value})}
              />
            </div>
            <div>
              <Label>Pricing Model</Label>
              <Select value={config.pricingModel} onValueChange={handlePricingModelChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="capital">Real Capital Only</SelectItem>
                  <SelectItem value="tokens">Tokens Only</SelectItem>
                  <SelectItem value="hybrid">Both Options</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Model Options */}
      <Tabs value={config.pricingModel === 'capital' ? 'capital' : 'options'} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="capital" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Real Capital Model
          </TabsTrigger>
          <TabsTrigger value="options" className="flex items-center gap-2">
            <Coins className="h-4 w-4" />
            Token Model & Options
          </TabsTrigger>
        </TabsList>

        <TabsContent value="capital" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Real Capital Configuration</CardTitle>
              <CardDescription>
                Edit your actual cash deployment terms and rates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Capital Amounts */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Available Capital</Label>
                  <Input 
                    type="number"
                    value={config.capitalOption.availableCapital}
                    onChange={(e) => setConfig({
                      ...config,
                      capitalOption: { ...config.capitalOption, availableCapital: parseInt(e.target.value) || 0 }
                    })}
                  />
                  <p className="text-sm text-gray-500">Total cash available</p>
                </div>
                <div>
                  <Label>Minimum Deal</Label>
                  <Input 
                    type="number"
                    value={config.capitalOption.minimumDeal}
                    onChange={(e) => setConfig({
                      ...config,
                      capitalOption: { ...config.capitalOption, minimumDeal: parseInt(e.target.value) || 0 }
                    })}
                  />
                </div>
                <div>
                  <Label>Maximum Deal</Label>
                  <Input 
                    type="number"
                    value={config.capitalOption.maximumDeal}
                    onChange={(e) => setConfig({
                      ...config,
                      capitalOption: { ...config.capitalOption, maximumDeal: parseInt(e.target.value) || 0 }
                    })}
                  />
                </div>
              </div>

              {/* Interest Rates */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Interest Rates (Annual %)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(config.capitalOption.interestRates).map(([type, rate]) => (
                    <div key={type}>
                      <Label className="capitalize">{type}</Label>
                      <Input 
                        type="number"
                        step="0.1"
                        value={rate}
                        onChange={(e) => handleCapitalRateUpdate(type, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Fees */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Fee Structure (%)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Origination Fee</Label>
                    <Input 
                      type="number"
                      step="0.1"
                      value={config.capitalOption.fees.originationFee}
                      onChange={(e) => setConfig({
                        ...config,
                        capitalOption: {
                          ...config.capitalOption,
                          fees: { ...config.capitalOption.fees, originationFee: parseFloat(e.target.value) || 0 }
                        }
                      })}
                    />
                  </div>
                  <div>
                    <Label>Platform Fee</Label>
                    <Input 
                      type="number"
                      step="0.1"
                      value={config.capitalOption.fees.platformFee}
                      onChange={(e) => setConfig({
                        ...config,
                        capitalOption: {
                          ...config.capitalOption,
                          fees: { ...config.capitalOption.fees, platformFee: parseFloat(e.target.value) || 0 }
                        }
                      })}
                    />
                  </div>
                  <div>
                    <Label>Success Fee</Label>
                    <Input 
                      type="number"
                      step="0.1"
                      value={config.capitalOption.fees.successFee}
                      onChange={(e) => setConfig({
                        ...config,
                        capitalOption: {
                          ...config.capitalOption,
                          fees: { ...config.capitalOption.fees, successFee: parseFloat(e.target.value) || 0 }
                        }
                      })}
                    />
                  </div>
                </div>
              </div>

              {/* Example Calculation */}
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <Calculator className="h-5 w-5" />
                    Example: $250K Equipment Deal (36 months)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Monthly Payment:</span>
                      <p className="text-lg">${exampleCapitalReturn.monthlyPayment.toFixed(2)}</p>
                    </div>
                    <div>
                      <span className="font-semibold">Total Return:</span>
                      <p className="text-lg">${exampleCapitalReturn.totalReturn.toFixed(0)}</p>
                    </div>
                    <div>
                      <span className="font-semibold">Platform Fee:</span>
                      <p className="text-lg">${exampleCapitalReturn.platformFee.toFixed(0)}</p>
                    </div>
                    <div>
                      <span className="font-semibold">Your Profit:</span>
                      <p className="text-lg text-green-600">${exampleCapitalReturn.partnerProfit.toFixed(0)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="options" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Token Package Configuration</CardTitle>
              <CardDescription>
                Edit your token packages and pricing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {config.tokenOption.packages.map((pkg, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{pkg.title}</Badge>
                    {index === 1 && <Badge className="bg-teal-100 text-teal-700">Most Popular</Badge>}
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label>Package Name</Label>
                      <Input 
                        value={pkg.title}
                        onChange={(e) => handleTokenPackageUpdate(index, 'title', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Tokens</Label>
                      <Input 
                        type="number"
                        value={pkg.tokens}
                        onChange={(e) => handleTokenPackageUpdate(index, 'tokens', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Price ($)</Label>
                      <Input 
                        type="number"
                        value={pkg.price}
                        onChange={(e) => handleTokenPackageUpdate(index, 'price', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Bonus Tokens</Label>
                      <Input 
                        type="number"
                        value={pkg.bonus}
                        onChange={(e) => handleTokenPackageUpdate(index, 'bonus', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p>Total Value: {pkg.tokens + pkg.bonus} tokens for ${pkg.price}</p>
                    <p>Price per Token: ${(pkg.price / (pkg.tokens + pkg.bonus)).toFixed(3)}</p>
                  </div>
                </div>
              ))}

              {/* Service Costs */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Service Token Costs</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(config.tokenOption.serviceCosts).map(([service, cost]) => (
                    <div key={service}>
                      <Label className="capitalize">{service.replace(/([A-Z])/g, ' $1').trim()}</Label>
                      <Input 
                        type="number"
                        value={cost.toString()}
                        onChange={(e) => setConfig({
                          ...config,
                          tokenOption: {
                            ...config.tokenOption,
                            serviceCosts: { 
                              ...config.tokenOption.serviceCosts, 
                              [service]: parseInt(e.target.value) || 0 
                            }
                          }
                        })}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Example Token Usage */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Calculator className="h-5 w-5" />
                    Example: 500 Token Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    Cost to customer: <span className="font-semibold text-blue-600">${exampleTokenValue.toFixed(2)}</span>
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Based on optimal package selection with bonuses
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Partnership Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Partnership Terms</CardTitle>
          <CardDescription>Edit your white label partnership structure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Setup Fee ($)</Label>
              <Input 
                type="number"
                value={config.partnership.setupFee}
                onChange={(e) => setConfig({
                  ...config,
                  partnership: { ...config.partnership, setupFee: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            <div>
              <Label>Monthly Fee ($)</Label>
              <Input 
                type="number"
                value={config.partnership.monthlyFee}
                onChange={(e) => setConfig({
                  ...config,
                  partnership: { ...config.partnership, monthlyFee: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            <div>
              <Label>Platform Percentage (%)</Label>
              <Input 
                type="number"
                step="0.1"
                value={config.partnership.platformPercentage}
                onChange={(e) => setConfig({
                  ...config,
                  partnership: { ...config.partnership, platformPercentage: parseFloat(e.target.value) || 0 }
                })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Configuration */}
      <div className="flex justify-center gap-4">
        <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
          Save Configuration
        </Button>
        <Button variant="outline" size="lg">
          Export JSON
        </Button>
        <Button variant="outline" size="lg">
          Reset to Template
        </Button>
      </div>
    </div>
  );
}