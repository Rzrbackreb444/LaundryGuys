import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Building, MapPin, DollarSign, TrendingUp, Star, Eye, MessageCircle, Filter, Search, Plus, Sparkles, BarChart3 } from "lucide-react";
import { Link } from "wouter";

interface LaundromatListing {
  id: string;
  title: string;
  description: string;
  askingPrice: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  squareFootage: string;
  washers: number;
  dryers: number;
  totalMachines: number;
  grossRevenue: string;
  netIncome: string;
  monthlyRent: string;
  equipmentAge: number;
  equipmentCondition: string;
  images: string[];
  status: string;
  featured: boolean;
  views: number;
  inquiries: number;
  // AI Analysis Results - Our Competitive Advantage!
  analysisScore: number;
  analysisGrade: string;
  demographicScore: number;
  equipmentScore: number;
  financialScore: number;
  locationScore: number;
  projectedRevenue: number;
  roiProjection: number;
  paybackPeriod: number;
  marketRisk: string;
  listedAt: string;
}

const formatCurrency = (amount: string | number) => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return 'N/A';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(num);
};

const formatPercent = (value: number) => {
  return `${value}%`;
};

const getGradeColor = (grade: string) => {
  if (grade.startsWith('A')) return 'bg-green-100 text-green-800 border-green-200';
  if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800 border-blue-200';
  if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
  if (grade.startsWith('D')) return 'bg-orange-100 text-orange-800 border-orange-200';
  return 'bg-red-100 text-red-800 border-red-200';
};

const getRiskColor = (risk: string) => {
  if (risk === 'low') return 'bg-green-100 text-green-800';
  if (risk === 'medium') return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

export default function Marketplace() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Search and filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // Fetch marketplace listings with filters
  const { data: listings, isLoading } = useQuery({
    queryKey: ['/api/marketplace/listings', { 
      state: stateFilter, 
      priceMin: priceRange.min, 
      priceMax: priceRange.max,
      limit: 50 
    }],
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  // Filter and sort listings client-side
  const filteredListings = (listings as LaundromatListing[] | undefined)?.filter((listing: LaundromatListing) => {
    const matchesSearch = !searchQuery || 
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  }).sort((a: LaundromatListing, b: LaundromatListing) => {
    switch (sortBy) {
      case 'price-low':
        return Number(a.askingPrice) - Number(b.askingPrice);
      case 'price-high':
        return Number(b.askingPrice) - Number(a.askingPrice);
      case 'grade':
        return (b.analysisScore || 0) - (a.analysisScore || 0);
      case 'roi':
        return (b.roiProjection || 0) - (a.roiProjection || 0);
      case 'newest':
      default:
        return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    }
  }) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-slate-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building className="w-8 h-8 text-teal-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Laundromat Marketplace
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-500" />
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            The only marketplace with AI-powered analysis for every listing
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Professional analysis worth $5,000+ included with every laundromat - absolutely free
          </p>
        </div>

        {/* Search and Actions Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  data-testid="search-listings"
                  placeholder="Search by city, title, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                data-testid="button-toggle-filters"
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="shrink-0"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {isAuthenticated && (
                <Link href="/marketplace/create">
                  <Button data-testid="button-create-listing" className="bg-teal-600 hover:bg-teal-700">
                    <Plus className="w-4 h-4 mr-2" />
                    List Your Laundromat
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <>
              <Separator className="my-4" />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">State</label>
                  <Select value={stateFilter} onValueChange={setStateFilter}>
                    <SelectTrigger data-testid="select-state-filter">
                      <SelectValue placeholder="Any State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Any State</SelectItem>
                      <SelectItem value="CA">California</SelectItem>
                      <SelectItem value="TX">Texas</SelectItem>
                      <SelectItem value="FL">Florida</SelectItem>
                      <SelectItem value="NY">New York</SelectItem>
                      <SelectItem value="IL">Illinois</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Min Price</label>
                  <Input
                    data-testid="input-price-min"
                    placeholder="$100,000"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Max Price</label>
                  <Input
                    data-testid="input-price-max"
                    placeholder="$1,000,000"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger data-testid="select-sort-by">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="grade">AI Grade (A-F)</SelectItem>
                      <SelectItem value="roi">ROI Projection</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">{filteredListings.length}</span> laundromats available
            {searchQuery && (
              <span className="ml-2">
                matching "<span className="font-medium">{searchQuery}</span>"
              </span>
            )}
          </p>
        </div>

        {/* Listings Grid */}
        {filteredListings.length === 0 ? (
          <div className="text-center py-12">
            <Building className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No listings found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search or filters</p>
            {isAuthenticated && (
              <Link href="/marketplace/create">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  <Plus className="w-4 h-4 mr-2" />
                  List the First Laundromat
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredListings.map((listing: LaundromatListing) => (
              <Card key={listing.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-0 bg-white dark:bg-gray-800">
                <CardHeader className="pb-3">
                  {/* Featured Badge */}
                  {listing.featured && (
                    <Badge className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 border-yellow-200">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Featured
                    </Badge>
                  )}
                  
                  {/* AI Grade - Our Competitive Advantage */}
                  <div className="flex items-center justify-between mb-3">
                    <Badge 
                      data-testid={`badge-analysis-grade-${listing.id}`}
                      className={`text-lg font-bold px-3 py-1 ${getGradeColor(listing.analysisGrade || 'C')}`}
                    >
                      AI Grade: {listing.analysisGrade || 'Analyzing...'}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Eye className="w-4 h-4" />
                      <span data-testid={`text-views-${listing.id}`}>{listing.views || 0}</span>
                      <MessageCircle className="w-4 h-4 ml-2" />
                      <span data-testid={`text-inquiries-${listing.id}`}>{listing.inquiries || 0}</span>
                    </div>
                  </div>

                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-teal-600 transition-colors">
                    <Link href={`/marketplace/listings/${listing.id}`} className="block">
                      {listing.title}
                    </Link>
                  </CardTitle>
                  
                  {/* Location */}
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                    <MapPin className="w-4 h-4 mr-2 text-teal-600" />
                    <span data-testid={`text-location-${listing.id}`}>
                      {listing.city}, {listing.state} {listing.zipCode}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="text-3xl font-bold text-teal-600 mb-4">
                    {formatCurrency(listing.askingPrice)}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* AI Analysis Summary - This is what sets us apart! */}
                  <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <BarChart3 className="w-5 h-5 text-teal-600" />
                      <span className="font-semibold text-gray-900 dark:text-white">AI Analysis</span>
                      <Badge variant="outline" className="text-xs">
                        Worth $5,000+
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">ROI Projection:</span>
                        <div className="font-semibold text-green-600" data-testid={`text-roi-${listing.id}`}>
                          {listing.roiProjection ? formatPercent(listing.roiProjection) : 'Calculating...'}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Payback Period:</span>
                        <div className="font-semibold text-blue-600" data-testid={`text-payback-${listing.id}`}>
                          {listing.paybackPeriod ? `${Math.round(listing.paybackPeriod / 12)} years` : 'Calculating...'}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Market Risk:</span>
                        <Badge 
                          className={`text-xs ${getRiskColor(listing.marketRisk || 'medium')}`}
                          data-testid={`badge-risk-${listing.id}`}
                        >
                          {listing.marketRisk || 'Analyzing...'}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Analysis Score:</span>
                        <div className="font-semibold text-purple-600" data-testid={`text-score-${listing.id}`}>
                          {listing.analysisScore ? `${listing.analysisScore}/100` : 'Processing...'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Business Metrics */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Revenue:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {listing.grossRevenue ? formatCurrency(listing.grossRevenue) : 'N/A'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Machines:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {listing.totalMachines || 'N/A'} total
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Square Feet:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {listing.squareFootage ? Number(listing.squareFootage).toLocaleString() : 'N/A'} sqft
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Equipment Age:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {listing.equipmentAge ? `${listing.equipmentAge} years` : 'N/A'}
                      </div>
                    </div>
                  </div>

                  {/* Description Preview */}
                  {listing.description && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {listing.description}
                    </p>
                  )}

                  {/* Action Button */}
                  <Link href={`/marketplace/listings/${listing.id}`}>
                    <Button 
                      data-testid={`button-view-listing-${listing.id}`}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                    >
                      View Full Analysis & Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Call to Action Footer */}
        <div className="text-center mt-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-2">List Your Laundromat Today</h3>
          <p className="text-teal-100 mb-6">
            Get professional AI analysis worth $5,000+ and connect with verified buyers from our 65,000+ member community
          </p>
          {isAuthenticated ? (
            <Link href="/marketplace/create">
              <Button size="lg" variant="secondary" className="text-teal-600">
                <Plus className="w-5 h-5 mr-2" />
                Create Your Listing Now
              </Button>
            </Link>
          ) : (
            <Link href="/api/login">
              <Button size="lg" variant="secondary" className="text-teal-600">
                Get Started - It's Free
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}