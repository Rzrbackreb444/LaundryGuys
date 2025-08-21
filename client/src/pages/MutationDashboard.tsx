import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Users, 
  Eye,
  MessageCircle,
  Star,
  Crown,
  Zap,
  Calculator,
  BarChart3,
  PieChart
} from 'lucide-react';

interface MutationMetrics {
  totalListings: number;
  mutationGradeListings: number;
  averageCompletion: number;
  totalRevenue: number;
  averageListingFee: number;
  conversionRate: number;
  facebookFeatures: number;
  averageMutationScore: number;
}

interface TopListing {
  id: string;
  businessName: string;
  mutationGrade: string;
  askingPrice: number;
  views: number;
  inquiries: number;
  listingTier: string;
}

export default function MutationDashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery<MutationMetrics>({
    queryKey: ['/api/mutation/metrics'],
    retry: false
  });

  const { data: topListings, isLoading: listingsLoading } = useQuery<TopListing[]>({
    queryKey: ['/api/mutation/top-listings'],
    retry: false
  });

  if (metricsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const mutationPercentage = metrics ? Math.round((metrics.mutationGradeListings / metrics.totalListings) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
            Mutation-Grade Analytics Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Real-time intelligence on our advanced listing system performance
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Listings</p>
                  <p className="text-3xl font-bold">{metrics?.totalListings || 0}</p>
                </div>
                <Users className="h-8 w-8 text-teal-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Mutation Grade</p>
                  <p className="text-3xl font-bold text-purple-600">{metrics?.mutationGradeListings || 0}</p>
                  <p className="text-xs text-muted-foreground">{mutationPercentage}% of all listings</p>
                </div>
                <Crown className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Revenue Generated</p>
                  <p className="text-3xl font-bold text-green-600">
                    ${metrics?.totalRevenue?.toLocaleString() || '0'}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg. Mutation Score</p>
                  <p className="text-3xl font-bold text-orange-600">{metrics?.averageMutationScore || 0}</p>
                  <p className="text-xs text-muted-foreground">Intelligence Rating</p>
                </div>
                <Target className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Tier Performance Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Mutation Grade Adoption</span>
                    <span className="text-sm text-muted-foreground">{mutationPercentage}%</span>
                  </div>
                  <Progress value={mutationPercentage} className="h-3" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Average Completion Rate</span>
                    <span className="text-sm text-muted-foreground">{metrics?.averageCompletion || 0}%</span>
                  </div>
                  <Progress value={metrics?.averageCompletion || 0} className="h-3" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Conversion Rate</span>
                    <span className="text-sm text-muted-foreground">{metrics?.conversionRate || 0}%</span>
                  </div>
                  <Progress value={metrics?.conversionRate || 0} className="h-3" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Revenue Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-teal-50 rounded-lg">
                  <div>
                    <p className="font-medium">Average Listing Fee</p>
                    <p className="text-2xl font-bold text-teal-600">
                      ${metrics?.averageListingFee?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-teal-600" />
                </div>
                
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium">Facebook Features</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {metrics?.facebookFeatures || 0}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Monthly Revenue Projection</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    ${((metrics?.totalRevenue || 0) * 4).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Listings */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Top Mutation-Grade Listings
            </CardTitle>
          </CardHeader>
          <CardContent>
            {listingsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin w-6 h-6 border-4 border-primary border-t-transparent rounded-full mx-auto" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b">
                      <th className="pb-3 font-semibold">Business</th>
                      <th className="pb-3 font-semibold">Grade</th>
                      <th className="pb-3 font-semibold">Asking Price</th>
                      <th className="pb-3 font-semibold">Tier</th>
                      <th className="pb-3 font-semibold">Views</th>
                      <th className="pb-3 font-semibold">Inquiries</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topListings && topListings.length > 0 ? (
                      topListings.map((listing, index) => (
                        <tr key={listing.id} className="border-b last:border-0">
                          <td className="py-3 font-medium">{listing.businessName}</td>
                          <td className="py-3">
                            <Badge 
                              variant={listing.mutationGrade === 'A+' ? 'default' : 'secondary'}
                              className={listing.mutationGrade === 'A+' ? 'bg-purple-600' : ''}
                            >
                              {listing.mutationGrade || 'N/A'}
                            </Badge>
                          </td>
                          <td className="py-3 font-medium text-green-600">
                            ${listing.askingPrice?.toLocaleString() || '0'}
                          </td>
                          <td className="py-3">
                            <Badge variant="outline" className="capitalize">
                              {listing.listingTier?.replace('_', ' ') || 'basic'}
                            </Badge>
                          </td>
                          <td className="py-3 flex items-center gap-1">
                            <Eye className="h-4 w-4 text-muted-foreground" />
                            {listing.views || 0}
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4 text-muted-foreground" />
                              {listing.inquiries || 0}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-muted-foreground">
                          No mutation-grade listings yet. Create the first one!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-teal-600 to-purple-600 hover:from-teal-700 hover:to-purple-700"
              onClick={() => window.location.href = '/create-listing'}
            >
              <Zap className="mr-2 h-5 w-5" />
              Create Mutation-Grade Listing
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.location.href = '/mutation-pricing'}
            >
              <Calculator className="mr-2 h-5 w-5" />
              View Pricing Structure
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}