import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock,
  Verified,
  Award,
  TrendingUp,
  Users,
  Plus
} from "lucide-react";
import { CreateAccessControl } from "./AccessControlWrapper";

interface VendorStorefrontProps {
  vendor: {
    id: string;
    name: string;
    slug: string;
    description: string;
    logo?: string;
    category: string;
    rating: number;
    reviewCount: number;
    location: string;
    phone?: string;
    email?: string;
    website?: string;
    verified: boolean;
    yearsInBusiness: number;
    specialties: string[];
    operatingHours?: string;
    listings: Array<{
      id: string;
      title: string;
      price: string;
      image?: string;
      category: string;
      featured: boolean;
    }>;
  };
}

export default function VendorStorefront({ vendor }: VendorStorefrontProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": vendor.name,
    "description": vendor.description,
    "url": `https://laundryguys.net/vendor/${vendor.slug}`,
    "logo": vendor.logo,
    "telephone": vendor.phone,
    "email": vendor.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": vendor.location
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": vendor.rating,
      "reviewCount": vendor.reviewCount
    },
    "openingHours": vendor.operatingHours,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `${vendor.name} Products & Services`,
      "itemListElement": vendor.listings.map(listing => ({
        "@type": "Offer",
        "name": listing.title,
        "price": listing.price,
        "category": listing.category,
        "url": `https://laundryguys.net/vendor/${vendor.slug}/listing/${listing.id}`
      }))
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Helmet>
        <title>{vendor.name} - Commercial Laundry Equipment & Services | Laundry Guys</title>
        <meta name="description" content={`${vendor.description} Located in ${vendor.location}. ${vendor.rating}⭐ rated with ${vendor.reviewCount} reviews. ${vendor.yearsInBusiness} years in business.`} />
        <meta name="keywords" content={`${vendor.name}, ${vendor.category}, commercial laundry, ${vendor.location}, ${vendor.specialties.join(', ')}`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={`${vendor.name} - Commercial Laundry Equipment`} />
        <meta property="og:description" content={vendor.description} />
        <meta property="og:image" content={vendor.logo || '/assets/default-vendor.jpg'} />
        <meta property="og:url" content={`https://laundryguys.net/vendor/${vendor.slug}`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${vendor.name} - Commercial Laundry Equipment`} />
        <meta name="twitter:description" content={vendor.description} />
        <meta name="twitter:image" content={vendor.logo || '/assets/default-vendor.jpg'} />
        
        {/* Local Business Schema */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Vendor Header */}
        <Card>
          <CardContent className="p-8">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-6">
                {vendor.logo && (
                  <img 
                    src={vendor.logo} 
                    alt={`${vendor.name} logo`}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                )}
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {vendor.name}
                    </h1>
                    {vendor.verified && (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Verified className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-medium">{vendor.rating}</span>
                      <span className="text-gray-500 ml-1">({vendor.reviewCount} reviews)</span>
                    </div>
                    <Badge variant="outline">{vendor.category}</Badge>
                    <div className="flex items-center text-gray-600">
                      <Award className="w-4 h-4 mr-1" />
                      {vendor.yearsInBusiness} years in business
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-2xl">
                    {vendor.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {vendor.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <CreateAccessControl resource="equipment listings">
                <Button className="bg-teal-600 hover:bg-teal-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Listing
                </Button>
              </CreateAccessControl>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-teal-600" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">{vendor.location}</p>
            </CardContent>
          </Card>

          {vendor.phone && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Phone className="w-5 h-5 mr-2 text-teal-600" />
                  Phone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a href={`tel:${vendor.phone}`} className="text-teal-600 hover:underline">
                  {vendor.phone}
                </a>
              </CardContent>
            </Card>
          )}

          {vendor.website && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-teal-600" />
                  Website
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a 
                  href={vendor.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-600 hover:underline"
                >
                  Visit Website
                </a>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Equipment Listings */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Equipment & Services
            </h2>
            <div className="flex items-center space-x-2 text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>{vendor.listings.length} active listings</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendor.listings.map((listing) => (
              <Card key={listing.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                {listing.image && (
                  <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                    <img 
                      src={listing.image} 
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{listing.title}</CardTitle>
                    {listing.featured && (
                      <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-teal-600">{listing.price}</span>
                    <Badge variant="outline">{listing.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SEO Content Footer */}
        <Card className="bg-slate-50 dark:bg-slate-800">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-3">About {vendor.name}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {vendor.name} has been serving the commercial laundry industry in {vendor.location} for {vendor.yearsInBusiness} years. 
              Specializing in {vendor.specialties.join(', ')}, we provide top-quality equipment and services with a {vendor.rating}-star rating 
              from {vendor.reviewCount} satisfied customers. Our verified business status ensures you're working with a trusted partner 
              in the laundromat equipment marketplace.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}