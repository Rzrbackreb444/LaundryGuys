import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Globe, 
  MapPin, 
  Filter,
  Languages,
  DollarSign,
  Euro,
  PoundSterling,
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
  Flag
} from "lucide-react";

export default function GlobalMarketplace() {
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const countries = [
    { code: "US", name: "United States", flag: "🇺🇸", currency: "USD" },
    { code: "CA", name: "Canada", flag: "🇨🇦", currency: "CAD" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP" },
    { code: "DE", name: "Germany", flag: "🇩🇪", currency: "EUR" },
    { code: "AU", name: "Australia", flag: "🇦🇺", currency: "AUD" },
    { code: "FR", name: "France", flag: "🇫🇷", currency: "EUR" },
    { code: "IT", name: "Italy", flag: "🇮🇹", currency: "EUR" },
    { code: "ES", name: "Spain", flag: "🇪🇸", currency: "EUR" },
    { code: "NL", name: "Netherlands", flag: "🇳🇱", currency: "EUR" },
    { code: "JP", name: "Japan", flag: "🇯🇵", currency: "JPY" }
  ];

  const languages = [
    { code: "en", name: "English", native: "English" },
    { code: "es", name: "Spanish", native: "Español" },
    { code: "fr", name: "French", native: "Français" },
    { code: "de", name: "German", native: "Deutsch" },
    { code: "it", name: "Italian", native: "Italiano" },
    { code: "pt", name: "Portuguese", native: "Português" },
    { code: "zh", name: "Chinese", native: "中文" },
    { code: "ja", name: "Japanese", native: "日本語" },
    { code: "ko", name: "Korean", native: "한국어" },
    { code: "ru", name: "Russian", native: "Русский" }
  ];

  const globalListings = [
    {
      id: 1,
      type: "business",
      title: "Established Laundromat Chain - Toronto",
      location: "Toronto, ON, Canada",
      country: "CA",
      price: 1250000,
      currency: "CAD",
      description: "3-location chain with excellent cash flow. Prime downtown locations with high foot traffic.",
      images: ["laundromat1.jpg", "laundromat2.jpg"],
      specs: {
        locations: 3,
        washers: 45,
        dryers: 38,
        monthlyRevenue: 42000,
        yearEstablished: 2015
      },
      contact: {
        name: "Sarah Mitchell",
        phone: "+1-416-555-0123",
        email: "sarah@torontolaundry.ca"
      },
      verified: true,
      featured: true
    },
    {
      id: 2,
      type: "equipment",
      title: "Commercial Washer Bundle - Berlin",
      location: "Berlin, Germany",
      country: "DE", 
      price: 45000,
      currency: "EUR",
      description: "8 Miele Professional washers, excellent condition. Perfect for hotel or laundromat startup.",
      images: ["washer1.jpg", "washer2.jpg"],
      specs: {
        brand: "Miele Professional",
        model: "WED 165",
        quantity: 8,
        condition: "Excellent",
        yearManufactured: 2021
      },
      contact: {
        name: "Klaus Weber",
        phone: "+49-30-555-0123", 
        email: "klaus@berlinequipment.de"
      },
      verified: true,
      featured: false
    },
    {
      id: 3,
      type: "business",
      title: "Boutique Laundromat - Sydney CBD",
      location: "Sydney, NSW, Australia",
      country: "AU",
      price: 480000,
      currency: "AUD",
      description: "Modern boutique laundromat in prime CBD location. Eco-friendly equipment and premium positioning.",
      images: ["sydney1.jpg", "sydney2.jpg"],
      specs: {
        locations: 1,
        washers: 12,
        dryers: 10,
        monthlyRevenue: 18500,
        yearEstablished: 2020
      },
      contact: {
        name: "James Chen",
        phone: "+61-2-555-0123",
        email: "james@sydneylaundry.com.au"
      },
      verified: true,
      featured: false
    },
    {
      id: 4,
      type: "real-estate",
      title: "Prime Laundromat Building - London",
      location: "Camden, London, UK",
      country: "GB",
      price: 950000, 
      currency: "GBP",
      description: "Freehold commercial building currently operating as laundromat. Excellent investment opportunity.",
      images: ["london1.jpg", "london2.jpg"],
      specs: {
        squareFeet: 2800,
        floors: 2,
        parking: "Street parking",
        zoning: "Commercial",
        yearBuilt: 1985
      },
      contact: {
        name: "Margaret Thompson",
        phone: "+44-20-555-0123",
        email: "margaret@londonproperties.co.uk"
      },
      verified: true,
      featured: true
    }
  ];

  const formatPrice = (price: number, currency: string) => {
    const formatters = {
      USD: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
      CAD: new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }),
      EUR: new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }),
      GBP: new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }),
      AUD: new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }),
      JPY: new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' })
    };
    
    return formatters[currency as keyof typeof formatters]?.format(price) || `${currency} ${price.toLocaleString()}`;
  };

  const getCountryFlag = (countryCode: string) => {
    const country = countries.find(c => c.code === countryCode);
    return country?.flag || "🌍";
  };

  const filteredListings = globalListings.filter(listing => 
    selectedCountry === "all" || listing.country === selectedCountry
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
              <Globe className="h-4 w-4 mr-2" />
              Global Marketplace
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-4">Worldwide Laundromat Market</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Connect with buyers and sellers across 65+ countries with automatic translation
            </p>
          </div>

          {/* Global Controls */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Country/Region</label>
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">🌍 All Countries</SelectItem>
                    {countries.map(country => (
                      <SelectItem key={country.code} value={country.code}>
                        {country.flag} {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Currency</label>
                <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">💵 USD</SelectItem>
                    <SelectItem value="EUR">💶 EUR</SelectItem>
                    <SelectItem value="GBP">💷 GBP</SelectItem>
                    <SelectItem value="CAD">🍁 CAD</SelectItem>
                    <SelectItem value="AUD">🦘 AUD</SelectItem>
                    <SelectItem value="JPY">💴 JPY</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.native}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="Search globally..."
                    className="pl-10 bg-slate-800 border-slate-600 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Auto-translate Notice */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Languages className="h-5 w-5 text-blue-400" />
                <span className="font-semibold text-blue-400">AI Translation Active</span>
              </div>
              <p className="text-sm text-slate-300">
                All listings are automatically translated to {languages.find(l => l.code === selectedLanguage)?.native}. 
                Original language shown in brackets.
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
            {/* Market Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">847</div>
                  <div className="text-sm text-slate-400">Active Listings</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">65</div>
                  <div className="text-sm text-slate-400">Countries</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-amber-400 mb-1">23</div>
                  <div className="text-sm text-slate-400">Languages</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">156</div>
                  <div className="text-sm text-slate-400">This Month</div>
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
                            <span className="text-2xl">{getCountryFlag(listing.country)}</span>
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
                        </div>
                        
                        <div className="text-right ml-6">
                          <div className="text-3xl font-bold text-amber-400 mb-2">
                            {formatPrice(listing.price, listing.currency)}
                          </div>
                          <div className="space-y-2">
                            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                              <Mail className="mr-2 h-4 w-4" />
                              Contact Seller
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
                                <div className="text-slate-400">{listing.contact.phone}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-slate-400">
                            <Calendar className="h-4 w-4 inline mr-1" />
                            Listed 3 days ago
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Other tabs would filter by type */}
          <TabsContent value="business">
            <div className="text-center py-12">
              <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Business Listings</h3>
              <p className="text-slate-300">Complete laundromat businesses for sale worldwide</p>
            </div>
          </TabsContent>
          
          <TabsContent value="equipment">
            <div className="text-center py-12">
              <Store className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Equipment Listings</h3>
              <p className="text-slate-300">Commercial laundry equipment from global sellers</p>
            </div>
          </TabsContent>
          
          <TabsContent value="real-estate">
            <div className="text-center py-12">
              <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Real Estate Listings</h3>
              <p className="text-slate-300">Commercial properties perfect for laundromat operations</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}