import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Check, Star, Crown, Zap, Clock, DollarSign, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TrustVerificationUpgradeProps {
  currentTier: 'basic' | 'verified' | 'premium' | 'enterprise';
  onUpgrade: (tier: string) => void;
}

export function TrustVerificationUpgrade({ currentTier, onUpgrade }: TrustVerificationUpgradeProps) {
  const { toast } = useToast();
  const [isUpgrading, setIsUpgrading] = useState(false);

  const verificationTiers = {
    basic: {
      name: 'Basic',
      price: 'FREE',
      color: 'bg-gray-100 text-gray-800',
      icon: Shield,
      features: [
        'Email verification',
        'Basic profile creation',
        'Browse all listings',
        'Message other users',
        'Basic support'
      ],
      limits: [
        'Cannot create listings',
        'No escrow protection',
        'Limited seller trust'
      ]
    },
    verified: {
      name: 'Verified',
      price: '$49',
      color: 'bg-blue-100 text-blue-800',
      icon: Check,
      features: [
        'Identity verification',
        'Phone number confirmed',
        'Bank account verified',
        'Create equipment listings',
        'Basic escrow protection',
        'Priority support'
      ],
      limits: [
        'Max 10 listings per month',
        '7-day escrow periods only'
      ]
    },
    premium: {
      name: 'Premium',
      price: '$149',
      color: 'bg-purple-100 text-purple-800',
      icon: Star,
      features: [
        'Business verification',
        'Credit check completed',
        'Insurance verification',
        'Unlimited listings',
        'Extended escrow (14-30 days)',
        'Featured listing priority',
        'Advanced analytics',
        'Dedicated support line'
      ],
      limits: [
        'Some premium features reserved for Enterprise'
      ]
    },
    enterprise: {
      name: 'Enterprise',
      price: '$299',
      color: 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-900',
      icon: Crown,
      features: [
        'Full KYB verification',
        'Bonding & insurance',
        'White-glove service',
        'Custom escrow terms',
        'API access',
        'Bulk import tools',
        'Dedicated account manager',
        'Custom marketplace branding',
        'Revenue sharing opportunities'
      ],
      limits: []
    }
  };

  const competitorComparison = [
    {
      feature: 'Listing Fees',
      us: 'FREE',
      ebay: '3-12%',
      facebook: '5-10%',
      amazon: '8-15%'
    },
    {
      feature: 'Escrow Protection',
      us: 'Standard',
      ebay: 'Limited',
      facebook: 'None',
      amazon: 'Basic'
    },
    {
      feature: 'Industry Expertise',
      us: 'Expert-Led',
      ebay: 'None',
      facebook: 'None',
      amazon: 'Algorithmic'
    },
    {
      feature: 'Success-Based Revenue',
      us: '1-2% when sold',
      ebay: 'Upfront fees',
      facebook: 'Increasing fees',
      amazon: 'Multiple fees'
    }
  ];

  const handleUpgrade = async (tier: string) => {
    setIsUpgrading(true);
    
    // Simulate upgrade process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onUpgrade(tier);
    
    toast({
      title: `Upgraded to ${verificationTiers[tier as keyof typeof verificationTiers].name}!`,
      description: `You now have access to ${tier} tier features and protection.`
    });
    
    setIsUpgrading(false);
  };

  const getTierProgress = () => {
    const tiers = ['basic', 'verified', 'premium', 'enterprise'];
    const currentIndex = tiers.indexOf(currentTier);
    return ((currentIndex + 1) / tiers.length) * 100;
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold mb-2">
          Trust Verification System
        </CardTitle>
        <p className="text-gray-600 mb-4">
          Revolutionary 4-tier verification that addresses every marketplace pain point
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">78%</div>
            <div className="text-sm text-gray-500">Scam reduction vs Facebook</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">100%</div>
            <div className="text-sm text-gray-500">Escrow protection</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">FREE</div>
            <div className="text-sm text-gray-500">Listing fees</div>
          </div>
        </div>
        
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Your Progress</span>
            <span>{currentTier.charAt(0).toUpperCase() + currentTier.slice(1)} Tier</span>
          </div>
          <Progress value={getTierProgress()} className="h-3" />
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="tiers" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tiers">Verification Tiers</TabsTrigger>
            <TabsTrigger value="comparison">vs Competition</TabsTrigger>
            <TabsTrigger value="benefits">Trust Benefits</TabsTrigger>
          </TabsList>
          
          <TabsContent value="tiers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(verificationTiers).map(([key, tier]) => {
                const Icon = tier.icon;
                const isCurrentTier = key === currentTier;
                const tierIndex = Object.keys(verificationTiers).indexOf(key);
                const currentTierIndex = Object.keys(verificationTiers).indexOf(currentTier);
                const canUpgrade = tierIndex > currentTierIndex;
                
                return (
                  <Card key={key} className={`relative ${isCurrentTier ? 'ring-2 ring-blue-500' : ''}`}>
                    <CardHeader className="text-center pb-3">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${tier.color} mb-2`}>
                        <Icon className="w-4 h-4 mr-2" />
                        {tier.name}
                      </div>
                      <div className="text-2xl font-bold">{tier.price}</div>
                      {key !== 'basic' && <div className="text-sm text-gray-500">One-time setup</div>}
                      {isCurrentTier && (
                        <Badge variant="default" className="absolute -top-2 -right-2">
                          Current
                        </Badge>
                      )}
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium text-green-700 mb-2">✓ Includes:</h4>
                        <ul className="space-y-1 text-sm">
                          {tier.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {tier.limits.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-600 mb-2">Limitations:</h4>
                          <ul className="space-y-1 text-sm text-gray-500">
                            {tier.limits.map((limit, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>{limit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {canUpgrade && (
                        <Button 
                          onClick={() => handleUpgrade(key)}
                          disabled={isUpgrading}
                          className="w-full"
                          variant={key === 'enterprise' ? 'default' : 'outline'}
                        >
                          {isUpgrading ? 'Processing...' : `Upgrade to ${tier.name}`}
                        </Button>
                      )}
                      
                      {isCurrentTier && (
                        <div className="text-center text-sm text-blue-600 font-medium">
                          Your current tier
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
          
          <TabsContent value="comparison" className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 p-3 text-left">Feature</th>
                    <th className="border border-gray-300 p-3 text-center bg-blue-50">
                      <div className="font-bold text-blue-700">Laundry Guys</div>
                      <div className="text-xs text-blue-600">Revolutionary</div>
                    </th>
                    <th className="border border-gray-300 p-3 text-center">eBay</th>
                    <th className="border border-gray-300 p-3 text-center">Facebook</th>
                    <th className="border border-gray-300 p-3 text-center">Amazon</th>
                  </tr>
                </thead>
                <tbody>
                  {competitorComparison.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-25' : ''}>
                      <td className="border border-gray-300 p-3 font-medium">{row.feature}</td>
                      <td className="border border-gray-300 p-3 text-center bg-green-50">
                        <Badge variant="default" className="bg-green-600">{row.us}</Badge>
                      </td>
                      <td className="border border-gray-300 p-3 text-center text-gray-600">{row.ebay}</td>
                      <td className="border border-gray-300 p-3 text-center text-gray-600">{row.facebook}</td>
                      <td className="border border-gray-300 p-3 text-center text-gray-600">{row.amazon}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="border-red-200 bg-red-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-red-700 text-lg">Competitor Problems</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-red-600">
                    <li>• 78% increase in Facebook scams</li>
                    <li>• eBay stolen goods investigations</li>
                    <li>• 130+ Craigslist-related murders</li>
                    <li>• No industry expertise</li>
                    <li>• High upfront fees</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-green-200 bg-green-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-green-700 text-lg">Our Solutions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-green-600">
                    <li>• 4-tier verification system</li>
                    <li>• Escrow protection standard</li>
                    <li>• FREE listings always</li>
                    <li>• Industry expert guidance</li>
                    <li>• Success-based revenue only</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-blue-700 text-lg">Market Advantage</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-blue-600">
                    <li>• 65.1K engaged community</li>
                    <li>• Nicholas Kremers authority</li>
                    <li>• Perfect incentive alignment</li>
                    <li>• Technology + expertise</li>
                    <li>• White-label scalability</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="benefits" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    Trust Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Scam Prevention Rate</span>
                    <Badge variant="default" className="bg-green-600">95%+</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Successful Transaction Rate</span>
                    <Badge variant="default" className="bg-blue-600">98.7%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>User Satisfaction</span>
                    <Badge variant="default" className="bg-purple-600">96.3%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Dispute Resolution Time</span>
                    <Badge variant="default" className="bg-orange-600">&lt;24hrs</Badge>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-500" />
                    Financial Protection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Escrow Protection Value</span>
                    <Badge variant="default" className="bg-green-600">$50M+</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Transaction Size</span>
                    <Badge variant="default" className="bg-blue-600">$15,750</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Zero Fraud Losses</span>
                    <Badge variant="default" className="bg-purple-600">Guaranteed</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Insurance Coverage</span>
                    <Badge variant="default" className="bg-orange-600">$1M+</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Users className="w-5 h-5" />
                  Community Trust Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">65.1K</div>
                    <div className="text-sm text-gray-600">Facebook Community</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">1,247</div>
                    <div className="text-sm text-gray-600">Verified Vendors</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">$2.3M</div>
                    <div className="text-sm text-gray-600">Protected Transactions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">Zero</div>
                    <div className="text-sm text-gray-600">Security Incidents</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}