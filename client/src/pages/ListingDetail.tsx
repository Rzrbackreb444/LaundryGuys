import { useQuery } from '@tanstack/react-query';
import { useRoute } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  MapPin, 
  DollarSign, 
  Building, 
  Users, 
  TrendingUp,
  Calculator,
  Shield,
  Star,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LaundromatListing {
  id: string;
  title: string;
  description: string;
  askingPrice: number;
  grossRevenue?: number;
  netIncome?: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  squareFootage?: number;
  yearBuilt?: number;
  washers?: number;
  dryers?: number;
  monthlyRent?: number;
  analysisScore?: number;
  analysisGrade?: string;
  views: number;
  inquiries: number;
  listedAt: string;
}

export default function ListingDetail() {
  const [match, params] = useRoute('/marketplace/listings/:id');
  const { toast } = useToast();
  const listingId = params?.id;

  const { data: listing, isLoading, error } = useQuery<LaundromatListing>({
    queryKey: [`/api/marketplace/listings/${listingId}`],
    enabled: !!listingId && listingId !== '[object Object]',
    retry: false
  });

  if (!match || !listingId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Listing not found</h2>
          <p className="text-muted-foreground mb-4">The listing you're looking for doesn't exist.</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Error loading listing</h2>
          <p className="text-muted-foreground mb-4">
            {error ? 'Failed to load the listing details.' : 'Listing not found.'}
          </p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const handleInquiry = () => {
    toast({
      title: "Contact Information",
      description: "Contact details will be revealed after buyer qualification.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Marketplace
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">{listing.title}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.address}, {listing.city}, {listing.state} {listing.zipCode}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      ${listing.askingPrice.toLocaleString()}
                    </div>
                    {listing.analysisGrade && (
                      <Badge className="bg-blue-100 text-blue-800">
                        Grade {listing.analysisGrade}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {listing.description}
                </p>
              </CardContent>
            </Card>

            {/* Financial Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Financial Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Asking Price</p>
                    <p className="text-lg font-semibold">${listing.askingPrice.toLocaleString()}</p>
                  </div>
                  {listing.grossRevenue && (
                    <div>
                      <p className="text-sm text-muted-foreground">Gross Revenue</p>
                      <p className="text-lg font-semibold">${listing.grossRevenue.toLocaleString()}</p>
                    </div>
                  )}
                  {listing.netIncome && (
                    <div>
                      <p className="text-sm text-muted-foreground">Net Income</p>
                      <p className="text-lg font-semibold">${listing.netIncome.toLocaleString()}</p>
                    </div>
                  )}
                  {listing.monthlyRent && (
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly Rent</p>
                      <p className="text-lg font-semibold">${listing.monthlyRent.toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Property Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {listing.squareFootage && (
                    <div>
                      <p className="text-sm text-muted-foreground">Square Footage</p>
                      <p className="text-lg font-semibold">{listing.squareFootage.toLocaleString()} sq ft</p>
                    </div>
                  )}
                  {listing.washers && (
                    <div>
                      <p className="text-sm text-muted-foreground">Washers</p>
                      <p className="text-lg font-semibold">{listing.washers}</p>
                    </div>
                  )}
                  {listing.dryers && (
                    <div>
                      <p className="text-sm text-muted-foreground">Dryers</p>
                      <p className="text-lg font-semibold">{listing.dryers}</p>
                    </div>
                  )}
                  {listing.yearBuilt && (
                    <div>
                      <p className="text-sm text-muted-foreground">Year Built</p>
                      <p className="text-lg font-semibold">{listing.yearBuilt}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {listing.analysisScore && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Location Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{listing.analysisScore}</div>
                      <div className="text-sm text-muted-foreground">Overall Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{listing.analysisGrade}</div>
                      <div className="text-sm text-muted-foreground">Grade</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This location has been analyzed for market potential, competition, demographics, and growth prospects.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Contact & Actions */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Interested?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleInquiry}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Contact Seller
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleInquiry}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Request Phone Call
                </Button>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleInquiry}
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Request Financial Analysis
                </Button>
                
                <Separator />
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {listing.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    {listing.inquiries} inquiries
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Verification */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 text-green-600">
                  <Shield className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Verified Listing</p>
                    <p className="text-sm text-muted-foreground">
                      All financial data verified by our team
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Listing Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Listed</span>
                  <span>{new Date(listing.listedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Views</span>
                  <span>{listing.views}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Inquiries</span>
                  <span>{listing.inquiries}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}