import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  DollarSign, 
  Wrench, 
  ShoppingCart, 
  Users, 
  FileText, 
  BarChart3,
  Building2,
  Phone,
  Mail,
  ExternalLink,
  Search,
  Star,
  Award,
  CheckCircle
} from "lucide-react";

export default function LaundryEverything() {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    {
      title: "Business Services",
      icon: Building2,
      color: "bg-teal-500",
      items: [
        { name: "AI Location Analysis", url: "https://location.laundryguys.net", price: "$299", description: "3-minute demographic analysis" },
        { name: "Expert Consulting", url: "https://laundryguys.net/consulting", price: "$2.5K-25K", description: "50+ years industry expertise" },
        { name: "Professional Templates", url: "https://laundryguys.net/documents", price: "$49-599", description: "Premium Industry Intelligence approved documents" },
        { name: "ServiceTech AI", url: "https://servicetech.laundryguys.net", price: "$99-399/mo", description: "24/7 equipment monitoring" }
      ]
    },
    {
      title: "Funding & Finance",
      icon: DollarSign,
      color: "bg-green-500",
      items: [
        { name: "Multi-Tier Lending", url: "https://funding.laundryguys.net", price: "0% upfront", description: "Levr, LendingClub, Lendflow access" },
        { name: "SBA 7(a) Loans", url: "https://funding.laundryguys.net/sba", price: "3-12% rates", description: "Government-backed financing" },
        { name: "Equipment Financing", url: "https://funding.laundryguys.net/equipment", price: "5-32% rates", description: "Specialized laundry equipment loans" },
        { name: "Working Capital", url: "https://funding.laundryguys.net/working-capital", price: "Quick approval", description: "Revenue-based funding" }
      ]
    },
    {
      title: "Equipment & Supplies",
      icon: Wrench,
      color: "bg-blue-500",
      items: [
        { name: "AAdvantage Laundry", url: "https://marketplace.laundryguys.net", price: "USA Made", description: "Premium commercial washers/dryers" },
        { name: "Parts & Maintenance", url: "https://marketplace.laundryguys.net/parts", price: "OEM Parts", description: "Genuine manufacturer parts" },
        { name: "Installation Services", url: "https://marketplace.laundryguys.net/install", price: "Professional", description: "Certified technician installation" },
        { name: "Utility Connections", url: "https://marketplace.laundryguys.net/utilities", price: "Coordinated", description: "Gas, electric, water setup" }
      ]
    },
    {
      title: "Property & Real Estate",
      icon: MapPin,
      color: "bg-purple-500",
      items: [
        { name: "BizBuySell Laundromats", url: "https://bizbuysell.com/laundromat-businesses-for-sale", price: "Marketplace", description: "Existing laundromat listings" },
        { name: "LoopNet Commercial", url: "https://loopnet.com", price: "Commercial RE", description: "Commercial property search" },
        { name: "CCIM Institute", url: "https://ccim.com", price: "Professional network", description: "Commercial real estate experts" },
        { name: "LaundryMat For Sale", url: "https://laundrymatforsale.com", price: "Specialized", description: "Laundromat-specific listings" }
      ]
    },
    {
      title: "Operations & Management",
      icon: BarChart3,
      color: "bg-orange-500",
      items: [
        { name: "FasCard Systems", url: "https://fascard.com", price: "Industry standard", description: "Laundry payment processing" },
        { name: "Cents Pay", url: "https://centspay.com", price: "Mobile payments", description: "App-based customer payments" },
        { name: "LaundryPay", url: "https://laundrypay.com", price: "Contactless", description: "Card and mobile solutions" },
        { name: "Speed Queen Connect", url: "https://speedqueen.com/connect", price: "Equipment integrated", description: "Machine monitoring system" }
      ]
    },
    {
      title: "Industry Resources",
      icon: FileText,
      color: "bg-gray-500",
      items: [
        { name: "Coin Laundry Association", url: "https://coinlaundry.org", price: "Membership", description: "Industry's leading trade association" },
        { name: "Multi-Housing Laundry", url: "https://mhlassociation.org", price: "Networking", description: "Multi-family property focus" },
        { name: "Laundromat Resource", url: "https://laundromatresource.com", price: "Free content", description: "Industry news and insights" },
        { name: "Local Permits Guide", url: "https://laundryguys.net/permits", price: "State guides", description: "Regulatory compliance help" }
      ]
    }
  ];

  const filteredCategories = categories.map(category => ({
    ...category,
    items: category.items.filter(item => 
      searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Everything Laundry Business
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            The complete one-stop resource for everything laundromat-related. From startup to operations, 
            we've connected every service, supplier, and resource you need for success.
          </p>
          
          {/* Search */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search for anything laundry business related..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-4 text-lg"
            />
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-2">200+</div>
              <div className="text-sm text-gray-600">Resources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-sm text-gray-600">Verified Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">$0</div>
              <div className="text-sm text-gray-600">Access Fee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">Availability</div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {filteredCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <div key={categoryIndex} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                    <p className="text-gray-600">{category.items.length} resources available</p>
                  </div>
                </div>

                {/* Category Items */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center justify-between">
                          <span className="text-gray-900">{item.name}</span>
                          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
                        </CardTitle>
                        <Badge variant="secondary" className="w-fit text-xs">
                          {item.price}
                        </Badge>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                        <Button 
                          size="sm"
                          onClick={() => window.open(item.url, '_blank')}
                          className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white"
                        >
                          Access Resource
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Never Search for Laundry Resources Again
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Everything you need is here in one place. From initial market research to ongoing operations, 
            we've curated and connected every resource for your laundromat business success.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white">
              Start Your Business Journey
            </Button>
            <Button size="lg" variant="outline" className="border-teal-200 text-teal-700 hover:bg-teal-50">
              Browse All Resources
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Trusted by laundromat owners nationwide</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm text-gray-600">4.9/5 Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-600">Industry Recognized</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600">Verified Partners</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}