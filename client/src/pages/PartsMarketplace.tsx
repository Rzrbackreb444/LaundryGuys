import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  ShoppingCart, 
  Star, 
  Eye, 
  Wrench, 
  Zap, 
  Filter,
  Package,
  Truck,
  Shield,
  Clock,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Heart,
  Share2,
  ThumbsUp,
  ArrowRight,
  Box,
  Settings,
  Target,
  Users
} from "lucide-react";
import SEOHead from "@/components/SEOHead";

export default function PartsMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartItems, setCartItems] = useState(0);

  const seoData = {
    title: "Professional Laundromat Parts Marketplace - Genuine OEM & Compatible Parts",
    description: "Complete parts marketplace with genuine OEM and compatible parts for all major laundromat equipment brands. Expert sourcing, fast shipping, and technical support.",
    canonical: "/parts-marketplace"
  };

  const partCategories = [
    { id: "all", name: "All Parts", count: 2847, icon: <Package className="h-5 w-5" /> },
    { id: "washers", name: "Washer Parts", count: 892, icon: <Box className="h-5 w-5" /> },
    { id: "dryers", name: "Dryer Parts", count: 756, icon: <Zap className="h-5 w-5" /> },
    { id: "electrical", name: "Electrical", count: 423, icon: <Settings className="h-5 w-5" /> },
    { id: "plumbing", name: "Plumbing", count: 312, icon: <Wrench className="h-5 w-5" /> },
    { id: "controls", name: "Controls & Timers", count: 289, icon: <Clock className="h-5 w-5" /> },
    { id: "hardware", name: "Hardware", count: 175, icon: <Shield className="h-5 w-5" /> }
  ];

  const featuredParts = [
    {
      id: 1,
      name: "Wascomat W640 Door Seal Assembly",
      partNumber: "WAS-640-DS-001",
      brand: "Wascomat",
      category: "Washer Parts",
      price: 189.99,
      originalPrice: 249.99,
      image: "/api/placeholder/300/200",
      rating: 4.8,
      reviews: 127,
      inStock: true,
      stockLevel: 23,
      compatibility: ["W640", "W630", "W655"],
      description: "Genuine OEM door seal assembly for Wascomat W640 series. Heavy-duty construction with reinforced mounting points.",
      specifications: [
        "Material: EPDM Rubber",
        "Temperature Rating: -40°F to 300°F",
        "Warranty: 2 Years",
        "Installation Time: 45 minutes"
      ],
      features: [
        "Genuine OEM quality",
        "Pre-lubricated mounting surface",
        "Includes installation hardware",
        "Expert technical support"
      ]
    },
    {
      id: 2,
      name: "Speed Queen Timer Control Board",
      partNumber: "SQ-TCB-2024",
      brand: "Speed Queen",
      category: "Controls & Timers",
      price: 324.99,
      originalPrice: 399.99,
      image: "/api/placeholder/300/200",
      rating: 4.9,
      reviews: 89,
      inStock: true,
      stockLevel: 8,
      compatibility: ["SFNBCF", "SFNCCF", "SFNDCF"],
      description: "Advanced microprocessor control board with digital display and programmable cycle options.",
      specifications: [
        "Voltage: 120/240V AC",
        "Frequency: 50/60 Hz",
        "Display: LED Digital",
        "Warranty: 3 Years"
      ],
      features: [
        "Digital cycle programming",
        "Self-diagnostic capabilities",
        "Energy efficiency optimization",
        "Remote monitoring ready"
      ]
    },
    {
      id: 3,
      name: "Dexter T-600 Heating Element",
      partNumber: "DEX-T600-HE",
      brand: "Dexter",
      category: "Dryer Parts",
      price: 156.99,
      originalPrice: 195.99,
      image: "/api/placeholder/300/200",
      rating: 4.7,
      reviews: 203,
      inStock: true,
      stockLevel: 15,
      compatibility: ["T-600", "T-650", "T-700"],
      description: "High-efficiency heating element designed for commercial dryer applications with extended service life.",
      specifications: [
        "Power: 5000W",
        "Voltage: 208-240V",
        "Material: Incoloy Sheath",
        "Warranty: 18 Months"
      ],
      features: [
        "Fast heat-up time",
        "Corrosion resistant coating",
        "Energy efficient design",
        "Easy installation"
      ]
    },
    {
      id: 4,
      name: "Continental Water Level Sensor",
      partNumber: "CON-WLS-PRO",
      brand: "Continental Girbau",
      category: "Electrical",
      price: 89.99,
      originalPrice: 124.99,
      image: "/api/placeholder/300/200",
      rating: 4.6,
      reviews: 156,
      inStock: false,
      stockLevel: 0,
      expectedRestock: "2-3 weeks",
      compatibility: ["EH055", "EH040", "EH030"],
      description: "Precision water level sensor with digital output for accurate fill control and water conservation.",
      specifications: [
        "Accuracy: ±2%",
        "Operating Range: 0-100 PSI",
        "Output: 4-20mA Digital",
        "Warranty: 1 Year"
      ],
      features: [
        "Digital precision control",
        "Water conservation technology",
        "Corrosion resistant housing",
        "Quick-connect terminals"
      ]
    }
  ];

  const brandPartners = [
    { name: "Speed Queen", logo: "/api/placeholder/120/60", partsCount: 847 },
    { name: "Wascomat", logo: "/api/placeholder/120/60", partsCount: 623 },
    { name: "Dexter", logo: "/api/placeholder/120/60", partsCount: 589 },
    { name: "Continental Girbau", logo: "/api/placeholder/120/60", partsCount: 412 },
    { name: "Huebsch", logo: "/api/placeholder/120/60", partsCount: 376 }
  ];

  const serviceFeatures = [
    {
      icon: <Users className="h-8 w-8 text-blue-400" />,
      title: "Expert Sourcing",
      description: "Professional parts experts source exactly what you need"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-400" />,
      title: "Premium Quality",
      description: "Genuine OEM and certified compatible parts only"
    },  
    {
      icon: <Wrench className="h-8 w-8 text-purple-400" />,
      title: "Technical Support",
      description: "Installation guidance from certified technicians"
    },
    {
      icon: <Target className="h-8 w-8 text-amber-400" />,
      title: "Custom Solutions",
      description: "Hard-to-find parts sourced through industry networks"
    }
  ];

  const addToCart = (partId: number) => {
    setCartItems(cartItems + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16">
      <SEOHead {...seoData} />
      
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Premium Parts Department</h1>
              <p className="text-slate-300 text-lg">Professional-Grade Parts with Expert Sourcing & Technical Support</p>
            </div>
            <Button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Quote Cart ({cartItems})
            </Button>
          </div>
          
          {/* Search Bar */}
          <div className="flex gap-4 max-w-4xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by part number, model, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-600 text-white"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48 bg-slate-800/50 border-slate-600 text-white">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {partCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Service Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {serviceFeatures.map((feature, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-600 text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
          <TabsList className="grid grid-cols-7 w-full bg-slate-800/50 border border-slate-600">
            {partCategories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-700"
              >
                <div className="flex items-center space-x-2">
                  {category.icon}
                  <span className="hidden md:inline">{category.name}</span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {category.count}
                  </Badge>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Premium Parts Showcase */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Professional Parts Catalog</h2>
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {featuredParts.map((part) => (
              <Card key={part.id} className="bg-slate-800/50 border-slate-600 hover:border-slate-500 transition-colors group">
                <CardHeader className="p-0">
                  <div className="relative">
                    <img 
                      src={part.image} 
                      alt={part.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-3 right-3 flex space-x-2">
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0 bg-white/20 backdrop-blur border-white/30">
                        <Heart className="h-4 w-4 text-white" />
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0 bg-white/20 backdrop-blur border-white/30">
                        <Eye className="h-4 w-4 text-white" />
                      </Button>
                    </div>
                    {part.originalPrice > part.price && (
                      <Badge className="absolute top-3 left-3 bg-red-600 text-white">
                        Save ${(part.originalPrice - part.price).toFixed(0)}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="p-4 space-y-3">
                  <div>
                    <Badge variant="outline" className="text-xs text-slate-400 border-slate-600 mb-2">
                      {part.brand}
                    </Badge>
                    <h3 className="text-white font-semibold text-sm leading-tight mb-1">{part.name}</h3>
                    <p className="text-slate-400 text-xs">Part #: {part.partNumber}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm ml-1">{part.rating}</span>
                    </div>
                    <span className="text-slate-400 text-sm">({part.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-white font-bold text-lg">${part.price}</span>
                      {part.originalPrice > part.price && (
                        <span className="text-slate-400 text-sm line-through ml-2">${part.originalPrice}</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      {part.inStock ? (
                        <>
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-green-400 text-xs">In Stock ({part.stockLevel})</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-4 w-4 text-amber-400" />
                          <span className="text-amber-400 text-xs">{part.expectedRestock}</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="pt-2 space-y-2">
                    <Button 
                      onClick={() => addToCart(part.id)}
                      disabled={!part.inStock}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                    >
                      <Users className="h-4 w-4 mr-2" />
                      {part.inStock ? 'Request Quote' : 'Expert Sourcing'}
                    </Button>
                    <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                      <Wrench className="h-4 w-4 mr-2" />
                      Technical Specs
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Brand Partners */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Authorized Parts for All Major Brands</h2>
          <div className="grid grid-cols-5 gap-6">
            {brandPartners.map((brand, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-600 hover:border-slate-500 transition-colors">
                <CardContent className="p-6 text-center">
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className="h-12 mx-auto mb-3 opacity-75 hover:opacity-100 transition-opacity"
                  />
                  <h3 className="text-white font-medium text-sm mb-1">{brand.name}</h3>
                  <p className="text-slate-400 text-xs">{brand.partsCount} parts available</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Premium Service Integration */}
        <Card className="bg-gradient-to-r from-teal-600/20 to-blue-600/20 border-teal-500/50">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Professional Parts & Service Integration</h2>
            <p className="text-slate-300 text-lg mb-6 max-w-2xl mx-auto">
              Connect parts sourcing with ServiceTech AI diagnostics and expert consultation. 
              Get the right parts with professional installation guidance and ongoing support.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold">
                <Users className="h-5 w-5 mr-2" />
                Connect with Parts Expert
              </Button>
              <Link href="/servicetech-ai">
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Wrench className="h-5 w-5 mr-2" />
                  Start with AI Diagnosis
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}