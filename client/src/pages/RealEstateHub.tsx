import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Building2, 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Car, 
  CheckCircle, 
  ArrowRight,
  Search,
  Calculator,
  FileText,
  Target
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function RealEstateHub() {
  const [searchLocation, setSearchLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  
  const services = [
    {
      title: "Site Selection Analysis",
      description: "Comprehensive location scoring using the Elite PEP Intelligence System",
      features: ["Demographics analysis", "Competition mapping", "Traffic patterns", "Parking assessment"],
      pricing: "$399",
      duration: "3-5 days",
      icon: Target,
      color: "blue"
    },
    {
      title: "Lease Negotiation",
      description: "Professional lease review and negotiation services",
      features: ["Contract review", "Terms negotiation", "Cost analysis", "Legal compliance"],
      pricing: "$599",
      duration: "1-2 weeks",
      icon: FileText,
      color: "green"
    },
    {
      title: "Market Valuation",
      description: "Professional property valuation and investment analysis",
      features: ["Property appraisal", "ROI projections", "Market comparisons", "Risk assessment"],
      pricing: "$499",
      duration: "5-7 days",
      icon: Calculator,
      color: "purple"
    },
    {
      title: "Site Development",
      description: "Complete site development and construction management",
      features: ["Planning permits", "Construction oversight", "Vendor coordination", "Timeline management"],
      pricing: "$799",
      duration: "3-6 months",
      icon: Building2,
      color: "orange"
    }
  ];

  const locationFactors = [
    {
      factor: "Population Density",
      weight: "25%",
      description: "20,000+ people within 3-mile radius",
      optimal: "High density residential areas"
    },
    {
      factor: "Renter Percentage",
      weight: "20%",
      description: "60%+ renters in the area",
      optimal: "Apartment complexes and condos"
    },
    {
      factor: "Median Income",
      weight: "15%",
      description: "$35K-$65K household income",
      optimal: "Working and middle class"
    },
    {
      factor: "Parking Availability",
      weight: "15%",
      description: "15+ dedicated parking spaces",
      optimal: "Convenient customer access"
    },
    {
      factor: "Visibility & Exposure",
      weight: "15%",
      description: "High-traffic street frontage",
      optimal: "Easy visibility from road"
    },
    {
      factor: "Competition Distance",
      weight: "10%",
      description: "Nearest competitor 1+ miles away",
      optimal: "Limited direct competition"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleSEOHead 
        title="Real Estate Hub - Laundromat Location Intelligence | Laundry Guys"
        description="Professional site selection, lease negotiation, and property development services for laundromat businesses."
      />
      
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-slate-900">
              Real Estate Intelligence Hub
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Professional site selection, lease negotiation, and property development services. 
              Find the perfect location using proven methodologies and industry expertise.
            </p>
            
            {/* Quick Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-4 mb-8">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Enter city, state or zip code..."
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                  Analyze Location
                </Button>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-slate-600">Locations Analyzed</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">95%</div>
                <div className="text-sm text-slate-600">Success Rate</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-600">$2.5M</div>
                <div className="text-sm text-slate-600">Saved in Costs</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">48hr</div>
                <div className="text-sm text-slate-600">Analysis Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Services */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Professional Services
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="relative overflow-hidden">
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${service.color}-500`}></div>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg bg-${service.color}-100`}>
                        <service.icon className={`h-5 w-5 text-${service.color}-600`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">{service.pricing}</Badge>
                          <span className="text-sm text-slate-500">{service.duration}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-600">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="text-sm font-semibold text-slate-900 mb-3">Included:</div>
                      <ul className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className={`w-full bg-${service.color}-600 hover:bg-${service.color}-700`}>
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* PEP Methodology */}
          <div className="mb-16">
            <Card className="bg-gradient-to-r from-slate-50 to-blue-50 border-slate-200">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Elite PEP Intelligence System</CardTitle>
                <p className="text-center text-slate-600">
                  Population • Exposure • Parking - The $2M+ proven framework for guaranteed location success
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Population</h3>
                    <p className="text-slate-600">
                      Dense residential areas with 20,000+ people within 3 miles. 
                      Focus on renters and working families.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Exposure</h3>
                    <p className="text-slate-600">
                      High-visibility locations with excellent street frontage. 
                      Easy to spot and access from main roads.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Car className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Parking</h3>
                    <p className="text-slate-600">
                      Minimum 15 dedicated parking spaces. 
                      Convenient access for customers with large loads.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Factors */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Location Scoring Factors
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locationFactors.map((factor, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{factor.factor}</CardTitle>
                      <Badge variant="outline">{factor.weight}</Badge>
                    </div>
                    <p className="text-sm text-slate-600">{factor.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      <div className="font-semibold text-slate-900 mb-1">Optimal:</div>
                      <div className="text-slate-600">{factor.optimal}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Ready to Find Your Perfect Location?</CardTitle>
              <p className="text-center text-blue-100">
                Get professional site analysis and location intelligence services
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  <MapPin className="h-4 w-4 mr-2" />
                  Analyze Location ($399)
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <Building2 className="h-4 w-4 mr-2" />
                  Full Service Package ($1,599)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}