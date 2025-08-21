import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  Star, 
  TrendingUp, 
  Target, 
  CheckCircle,
  ArrowRight,
  Zap,
  Crown,
  Lightbulb
} from 'lucide-react';

interface PricingTableRow {
  priceRange: string;
  basic: number;
  strategic: number;
  mutation_grade: number;
  description: string;
}

interface TierBenefits {
  basic: string[];
  strategic: string[];
  mutation_grade: string[];
}

interface PricingData {
  pricingTable: PricingTableRow[];
  tierBenefits: TierBenefits;
}

export default function MutationPricing() {
  const { data: pricingData, isLoading } = useQuery<PricingData>({
    queryKey: ['/api/pricing/table'],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
            Mutation-Grade Listing Intelligence
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Transform your laundromat into a complete business intelligence report. 
            Our sliding scale pricing rewards comprehensive intelligence with exponential exposure.
          </p>
          
          <div className="flex justify-center items-center gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">$299-$3,998</div>
              <div className="text-sm text-muted-foreground">Sliding Scale Pricing</div>
            </div>
            <ArrowRight className="h-6 w-6 text-muted-foreground" />
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">200% ROI</div>
              <div className="text-sm text-muted-foreground">Average Listing Performance</div>
            </div>
            <ArrowRight className="h-6 w-6 text-muted-foreground" />
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">65K+</div>
              <div className="text-sm text-muted-foreground">Facebook Group Members</div>
            </div>
          </div>
        </div>

        {/* Pricing Table */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Calculator className="h-6 w-6" />
              Intelligent Sliding Scale Pricing
            </CardTitle>
            <p className="text-muted-foreground">
              Pricing automatically scales with your asking price and intelligence tier
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="pb-4 font-semibold">Price Range</th>
                    <th className="pb-4 font-semibold text-center">
                      <div className="flex flex-col items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mb-1" />
                        Basic
                      </div>
                    </th>
                    <th className="pb-4 font-semibold text-center">
                      <div className="flex flex-col items-center">
                        <TrendingUp className="h-5 w-5 text-orange-600 mb-1" />
                        Strategic
                      </div>
                    </th>
                    <th className="pb-4 font-semibold text-center">
                      <div className="flex flex-col items-center">
                        <Crown className="h-5 w-5 text-purple-600 mb-1" />
                        Mutation Grade
                      </div>
                    </th>
                    <th className="pb-4 font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData?.pricingTable.map((row, index) => (
                    <tr key={index} className="border-b last:border-0">
                      <td className="py-4 font-medium">{row.priceRange}</td>
                      <td className="py-4 text-center">
                        <div className="text-lg font-bold text-green-600">
                          ${row.basic.toLocaleString()}
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        <div className="text-lg font-bold text-orange-600">
                          ${row.strategic.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          +40% premium
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        <div className="text-lg font-bold text-purple-600">
                          ${row.mutation_grade.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          +100% premium
                        </div>
                      </td>
                      <td className="py-4 text-sm text-muted-foreground">
                        {row.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Tier Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Basic Tier */}
          <Card className="relative">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Basic Tier
                </CardTitle>
                <Badge variant="outline">✅ Required</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Essential business information only
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pricingData?.tierBenefits.basic.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Strategic Tier */}
          <Card className="relative border-orange-200 shadow-lg">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500">
              ⚙️ Most Popular
            </Badge>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-600" />
                  Strategic Tier
                </CardTitle>
                <Badge variant="outline">⚙️ Enhanced</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Market intelligence + growth analysis
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pricingData?.tierBenefits.strategic.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Mutation Grade Tier */}
          <Card className="relative border-purple-200 shadow-xl">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-500">
              🔮 Premium
            </Badge>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-purple-600" />
                  Mutation Grade
                </CardTitle>
                <Badge variant="outline">🔮 Intelligence</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Complete business DNA analysis
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pricingData?.tierBenefits.mutation_grade.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Crown className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Justification */}
        <Card className="bg-gradient-to-r from-teal-50 to-purple-50 border-teal-200 mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Target className="h-6 w-6 text-teal-600" />
              Why Premium Intelligence Pays For Itself
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">5x</div>
                <div className="text-sm font-medium">Faster Sales</div>
                <div className="text-xs text-muted-foreground">vs basic listings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">$50K+</div>
                <div className="text-sm font-medium">Mistake Prevention</div>
                <div className="text-xs text-muted-foreground">Risk analysis saves buyers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">90%</div>
                <div className="text-sm font-medium">Completion Rate</div>
                <div className="text-xs text-muted-foreground">Mutation-grade deals</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">200%</div>
                <div className="text-sm font-medium">ROI Average</div>
                <div className="text-xs text-muted-foreground">On listing investment</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Create Your Mutation-Grade Listing?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transform your laundromat sale from a basic listing into a complete business intelligence report 
            that buyers can't resist.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700"
              onClick={() => window.location.href = '/create-listing'}
            >
              <Lightbulb className="mr-2 h-5 w-5" />
              Create Mutation-Grade Listing
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.location.href = '/marketplace'}
            >
              <Star className="mr-2 h-5 w-5" />
              View Example Listings
            </Button>
          </div>
          
          <div className="mt-8 text-sm text-muted-foreground">
            🔥 <strong>Limited Time:</strong> First 100 mutation-grade listings get featured in our 65K Facebook group at no extra cost
          </div>
        </div>
      </div>
    </div>
  );
}