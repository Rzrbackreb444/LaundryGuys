import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Calendar, 
  Wrench, 
  TrendingUp, 
  DollarSign,
  ShoppingCart,
  Heart,
  Share2,
  Phone,
  Mail,
  Eye,
  CheckCircle,
  Zap,
  Shield,
  Award,
  Plus,
  Grid,
  List
} from "lucide-react";
import { CreateAccessControl } from "@/components/AccessControlWrapper";
import { Link } from "wouter";

export default function EquipmentMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [condition, setCondition] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const featuredEquipment = [
    {
      id: 1,
      title: "Speed Queen SC60 Commercial Washer - Like New",
      price: "$3,850",
      originalPrice: "$5,200",
      condition: "Excellent",
      location: "Little Rock, AR",
      images: [],
      seller: "Arkansas Laundry Solutions",
      rating: 4.9,
      reviews: 127,
      specs: {
        capacity: "60 lbs",
        model: "SC60MD2OU60001",
        year: "2023",
        warranty: "18 months remaining"
      },
      features: ["Energy Star Certified", "Programmable Controls", "Stainless Steel Tub", "Low Water Usage"],
      description: "Barely used Speed Queen commercial washer in excellent condition. Only 1,200 cycles completed. Perfect for high-volume operations.",
      financing: {
        available: true,
        monthlyPayment: "$127",
        term: "36 months"
      },
      vendor: {
        name: "AAdvantage Laundry Systems",
        verified: true,
        commission: "15%"
      }
    },
    {
      id: 2,
      title: "Dexter T-900 Express Dryer - Refurbished",
      price: "$2,750",
      originalPrice: "$4,100",
      condition: "Refurbished",
      location: "Houston, TX",
      images: [],
      seller: "Texas Equipment Exchange",
      rating: 4.7,
      reviews: 89,
      specs: {
        capacity: "75 lbs",
        model: "T-900-E-75",
        year: "2022",
        warranty: "12 months parts & labor"
      },
      features: ["Express Technology", "Multiple Program Options", "Lint Filter Alert", "Energy Efficient"],
      description: "Professional refurbishment with new controls and heating elements. Tested for 1,000+ cycles.",
      financing: {
        available: true,
        monthlyPayment: "$91",
        term: "36 months"
      },
      vendor: {
        name: "Dexter Certified Dealer",
        verified: true,
        commission: "12%"
      }
    },
    {
      id: 3,
      title: "Huebsch HC40 Front Load Washer Set (4 Units)",
      price: "$11,200",
      originalPrice: "$15,600",
      condition: "Good",
      location: "Brooklyn, NY",
      images: [],
      seller: "NYC Laundromat Liquidators",
      rating: 4.5,
      reviews: 156,
      specs: {
        capacity: "40 lbs each",
        model: "HC40MD2OU40001",
        year: "2021",
        warranty: "6 months parts"
      },
      features: ["Quantum Gold Controls", "Balanced Technology", "Multiple Extract Speeds", "Coin/Card Ready"],
      description: "Complete set from expanding laundromat. Well-maintained with service records. Includes all mounting hardware.",
      financing: {
        available: true,
        monthlyPayment: "$371",
        term: "36 months"
      },
      vendor: {
        name: "Alliance Laundry Certified",
        verified: true,
        commission: "10%"
      }
    }
  ];

  const categories = [
    { value: "all", label: "All Equipment" },
    { value: "washers", label: "Commercial Washers" },
    { value: "dryers", label: "Commercial Dryers" },
    { value: "stacks", label: "Stack Units" },
    { value: "extractors", label: "Extractors" },
    { value: "folders", label: "Folders" },
    { value: "accessories", label: "Accessories" },
    { value: "payment", label: "Payment Systems" },
    { value: "maintenance", label: "Maintenance Equipment" }
  ];

  const conditions = [
    { value: "all", label: "All Conditions" },
    { value: "new", label: "New" },
    { value: "excellent", label: "Excellent" },
    { value: "good", label: "Good" },
    { value: "fair", label: "Fair" },
    { value: "refurbished", label: "Refurbished" }
  ];

  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "under-1000", label: "Under $1,000" },
    { value: "1000-3000", label: "$1,000 - $3,000" },
    { value: "3000-5000", label: "$3,000 - $5,000" },
    { value: "5000-10000", label: "$5,000 - $10,000" },
    { value: "over-10000", label: "Over $10,000" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Equipment Marketplace</h1>
              <p className="text-slate-300">Buy and sell commercial laundry equipment with confidence</p>
            </div>
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              List Your Equipment
            </Button>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Search equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-600 text-white"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={condition} onValueChange={setCondition}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Condition" />
              </SelectTrigger>
              <SelectContent>
                {conditions.map((cond) => (
                  <SelectItem key={cond.value} value={cond.value}>{cond.label}</SelectItem>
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
          </div>
        </div>
      </div>

      {/* Featured Equipment */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Featured Equipment</h2>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
              3,247 Active Listings
            </Badge>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
              Financing Available
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {featuredEquipment.map((item) => (
            <Card key={item.id} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 group">
              <CardHeader className="p-0">
                <div className="relative">
                  <img 
                    src={item.images[0]} 
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-amber-500 text-slate-900">{item.condition}</Badge>
                  </div>
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-slate-900/50 hover:bg-slate-900/75">
                      <Heart className="h-4 w-4 text-white" />
                    </Button>
                    <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-slate-900/50 hover:bg-slate-900/75">
                      <Share2 className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  {item.vendor.verified && (
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified Vendor
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-amber-400">{item.price}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-slate-400 line-through">{item.originalPrice}</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-amber-400 fill-current" />
                      <span className="text-sm text-slate-300">{item.rating} ({item.reviews})</span>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-slate-400 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-white mb-2">Key Specifications</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-slate-400">Capacity: <span className="text-white">{item.specs.capacity}</span></div>
                    <div className="text-slate-400">Year: <span className="text-white">{item.specs.year}</span></div>
                    <div className="text-slate-400">Model: <span className="text-white">{item.specs.model}</span></div>
                    <div className="text-slate-400">Warranty: <span className="text-white">{item.specs.warranty}</span></div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {item.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                        {feature}
                      </Badge>
                    ))}
                    {item.features.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                        +{item.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {item.financing.available && (
                  <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Zap className="h-4 w-4 text-green-400" />
                      <span className="text-sm font-semibold text-green-400">Financing Available</span>
                    </div>
                    <div className="text-sm text-slate-300">
                      As low as <span className="font-semibold text-white">{item.financing.monthlyPayment}/month</span> for {item.financing.term}
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-700/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Seller: {item.seller}</span>
                    <div className="flex items-center space-x-1">
                      <Award className="h-3 w-3 text-amber-400" />
                      <span className="text-amber-400">{item.vendor.commission} Commission</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            Load More Equipment
          </Button>
        </div>
      </div>

      {/* Vendor Partnership Section */}
      <div className="bg-slate-800/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Verified Equipment Partners</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Partnered with top manufacturers and distributors for authentic equipment and competitive pricing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">AAdvantage Laundry Systems</CardTitle>
                <CardDescription className="text-slate-300">Authorized distributor for Speed Queen, Dexter, Huebsch</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ Factory warranty included</div>
                  <div>✓ Professional installation</div>
                  <div>✓ Financing available</div>
                  <div>✓ 15% commission on sales</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Wrench className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Certified Refurbishment Network</CardTitle>
                <CardDescription className="text-slate-300">Professional equipment refurbishment and certification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ 90-day warranty minimum</div>
                  <div>✓ Performance testing</div>
                  <div>✓ Cosmetic restoration</div>
                  <div>✓ 12% commission on sales</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Financing Partners</CardTitle>
                <CardDescription className="text-slate-300">Multiple financing options for equipment purchases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>✓ 0% down options available</div>
                  <div>✓ Fast approval process</div>
                  <div>✓ Terms up to 84 months</div>
                  <div>✓ Commission on funded deals</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}