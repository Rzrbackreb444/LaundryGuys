import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { industryTemplates, type IndustryConfig, calculateRevenuePotential } from '../../../shared/industryConfig';
import { Settings, Palette, DollarSign, Users, Rocket, Download, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function WhiteLabelConfigurator() {
  const { toast } = useToast();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('laundromat');
  const [config, setConfig] = useState<IndustryConfig>(industryTemplates.laundromat);
  const [customization, setCustomization] = useState({
    primaryColor: '#0ea5e9',
    secondaryColor: '#0f766e',
    industryTagline: '',
    metaDescription: '',
    expertName: '',
    expertAge: 45,
    expertExperience: 20,
    setupFee: 75000,
    transactionVolume: 1000000
  });

  const industryOptions = [
    { id: 'laundromat', name: 'Laundromat Equipment', market: '$14.2B', growth: '6.9%' },
    { id: 'auto', name: 'Auto Repair Equipment', market: '$23.13B', growth: '8.9%' },
    { id: 'restaurant', name: 'Restaurant Equipment', market: '$8.76B', growth: '7.9%' },
    { id: 'medical', name: 'Medical Equipment', market: '$81.32B', growth: '10%' },
    { id: 'hvac', name: 'HVAC Equipment', market: '$40B', growth: '6.5%' },
    { id: 'fitness', name: 'Fitness Equipment', market: '$30B', growth: '5.8%' },
    { id: 'construction', name: 'Construction Equipment', market: '$80B', growth: '7.2%' }
  ];

  const handleIndustryChange = (industryId: string) => {
    setSelectedIndustry(industryId);
    if (industryTemplates[industryId]) {
      setConfig(industryTemplates[industryId]);
      setCustomization(prev => ({
        ...prev,
        primaryColor: industryTemplates[industryId].branding.primaryColor,
        secondaryColor: industryTemplates[industryId].branding.secondaryColor,
        industryTagline: industryTemplates[industryId].branding.industryTagline,
        metaDescription: industryTemplates[industryId].branding.metaDescription,
        expertName: industryTemplates[industryId].expert.name,
        expertAge: industryTemplates[industryId].expert.age,
        expertExperience: industryTemplates[industryId].expert.experienceYears,
        setupFee: industryTemplates[industryId].licensing.setupFee
      }));
    }
  };

  const generatePackage = () => {
    const packageData = {
      ...config,
      branding: {
        ...config.branding,
        primaryColor: customization.primaryColor,
        secondaryColor: customization.secondaryColor,
        industryTagline: customization.industryTagline || config.branding.industryTagline,
        metaDescription: customization.metaDescription || config.branding.metaDescription
      },
      expert: {
        ...config.expert,
        name: customization.expertName || config.expert.name,
        age: customization.expertAge,
        experienceYears: customization.expertExperience
      },
      licensing: {
        ...config.licensing,
        setupFee: customization.setupFee
      }
    };

    // Simulate package generation
    const blob = new Blob([JSON.stringify(packageData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedIndustry}-marketplace-config.json`;
    a.click();

    toast({
      title: "White-Label Package Generated!",
      description: `${config.name} marketplace configuration downloaded successfully.`
    });
  };

  const estimatedRevenue = calculateRevenuePotential(selectedIndustry, customization.transactionVolume);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-blue-600" />
            White-Label Marketplace Configurator
          </CardTitle>
          <p className="text-gray-600">
            Configure and deploy industry-specific marketplaces in 30 days with proven templates
          </p>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="industry" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="industry">Industry</TabsTrigger>
              <TabsTrigger value="branding">Branding</TabsTrigger>
              <TabsTrigger value="expert">Expert</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            
            <TabsContent value="industry" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {industryOptions.map((industry) => (
                  <Card 
                    key={industry.id} 
                    className={`cursor-pointer transition-all ${selectedIndustry === industry.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}
                    onClick={() => handleIndustryChange(industry.id)}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{industry.name}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="outline">{industry.market}</Badge>
                        <Badge variant="secondary">{industry.growth} CAGR</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {industryTemplates[industry.id] && (
                        <div className="text-sm text-gray-600">
                          Revenue Potential: {industryTemplates[industry.id].marketData.revenuePotential}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {config && (
                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-700">{config.name} - Market Intelligence</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Key Market Trends:</h4>
                        <ul className="space-y-1 text-sm">
                          {config.marketData.keyTrends.map((trend, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full" />
                              {trend}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Competitor Gaps:</h4>
                        <ul className="space-y-1 text-sm">
                          {config.marketData.competitorGaps.map((gap, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full" />
                              {gap}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="branding" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="w-5 h-5" />
                      Color Scheme
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="primaryColor">Primary Color</Label>
                      <div className="flex gap-2 mt-1">
                        <Input
                          id="primaryColor"
                          type="color"
                          value={customization.primaryColor}
                          onChange={(e) => setCustomization(prev => ({ ...prev, primaryColor: e.target.value }))}
                          className="w-16 h-10"
                        />
                        <Input
                          value={customization.primaryColor}
                          onChange={(e) => setCustomization(prev => ({ ...prev, primaryColor: e.target.value }))}
                          placeholder="#0ea5e9"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="secondaryColor">Secondary Color</Label>
                      <div className="flex gap-2 mt-1">
                        <Input
                          id="secondaryColor"
                          type="color"
                          value={customization.secondaryColor}
                          onChange={(e) => setCustomization(prev => ({ ...prev, secondaryColor: e.target.value }))}
                          className="w-16 h-10"
                        />
                        <Input
                          value={customization.secondaryColor}
                          onChange={(e) => setCustomization(prev => ({ ...prev, secondaryColor: e.target.value }))}
                          placeholder="#0f766e"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>SEO & Messaging</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="tagline">Industry Tagline</Label>
                      <Input
                        id="tagline"
                        value={customization.industryTagline}
                        onChange={(e) => setCustomization(prev => ({ ...prev, industryTagline: e.target.value }))}
                        placeholder={config?.branding.industryTagline}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="metaDescription">Meta Description</Label>
                      <Textarea
                        id="metaDescription"
                        value={customization.metaDescription}
                        onChange={(e) => setCustomization(prev => ({ ...prev, metaDescription: e.target.value }))}
                        placeholder={config?.branding.metaDescription}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="expert" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Industry Expert Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expertName">Expert Name</Label>
                      <Input
                        id="expertName"
                        value={customization.expertName}
                        onChange={(e) => setCustomization(prev => ({ ...prev, expertName: e.target.value }))}
                        placeholder={config?.expert.name}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="expertAge">Age</Label>
                      <Input
                        id="expertAge"
                        type="number"
                        value={customization.expertAge}
                        onChange={(e) => setCustomization(prev => ({ ...prev, expertAge: parseInt(e.target.value) }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="expertExperience">Years of Experience</Label>
                      <Input
                        id="expertExperience"
                        type="number"
                        value={customization.expertExperience}
                        onChange={(e) => setCustomization(prev => ({ ...prev, expertExperience: parseInt(e.target.value) }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="consultationRate">Consultation Rate ($/hour)</Label>
                      <Input
                        id="consultationRate"
                        type="number"
                        value={config?.expert.consultationRate}
                        readOnly
                        className="bg-gray-50"
                      />
                    </div>
                  </div>
                  
                  {config && (
                    <div>
                      <Label>Expert Credentials</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {config.expert.credentials.map((credential, index) => (
                          <Badge key={index} variant="outline">{credential}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="pricing" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      License Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="setupFee">Setup Fee ($)</Label>
                      <Input
                        id="setupFee"
                        type="number"
                        value={customization.setupFee}
                        onChange={(e) => setCustomization(prev => ({ ...prev, setupFee: parseInt(e.target.value) }))}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="transactionVolume">Projected Annual Volume ($)</Label>
                      <Input
                        id="transactionVolume"
                        type="number"
                        value={customization.transactionVolume}
                        onChange={(e) => setCustomization(prev => ({ ...prev, transactionVolume: parseInt(e.target.value) }))}
                      />
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monthly License:</span>
                        <span>${config?.licensing.monthlyLicense.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revenue Share (Tier 1):</span>
                        <span>{config?.licensing.revenueShareTier1}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revenue Share (Tier 2):</span>
                        <span>{config?.licensing.revenueShareTier2}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Revenue Share (Tier 3):</span>
                        <span>{config?.licensing.revenueShareTier3}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Projections</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">
                          ${estimatedRevenue.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Annual Revenue Share</div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Setup Revenue:</span>
                          <span>${customization.setupFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Annual License:</span>
                          <span>${((config?.licensing.monthlyLicense || 0) * 12).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Year 1:</span>
                          <span className="font-bold">
                            ${(customization.setupFee + (config?.licensing.monthlyLicense || 0) * 12 + estimatedRevenue).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="preview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Configuration Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div 
                    className="border rounded-lg p-6 space-y-4"
                    style={{ 
                      borderColor: customization.primaryColor,
                      background: `linear-gradient(135deg, ${customization.primaryColor}10, ${customization.secondaryColor}10)`
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-xl"
                        style={{ backgroundColor: customization.primaryColor }}
                      >
                        {config?.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold" style={{ color: customization.primaryColor }}>
                          {config?.name}
                        </h3>
                        <p className="text-gray-600">
                          {customization.industryTagline || config?.branding.industryTagline}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <div className="text-2xl font-bold" style={{ color: customization.primaryColor }}>
                          {config?.marketData.marketSize}
                        </div>
                        <div className="text-sm text-gray-600">Market Size</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <div className="text-2xl font-bold" style={{ color: customization.secondaryColor }}>
                          {config?.marketData.growthRate}
                        </div>
                        <div className="text-sm text-gray-600">Growth Rate</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                        <div className="text-2xl font-bold text-green-600">
                          ${estimatedRevenue.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Revenue Share</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mt-6">
                    <Button onClick={generatePackage} className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Generate Package
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Rocket className="w-4 h-4" />
                      Deploy Marketplace
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}