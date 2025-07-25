import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  Users, 
  Star, 
  Eye, 
  Heart, 
  Share2, 
  Phone, 
  Mail,
  CheckCircle,
  Award,
  Calendar,
  BarChart3,
  FileText,
  Calculator,
  Briefcase
} from "lucide-react";

export default function LaundryGuysMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [listingType, setListingType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [location, setLocation] = useState("all");

  const featuredListings = [
    {
      id: 1,
      type: "business",
      title: "Profitable 24-Hour Laundromat - Prime Location",
      price: "$485,000",
      cashFlow: "$12,500/month",
      location: "Little Rock, AR",
      sqft: "2,400",
      machines: "32 washers, 28 dryers",
      established: "2019",
      images: ["/api/placeholder/600/400"],
      broker: {
        name: "Arkansas Business Brokers",
        verified: true,
        rating: 4.8,
        sales: 47
      },
      highlights: [
        "Net income $150K annually",
        "High-traffic shopping center",
        "Recently renovated",
        "Card/coin operation",
        "Wash-dry-fold service"
      ],
      financials: {
        revenue: "$285,000",
        expenses: "$135,000",
        roi: "31%",
        payback: "3.2 years"
      },
      description: "Turn-key operation in growing area. Owner retiring after building successful business. All equipment under warranty.",
      realEstate: {
        included: false,
        lease: "$8,500/month",
        remaining: "7 years + options"
      }
    },
    {
      id: 2,
      type: "business_real_estate", 
      title: "Laundromat + Real Estate Package Deal",
      price: "$750,000",
      cashFlow: "$18,200/month",
      location: "Houston, TX",
      sqft: "3,200",
      machines: "45 washers, 40 dryers",
      established: "2016",
      images: ["/api/placeholder/600/400"],
      broker: {
        name: "Texas Commercial Realty",
        verified: true,
        rating: 4.9,
        sales: 89
      },
      highlights: [
        "Real estate included",
        "Corner lot with parking",
        "Expansion potential",
        "Multiple revenue streams",
        "Strong neighborhood demographics"
      ],
      financials: {
        revenue: "$425,000",
        expenses: "$205,000",
        roi: "29%",
        payback: "3.4 years"
      },
      description: "Exceptional opportunity to own both business and real estate. Building valued at $380K, business at $370K.",
      realEstate: {
        included: true,
        value: "$380,000",
        taxes: "$8,200/year"
      }
    },
    {
      id: 3,
      type: "real_estate",
      title: "Former Laundromat Building - Ready for Conversion",
      price: "$295,000",
      location: "Brooklyn, NY",
      sqft: "2,800",
      zoned: "Commercial",
      parking: "12 spaces",
      images: ["/api/placeholder/600/400"],
      broker: {
        name: "NYC Commercial Properties",
        verified: true,
        rating: 4.6,
        sales: 134
      },
      highlights: [
        "All utilities in place",
        "220V electrical ready",
        "Reinforced flooring",
        "Excellent foot traffic",
        "Near subway station"
      ],
      details: {
        yearBuilt: "1995",
        condition: "Good",
        taxes: "$15,600/year",
        zoning: "C4-4A"
      },
      description: "Perfect for laundromat conversion or other commercial use. Previous tenant operated successfully for 15 years.",
      investment: {
        estimatedRenovation: "$150,000",
        projectedRevenue: "$320,000",
        projectedROI: "24%"
      }
    }
  ];

  const listingTypes = [
    { value: "all", label: "All Listings" },
    { value: "business", label: "Business Only" },
    { value: "business_real_estate", label: "Business + Real Estate" },
    { value: "real_estate", label: "Real Estate Only" },
    { value: "equipment", label: "Equipment Only" }
  ];

  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "under-200k", label: "Under $200K" },
    { value: "200k-400k", label: "$200K - $400K" },
    { value: "400k-600k", label: "$400K - $600K" },
    { value: "600k-1m", label: "$600K - $1M" },
    { value: "over-1m", label: "Over $1M" }
  ];

  const locations = [
    { value: "all", label: "All Locations" },
    { value: "arkansas", label: "Arkansas" },
    { value: "texas", label: "Texas" },
    { value: "new-york", label: "New York" },
    { value: "new-jersey", label: "New Jersey" },
    { value: "australia", label: "Australia" },
    { value: "philippines", label: "Philippines" },
    { value: "england", label: "England" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Laundromat Marketplace</h1>
              <p className="text-slate-300">Buy and sell laundromat businesses, real estate, and equipment</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                Sell Your Business
              </Button>
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                List Property
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Search listings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-600 text-white"
              />
            </div>
            <Select value={listingType} onValueChange={setListingType}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Listing Type" />
              </SelectTrigger>
              <SelectContent>
                {listingTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map((range) => (
                  <SelectItem key={range.value} value={range.value}>{range.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.value} value={loc.value}>{loc.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-slate-800/30 py-4">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-amber-400">247</div>
              <div className="text-sm text-slate-400">Active Listings</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">$127M</div>
              <div className="text-sm text-slate-400">Total Value</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">156</div>
              <div className="text-sm text-slate-400">Verified Brokers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">89%</div>
              <div className="text-sm text-slate-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Listings */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Featured Listings</h2>
          <Badge variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
            Broker Verified
          </Badge>
        </div>

        <div className="space-y-8">
          {featuredListings.map((listing) => (
            <Card key={listing.id} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300">
              <div className="grid lg:grid-cols-3 gap-6 p-6">
                {/* Image Section */}
                <div className="relative">
                  <img 
                    src={listing.images[0]} 
                    alt={listing.title}
                    className="w-full h-64 lg:h-full object-cover rounded-lg"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-amber-500 text-slate-900 capitalize">
                      {listing.type.replace('_', ' + ')}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-slate-900/50 hover:bg-slate-900/75">
                      <Heart className="h-4 w-4 text-white" />
                    </Button>
                    <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-slate-900/50 hover:bg-slate-900/75">
                      <Share2 className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  {listing.broker.verified && (
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified Seller
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Details Section */}
                <div className="lg:col-span-2">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{listing.title}</h3>
                      <div className="flex items-center text-slate-400 mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {listing.location}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-slate-400">
                        <span>{listing.sqft} sq ft</span>
                        {listing.machines && <span>{listing.machines}</span>}
                        {listing.established && <span>Est. {listing.established}</span>}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-amber-400 mb-1">{listing.price}</div>
                      {listing.cashFlow && (
                        <div className="text-sm text-green-400">Cash Flow: {listing.cashFlow}</div>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-300 mb-4">{listing.description}</p>

                  {/* Highlights */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-white mb-2">Key Highlights</h4>
                    <div className="flex flex-wrap gap-2">
                      {listing.highlights.map((highlight, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Financial Info */}
                  {listing.financials && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-3 bg-slate-700/30 rounded-lg">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-green-400">{listing.financials.revenue}</div>
                        <div className="text-xs text-slate-400">Annual Revenue</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-red-400">{listing.financials.expenses}</div>
                        <div className="text-xs text-slate-400">Annual Expenses</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-amber-400">{listing.financials.roi}</div>
                        <div className="text-xs text-slate-400">ROI</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold text-blue-400">{listing.financials.payback}</div>
                        <div className="text-xs text-slate-400">Payback Period</div>
                      </div>
                    </div>
                  )}

                  {/* Broker Info and Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div>
                        <div className="text-sm font-semibold text-white">{listing.seller.name}</div>
                        <div className="flex items-center space-x-2 text-xs text-slate-400">
                          <div className="flex items-center">
                            <Star className="h-3 w-3 text-amber-400 fill-current mr-1" />
                            {listing.seller.rating}
                          </div>
                          <span>•</span>
                          <span>{listing.seller.sales} sales</span>
                          <Award className="h-3 w-3 text-amber-400 ml-1" />
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Calculator className="h-4 w-4 mr-2" />
                        Analyze
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            Load More Listings
          </Button>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-slate-800/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Complete Transaction Services</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              From valuation to closing - we handle every aspect of your transaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Business Valuation</CardTitle>
                <CardDescription className="text-slate-300">Professional appraisal and market analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ Certified business appraisers</div>
                  <div>✓ Market comparables analysis</div>
                  <div>✓ Financial performance review</div>
                  <div>✓ Industry-specific expertise</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <FileText className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Due Diligence</CardTitle>
                <CardDescription className="text-slate-300">Comprehensive business and property analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ Financial statement review</div>
                  <div>✓ Equipment condition assessment</div>
                  <div>✓ Lease and contract analysis</div>
                  <div>✓ Market position evaluation</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Briefcase className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Transaction Management</CardTitle>
                <CardDescription className="text-slate-300">Full-service closing and transition support</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ Financing coordination</div>
                  <div>✓ Legal documentation</div>
                  <div>✓ Closing coordination</div>
                  <div>✓ Post-sale transition support</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}