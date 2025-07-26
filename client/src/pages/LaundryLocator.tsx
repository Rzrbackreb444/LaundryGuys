import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Navigation, 
  Clock, 
  Phone, 
  Star, 
  Car, 
  Wifi, 
  CreditCard,
  Coins,
  Users,
  Search,
  Filter,
  Route,
  Building2,
  Target
} from "lucide-react";
import { Link } from "wouter";

interface Laundromat {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  rating: number;
  reviews: number;
  distance: number;
  amenities: string[];
  washers: number;
  dryers: number;
  priceRange: string;
  isOpen: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export default function LaundryLocator() {
  const [searchLocation, setSearchLocation] = useState("");
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [laundromats, setLaundromats] = useState<Laundromat[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRadius, setSelectedRadius] = useState(10);

  // Fetch real laundromat data from Google Places API
  const fetchNearbyLaundromats = async (location: {lat: number, lng: number}, radius: number) => {
    try {
      const response = await fetch('/api/laundromats/nearby', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, radius })
      });
      
      if (!response.ok) throw new Error('Failed to fetch laundromats');
      
      const data = await response.json();
      return data.laundromats || [];
    } catch (error) {
      console.error('Error fetching laundromats:', error);
      return [];
    }
  };

  const getCurrentLocation = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          const nearbyLaundromats = await fetchNearbyLaundromats(location, selectedRadius);
          setLaundromats(nearbyLaundromats);
          setIsLoading(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setIsLoading(false);
        }
      );
    } else {
      console.error('Geolocation not supported');
      setIsLoading(false);
    }
  };

  const searchByAddress = async () => {
    if (!searchLocation.trim()) return;
    setIsLoading(true);
    
    try {
      // Geocode the address first
      const geocodeResponse = await fetch('/api/geocode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: searchLocation })
      });
      
      if (!geocodeResponse.ok) throw new Error('Failed to geocode address');
      
      const geocodeData = await geocodeResponse.json();
      const location = geocodeData.location;
      
      setUserLocation(location);
      
      // Fetch nearby laundromats
      const nearbyLaundromats = await fetchNearbyLaundromats(location, selectedRadius);
      setLaundromats(nearbyLaundromats);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDirections = (laundromat: Laundromat) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${laundromat.address}, ${laundromat.city}, ${laundromat.state} ${laundromat.zipCode}`
    )}`;
    window.open(url, '_blank');
  };

  const seoData = {
    title: "Laundromat Locator - Find Nearby Laundromats | Laundry Guys",
    description: "Find the best laundromats near you with our comprehensive locator. Get hours, amenities, pricing, and directions to local coin laundries.",
    keywords: "laundromat locator, find laundromat, coin laundry near me, wash and fold, laundry services",
    canonical: "/laundry-locator"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Helmet>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={seoData.canonical} />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            <MapPin className="h-10 w-10 text-teal-400 inline-block mr-3" />
            Laundromat Real Estate & Business Listings
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Find profitable laundromat locations, businesses for sale, and investment opportunities with real-time market data
          </p>
        </div>

        {/* Search Controls */}
        <Card className="bg-slate-800/50 border-slate-600 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter address, city, or ZIP code"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    onKeyPress={(e) => e.key === 'Enter' && searchByAddress()}
                  />
                  <Button onClick={searchByAddress} className="bg-teal-600 hover:bg-teal-700">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={getCurrentLocation}
                  variant="outline" 
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  disabled={isLoading}
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Use My Location
                </Button>
                <select 
                  value={selectedRadius}
                  onChange={(e) => setSelectedRadius(Number(e.target.value))}
                  className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white text-sm"
                >
                  <option value={5}>5 miles</option>
                  <option value={10}>10 miles</option>
                  <option value={25}>25 miles</option>
                  <option value={50}>50 miles</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        {laundromats.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              Found {laundromats.length} Laundromats
            </h2>
            <p className="text-slate-300">
              Within {selectedRadius} miles of your location
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-300">Finding laundromats near you...</p>
          </div>
        )}

        {/* Laundromat Results */}
        <div className="grid gap-6">
          {laundromats.map((laundromat) => (
            <Card key={laundromat.id} className="bg-slate-800/50 border-slate-600 hover:border-slate-500 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Main Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{laundromat.name}</h3>
                        <div className="flex items-center text-slate-300 mb-2">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span className="text-sm">
                            {laundromat.address}, {laundromat.city}, {laundromat.state} {laundromat.zipCode}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="flex items-center gap-1">
                            <Route className="h-4 w-4" />
                            {laundromat.distance} miles
                          </span>
                          <a href={`tel:${laundromat.phone}`} className="flex items-center gap-1 hover:text-teal-400">
                            <Phone className="h-4 w-4" />
                            {laundromat.phone}
                          </a>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-2">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-white font-medium">{laundromat.rating}</span>
                          <span className="text-slate-400 text-sm">({laundromat.reviews})</span>
                        </div>
                        <Badge variant={laundromat.isOpen ? "secondary" : "destructive"} className="text-xs">
                          {laundromat.isOpen ? "Open Now" : "Closed"}
                        </Badge>
                      </div>
                    </div>

                    {/* Equipment & Pricing */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Building2 className="h-4 w-4 text-blue-400" />
                        <span className="text-sm">{laundromat.washers} Washers</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Target className="h-4 w-4 text-green-400" />
                        <span className="text-sm">{laundromat.dryers} Dryers</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Coins className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm">{laundromat.priceRange}</span>
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {laundromat.amenities.map((amenity, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-slate-600 text-slate-300">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="text-sm text-slate-400">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">Today's Hours:</span>
                        <span>{laundromat.hours.monday}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 min-w-[160px]">
                    <Button 
                      onClick={() => getDirections(laundromat)}
                      className="bg-teal-600 hover:bg-teal-700 text-white"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Directions
                    </Button>
                    <Link href="/ai-location">
                      <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                        <Target className="h-4 w-4 mr-2" />
                        Analyze Location
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full border-green-600 text-green-300 hover:bg-green-700">
                      <Building2 className="h-4 w-4 mr-2" />
                      Business Valuation
                    </Button>
                    <Button variant="outline" className="w-full border-blue-600 text-blue-300 hover:bg-blue-700">
                      <Phone className="h-4 w-4 mr-2" />
                      Contact Owner
                    </Button>

                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Business Integration CTA */}
        <Card className="mt-12 bg-gradient-to-r from-teal-600/20 to-blue-600/20 border-teal-500/50">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Own a Laundromat?</h2>
            <p className="text-slate-300 text-lg mb-6 max-w-2xl mx-auto">
              List your laundromat in our directory and connect with customers in your area. 
              Plus get access to our premium business tools and consultation services.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/ai-location">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold">
                  <Building2 className="h-5 w-5 mr-2" />
                  Location Analysis Tools
                </Button>
              </Link>
              <Link href="/consulting">
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Users className="h-5 w-5 mr-2" />
                  Business Consulting
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}