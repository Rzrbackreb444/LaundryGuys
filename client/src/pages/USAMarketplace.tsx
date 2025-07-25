import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Flag, 
  MapPin, 
  Filter,
  DollarSign,
  Search,
  Building2,
  Store,
  Calendar,
  TrendingUp,
  Users,
  Heart,
  Share2,
  Phone,
  Mail,
  Star,
  Zap
} from "lucide-react";

export default function USAMarketplace() {
  const [selectedState, setSelectedState] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [listingType, setListingType] = useState("all");

  const usStates = [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", 
    "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", 
    "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", 
    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", 
    "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", 
    "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", 
    "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", 
    "Wisconsin", "Wyoming"
  ];

  const usaListings = [
    {
      id: 1,
      type: "business",
      title: "High-Volume Laundromat - Downtown Phoenix",
      location: "Phoenix, AZ",
      state: "Arizona",
      price: 750000,
      description: "Established 15 years, prime downtown location with consistent foot traffic. Recently renovated with new Speed Queen equipment.",
      images: ["phoenix1.jpg", "phoenix2.jpg"],
      specs: {
        washers: 28,
        dryers: 24,
        monthlyRevenue: 52000,
        squareFeet: 3200,
        yearEstablished: 2009
      },
      contact: {
        name: "Maria Rodriguez",
        phone: "(602) 555-0123",
        email: "maria@phoenixlaundry.com",
        broker: "Arizona Business Brokers"
      },
      verified: true,
      featured: true,
      financing: {
        available: true,
        downPayment: 97000,
        monthlyPayment: 3245
      }
    },
    {
      id: 2,
      type: "equipment",
      title: "Complete Laundromat Equipment Package - Chicago",
      location: "Chicago, IL",
      state: "Illinois", 
      price: 185000,
      description: "20 washers, 16 dryers, all less than 3 years old. Perfect for new location or equipment upgrade.",
      images: ["chicago1.jpg", "chicago2.jpg"],
      specs: {
        washers: 20,
        dryers: 16,
        brand: "Speed Queen",
        condition: "Excellent",
        yearManufactured: 2022
      },
      contact: {
        name: "Tom Sullivan",
        phone: "(312) 555-0456",
        email: "tom@chicagoequipment.com",
        company: "Midwest Laundry Equipment"
      },
      verified: true,
      featured: false,
      financing: {
        available: true,
        downPayment: 25000,
        monthlyPayment: 1850
      }
    },
    {
      id: 3,
      type: "business",
      title: "Coin Laundromat with Wash-Dry-Fold Service",
      location: "Austin, TX",
      state: "Texas",
      price: 420000,
      description: "Established coin-op with growing wash-dry-fold service. Great opportunity in rapidly expanding market.",
      images: ["austin1.jpg", "austin2.jpg"],
      specs: {
        washers: 18,
        dryers: 16,
        monthlyRevenue: 22000,
        squareFeet: 2400,
        yearEstablished: 2018
      },
      contact: {
        name: "David Chen",
        phone: "(512) 555-0789",
        email: "david@austinlaundry.com",
        broker: "Texas Commercial Real Estate"
      },
      verified: true,
      featured: false,
      financing: {
        available: true,
        downPayment: 64000,
        monthlyPayment: 2450
      }
    },
    {
      id: 4,
      type: "real-estate",
      title: "Prime Corner Location - Former Laundromat",
      location: "Miami, FL",
      state: "Florida",
      price: 1200000,
      description: "Corner location with excellent visibility and parking. Fully equipped for immediate laundromat operation.",
      images: ["miami1.jpg", "miami2.jpg"],
      specs: {
        squareFeet: 4200,
        parking: "15 spaces",
        zoning: "Commercial",
        yearBuilt: 1995,
        lastRenovated: 2020
      },
      contact: {
        name: "Carlos Mendez",
        phone: "(305) 555-0234",
        email: "carlos@miamicommercial.com",
        company: "South Florida Commercial Properties"
      },
      verified: true,
      featured: true,
      financing: {
        available: true,
        downPayment: 170000,
        monthlyPayment: 5200
      }
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const filteredListings = usaListings.filter(listing => {
    if (selectedState !== "all" && listing.state !== selectedState) return false;
    if (listingType !== "all" && listing.type !== listingType) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-red-500/10 text-red-400 border-red-500/20">
              <Flag className="h-4 w-4 mr-2" />
              USA Marketplace
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-4">🇺🇸 United States Market</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Comprehensive laundromat marketplace serving all 50 states with local expertise
            </p>
          </div>

          {/* USA-Specific Controls */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">State</label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All States</SelectItem>
                    {usStates.map(state => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Price Range</label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under-100k">Under $100K</SelectItem>
                    <SelectItem value="100k-300k">$100K - $300K</SelectItem>
                    <SelectItem value="300k-500k">$300K - $500K</SelectItem>
                    <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                    <SelectItem value="over-1m">Over $1M</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Type</label>
                <Select value={listingType} onValueChange={setListingType}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="business">Businesses</SelectItem>
                    <SelectItem value="equipment">Equipment</SelectItem>
                    <SelectItem value="real-estate">Real Estate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="City, state, zip..."
                    className="pl-10 bg-slate-800 border-slate-600 text-white"
                  />
                </div>
              </div>
            </div>

            {/* USA Market Features */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Zap className="h-5 w-5 text-blue-400" />
                <span className="font-semibold text-blue-400">USA Market Advantages</span>
              </div>
              <p className="text-sm text-slate-300">
                SBA financing available • Local broker network • State-specific regulations support • Tax advantage guidance
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
            <TabsTrigger value="all">All Listings</TabsTrigger>
            <TabsTrigger value="business">Businesses</TabsTrigger>
            <TabsTrigger value="equipment">Equipment</TabsTrigger>
            <TabsTrigger value="real-estate">Real Estate</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* USA Market Stats */}
            <div className="grid md:grid-cols-5 gap-6 mb-8">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-red-400 mb-1">1,247</div>
                  <div className="text-sm text-slate-400">Active Listings</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">50</div>
                  <div className="text-sm text-slate-400">States Covered</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-amber-400 mb-1">89%</div>
                  <div className="text-sm text-slate-400">SBA Eligible</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">234</div>
                  <div className="text-sm text-slate-400">This Month</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">$650K</div>
                  <div className="text-sm text-slate-400">Avg Price</div>
                </CardContent>
              </Card>
            </div>

            {/* Listings Grid */}
            <div className="space-y-6">
              {filteredListings.map((listing) => (
                <Card key={listing.id} className="bg-slate-800/50 border-slate-700/50 overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3 bg-slate-700/30 p-6 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl mb-4">
                          {listing.type === 'business' ? '🏪' : 
                           listing.type === 'equipment' ? '⚙️' : '🏢'}
                        </div>
                        <div className="text-lg font-semibold text-white">{listing.type.charAt(0).toUpperCase() + listing.type.slice(1)}</div>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-white">{listing.title}</h3>
                            {listing.featured && (
                              <Badge className="bg-amber-500 text-slate-900">Featured</Badge>
                            )}
                            {listing.verified && (
                              <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                                ✓ Verified
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-2 mb-3">
                            <MapPin className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-300">{listing.location}</span>
                            <Badge variant="outline" className="border-slate-600 text-slate-300">
                              {listing.state}
                            </Badge>
                          </div>
                          
                          <p className="text-slate-300 mb-4">{listing.description}</p>
                          
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            {Object.entries(listing.specs).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                                <span className="text-white font-semibold">{value}</span>
                              </div>
                            ))}
                          </div>

                          {/* Financing Information */}
                          {listing.financing.available && (
                            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mb-4">
                              <div className="flex items-center space-x-2 mb-2">
                                <DollarSign className="h-4 w-4 text-green-400" />
                                <span className="font-semibold text-green-400">Financing Available</span>
                              </div>
                              <div className="grid md:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-slate-400">Down Payment:</span>
                                  <span className="text-white font-semibold ml-2">
                                    {formatPrice(listing.financing.downPayment)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400">Monthly Payment:</span>
                                  <span className="text-white font-semibold ml-2">
                                    {formatPrice(listing.financing.monthlyPayment)}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="text-right ml-6">
                          <div className="text-3xl font-bold text-amber-400 mb-2">
                            {formatPrice(listing.price)}
                          </div>
                          <div className="space-y-2">
                            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                              <Mail className="mr-2 h-4 w-4" />
                              Contact Seller
                            </Button>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                              <DollarSign className="mr-2 h-4 w-4" />
                              Get Financing
                            </Button>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                                <Heart className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t border-slate-700 pt-4">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 font-bold text-sm">
                                {listing.contact.name.charAt(0)}
                              </div>
                              <div>
                                <div className="text-white font-semibold">{listing.contact.name}</div>
                                <div className="text-slate-400">
                                  {listing.contact.broker || listing.contact.company}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-slate-400">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-amber-400" />
                              <span>4.8</span>
                            </div>
                            <div>
                              <Calendar className="h-4 w-4 inline mr-1" />
                              Listed 2 days ago
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Other tabs would show filtered content */}
          <TabsContent value="business">
            <div className="text-center py-12">
              <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">USA Business Listings</h3>
              <p className="text-slate-300">Established laundromat businesses across all 50 states</p>
            </div>
          </TabsContent>
          
          <TabsContent value="equipment">
            <div className="text-center py-12">
              <Store className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">USA Equipment Listings</h3>
              <p className="text-slate-300">Commercial laundry equipment from American dealers</p>
            </div>
          </TabsContent>
          
          <TabsContent value="real-estate">
            <div className="text-center py-12">
              <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">USA Real Estate Listings</h3>
              <p className="text-slate-300">Commercial properties ideal for laundromat operations</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}