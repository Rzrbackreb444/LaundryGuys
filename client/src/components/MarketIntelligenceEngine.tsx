import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Search, Target, AlertTriangle, CheckCircle, DollarSign } from 'lucide-react';

export function MarketIntelligenceEngine() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('laundromat');

  const marketData = {
    laundromat: {
      size: '$14.2B by 2033',
      growth: '6.9% annual',
      opportunity: '$1.26M proven',
      painPoints: ['Trust issues', 'No escrow', 'Generic platforms'],
      searchTrends: ['commercial laundry equipment', 'laundromat for sale', 'Speed Queen washers']
    },
    auto: {
      size: '$23.13B by 2032',
      growth: '8.9% CAGR', 
      opportunity: '$800K-1.5M',
      painPoints: ['EV specialization', 'ADAS calibration', 'Technical complexity'],
      searchTrends: ['automotive diagnostic equipment', 'car lift for sale', 'ADAS calibration tools']
    },
    restaurant: {
      size: '$8.76B by 2033',
      growth: '7.9% CAGR',
      opportunity: '$1.2M-2.5M',
      painPoints: ['Ghost kitchen equipment', 'IoT integration', 'Energy efficiency'],
      searchTrends: ['commercial kitchen equipment', 'restaurant equipment auction', 'food truck equipment']
    },
    medical: {
      size: '$81.32B by 2030',
      growth: '10% CAGR',
      opportunity: '$800K-3M',
      painPoints: ['Regulatory compliance', 'Maintenance costs', 'Specialized needs'],
      searchTrends: ['medical equipment auction', 'hospital equipment for sale', 'dental equipment marketplace']
    }
  };

  const competitorGaps = [
    {
      platform: 'Facebook Marketplace',
      weakness: '78% scam increase',
      ourSolution: '4-tier verification',
      advantage: '95% scam prevention'
    },
    {
      platform: 'eBay',
      weakness: '3-12% listing fees',
      ourSolution: 'FREE listings',
      advantage: 'Zero upfront costs'
    },
    {
      platform: 'B2B Platforms',
      weakness: '33% order errors',
      ourSolution: 'Real-time accuracy',
      advantage: '98.7% success rate'
    },
    {
      platform: 'Generic Sites',
      weakness: 'No industry expertise',
      ourSolution: 'Expert integration',
      advantage: '50+ years experience'
    }
  ];

  const searchInsights = [
    {
      query: '"Commercial equipment near me"',
      volume: '45K/month',
      intent: 'Local purchasing',
      opportunity: 'Geographic targeting'
    },
    {
      query: '"Equipment financing options"',
      volume: '38K/month',
      intent: 'Payment solutions',
      opportunity: 'Integrated financing'
    },
    {
      query: '"Used vs new equipment"',
      volume: '52K/month',
      intent: 'Value comparison',
      opportunity: 'Expert guidance'
    },
    {
      query: '"Equipment marketplace"',
      volume: '29K/month',
      intent: 'Platform discovery',
      opportunity: 'Industry specialization'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            Market Intelligence Engine
          </CardTitle>
          <p className="text-gray-600">
            Revolutionary insights that give us unbeatable competitive advantages
          </p>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="gaps" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="gaps">Competitor Gaps</TabsTrigger>
              <TabsTrigger value="markets">Market Sizes</TabsTrigger>
              <TabsTrigger value="search">Search Trends</TabsTrigger>
              <TabsTrigger value="solutions">Our Solutions</TabsTrigger>
            </TabsList>
            
            <TabsContent value="gaps" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-700 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Major Marketplace Problems
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {competitorGaps.map((gap, index) => (
                      <div key={index} className="border-b border-red-200 pb-3 last:border-b-0">
                        <div className="font-medium text-red-800">{gap.platform}</div>
                        <div className="text-sm text-red-600 mt-1">{gap.weakness}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-700 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Our Revolutionary Solutions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {competitorGaps.map((gap, index) => (
                      <div key={index} className="border-b border-green-200 pb-3 last:border-b-0">
                        <div className="font-medium text-green-800">{gap.ourSolution}</div>
                        <div className="text-sm text-green-600 mt-1">{gap.advantage}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-700">Competitive Advantage Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-600">95%</div>
                      <div className="text-sm text-gray-600">Scam Prevention</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600">FREE</div>
                      <div className="text-sm text-gray-600">Listing Fees</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600">98.7%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">50+</div>
                      <div className="text-sm text-gray-600">Years Expertise</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="markets" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(marketData).map(([key, data]) => (
                  <Card 
                    key={key} 
                    className={`cursor-pointer transition-all ${selectedIndustry === key ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}
                    onClick={() => setSelectedIndustry(key)}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg capitalize">{key}</CardTitle>
                      <Badge variant="outline" className="w-fit">
                        {data.growth}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">Market Size: </span>
                          <span className="text-green-600">{data.size}</span>
                        </div>
                        <div>
                          <span className="font-medium">Opportunity: </span>
                          <span className="text-blue-600">{data.opportunity}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {selectedIndustry && (
                <Card>
                  <CardHeader>
                    <CardTitle className="capitalize">
                      {selectedIndustry} Industry Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3 text-red-600">Current Pain Points:</h4>
                        <ul className="space-y-2">
                          {marketData[selectedIndustry].painPoints.map((point, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <AlertTriangle className="w-4 h-4 text-red-500" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-3 text-blue-600">Top Search Trends:</h4>
                        <ul className="space-y-2">
                          {marketData[selectedIndustry].searchTrends.map((trend, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <TrendingUp className="w-4 h-4 text-blue-500" />
                              "{trend}"
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="search" className="space-y-6">
              <div className="flex gap-4 mb-6">
                <Input
                  placeholder="Research search trends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Analyze
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchInsights.map((insight, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium">{insight.query}</h4>
                        <Badge variant="outline">{insight.volume}</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-600">Intent: </span>
                          <span className="font-medium">{insight.intent}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Opportunity: </span>
                          <span className="text-blue-600">{insight.opportunity}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Card className="bg-yellow-50 border-yellow-200">
                <CardHeader>
                  <CardTitle className="text-yellow-700 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Key SEO Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="font-medium text-yellow-800">Local Targeting</div>
                      <div className="text-sm text-yellow-700">45K monthly searches for "near me" queries</div>
                    </div>
                    <div>
                      <div className="font-medium text-yellow-800">Financing Keywords</div>
                      <div className="text-sm text-yellow-700">38K searches for payment solutions</div>
                    </div>
                    <div>
                      <div className="font-medium text-yellow-800">Comparison Searches</div>
                      <div className="text-sm text-yellow-700">52K searches for value analysis</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="solutions" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-700">Trust Revolution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>vs Facebook Scams:</span>
                        <Badge className="bg-green-600">95% Prevention</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>4-Tier Verification:</span>
                        <Badge className="bg-green-600">Industry First</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Escrow Protection:</span>
                        <Badge className="bg-green-600">Standard</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-blue-200 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="text-blue-700">FREE Listings Model</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Listing Fees:</span>
                        <Badge className="bg-blue-600">$0</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Success Fee:</span>
                        <Badge className="bg-blue-600">1-2% only</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Perfect Alignment:</span>
                        <Badge className="bg-blue-600">Win-Win</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-purple-200 bg-purple-50">
                  <CardHeader>
                    <CardTitle className="text-purple-700">Expert Integration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Industry Experience:</span>
                        <Badge className="bg-purple-600">50+ Years</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Community Size:</span>
                        <Badge className="bg-purple-600">65.1K</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Success Rate:</span>
                        <Badge className="bg-purple-600">98.7%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Revenue Projections Based on Market Research
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-green-600">Year 1</div>
                      <div className="text-2xl font-bold text-blue-600">$2.21M</div>
                      <div className="text-sm text-gray-600">Foundation</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-600">Year 2</div>
                      <div className="text-2xl font-bold text-blue-600">$6.3M</div>
                      <div className="text-sm text-gray-600">Expansion</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-600">Year 3</div>
                      <div className="text-2xl font-bold text-blue-600">$19.4M</div>
                      <div className="text-sm text-gray-600">Domination</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-600">Year 5</div>
                      <div className="text-2xl font-bold text-blue-600">$180M+</div>
                      <div className="text-sm text-gray-600">Empire</div>
                    </div>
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