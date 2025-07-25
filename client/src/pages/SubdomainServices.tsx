import { ArrowRight, MapPin, Wrench, DollarSign, ShoppingCart, BarChart3, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SubdomainServices() {
  const services = [
    {
      id: "location",
      title: "AI Location Analysis",
      subtitle: "location.laundryguys.net",
      icon: MapPin,
      description: "Instant demographic analysis powered by Larry Larsen's PEP methodology",
      price: "$299 per analysis",
      revenue: "100+ reports/month = $29,900",
      features: [
        "Population-Exposure-Parking scoring",
        "20K+ demographic thresholds",
        "Rental market assessment", 
        "Competition analysis",
        "3-minute instant results"
      ],
      color: "bg-blue-500",
      url: "https://location.laundryguys.net"
    },
    {
      id: "servicetech",
      title: "ServiceTech AI",
      subtitle: "servicetech.laundryguys.net", 
      icon: Wrench,
      description: "24/7 equipment diagnostics and maintenance assistance",
      price: "$99-399/month SaaS",
      revenue: "500 subscribers = $99,750/month",
      features: [
        "Real-time equipment monitoring",
        "Predictive maintenance alerts",
        "Troubleshooting guidance",
        "Parts ordering automation",
        "Performance optimization"
      ],
      color: "bg-green-500",
      url: "https://servicetech.laundryguys.net"
    },
    {
      id: "funding",
      title: "Funding Hub",
      subtitle: "funding.laundryguys.net",
      icon: DollarSign,
      description: "Multi-tier lending network with Levr, LendingClub, Lendflow",
      price: "Up to 3% commission",
      revenue: "50 deals/month = $37,500",
      features: [
        "Automated qualification routing",
        "50+ lender network access",
        "Real-time decision engines",
        "SBA 7(a) specialization",
        "Equipment financing focus"
      ],
      color: "bg-teal-500",
      url: "https://funding.laundryguys.net"
    },
    {
      id: "marketplace",
      title: "Equipment Marketplace",
      subtitle: "marketplace.laundryguys.net",
      icon: ShoppingCart,
      description: "USA-made equipment sourcing with AAdvantage partnership",
      price: "1.5% commission",
      revenue: "50 sales/month = $33,750",
      features: [
        "Premium USA manufacturers",
        "Commercial-grade equipment",
        "Financing integration",
        "Installation coordination",
        "Warranty management"
      ],
      color: "bg-purple-500",
      url: "https://marketplace.laundryguys.net"
    },
    {
      id: "analytics",
      title: "Business Analytics",
      subtitle: "analytics.laundryguys.net",
      icon: BarChart3,
      description: "Performance tracking and optimization dashboard",
      price: "Revenue share model",
      revenue: "Platform integration fees",
      features: [
        "Multi-location tracking",
        "Revenue optimization",
        "Customer behavior analysis",
        "Predictive forecasting",
        "Benchmark comparisons"
      ],
      color: "bg-orange-500",
      url: "https://analytics.laundryguys.net"
    }
  ];

  const totalRevenue = "$137K+/month potential";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Professional Service Ecosystem
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Complete 5-subdomain architecture delivering specialized business solutions for laundromat entrepreneurs. 
            Each platform focuses on a specific business function while maintaining seamless integration.
          </p>
          <div className="inline-flex items-center space-x-2 bg-teal-50 px-6 py-3 rounded-full">
            <BarChart3 className="w-5 h-5 text-teal-600" />
            <span className="text-teal-700 font-semibold">Total Revenue Potential: {totalRevenue}</span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className={`absolute top-0 left-0 w-full h-1 ${service.color}`} />
                
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">{service.title}</div>
                        <div className="text-sm text-gray-500">{service.subtitle}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-700">{service.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <Badge variant="secondary" className="text-xs">
                      {service.price}
                    </Badge>
                    <span className="text-xs text-green-600 font-medium">
                      {service.revenue}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-900">Key Features:</h4>
                    <ul className="space-y-1">
                      {service.features.map((feature, index) => (
                        <li key={index} className="text-xs text-gray-600 flex items-center">
                          <div className="w-1 h-1 bg-teal-500 rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    onClick={() => window.open(service.url, '_blank')}
                    className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-medium group"
                  >
                    Access Platform
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Integration Benefits */}
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Integrated Ecosystem Benefits</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                <ArrowRight className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Seamless Workflow</h3>
              <p className="text-sm text-gray-600">
                Data flows between platforms automatically, eliminating manual entry and ensuring consistency
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Complete Analytics</h3>
              <p className="text-sm text-gray-600">
                Unified dashboard tracks performance across all business functions and revenue streams
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Badge className="w-8 h-8 bg-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Brand Consistency</h3>
              <p className="text-sm text-gray-600">
                All platforms maintain Laundry Guys branding while delivering specialized functionality
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}