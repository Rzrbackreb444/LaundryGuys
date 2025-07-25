import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowRight, DollarSign, Building2, Brain } from "lucide-react";
import transparentLogoPath from "@assets/transparent logo tlfg_1753417899708.png";

const subdomains = [
  {
    name: "Funding Hub",
    url: "funding.laundryguys.net",
    description: "Complete commercial financing platform with GoKapital integration and multi-tier lending partnerships",
    icon: <DollarSign className="h-8 w-8 text-green-600" />,
    features: ["GoKapital Certified Broker", "Multi-tier lending network", "Equipment financing", "Working capital solutions"],
    status: "Coming Soon"
  },
  {
    name: "Equipment Marketplace", 
    url: "equipment.laundryguys.net",
    description: "Professional equipment sourcing with AAdvantage Laundry Systems partnership and financing options",
    icon: <Building2 className="h-8 w-8 text-blue-600" />,
    features: ["AAdvantage Partnership", "Made in USA equipment", "Equipment financing", "Installation support"],
    status: "Coming Soon"
  },
  {
    name: "AI Services",
    url: "ai.laundryguys.net", 
    description: "Advanced AI-powered consulting, automated analysis, and intelligent business guidance tools",
    icon: <Brain className="h-8 w-8 text-purple-600" />,
    features: ["AI location analysis", "Automated consulting", "Smart recommendations", "Predictive analytics"],
    status: "In Development"
  }
];

export default function SubdomainLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <img src={transparentLogoPath} alt="TLFG" className="h-12 w-auto" />
            <div>
              <div className="text-2xl font-bold text-teal-600">Laundry Guys</div>
              <div className="text-sm text-gray-600">Professional Ecosystem</div>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Complete Business
            <span className="text-teal-600 block">Ecosystem</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Each subdomain focuses on specific business functions while maintaining 
            the comprehensive guidance approach that sets us apart from basic tools.
          </p>
        </div>

        {/* Subdomain Cards */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {subdomains.map((subdomain, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="text-xs">
                  {subdomain.status}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl">
                    {subdomain.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{subdomain.name}</CardTitle>
                    <div className="text-sm text-teal-600 font-mono">{subdomain.url}</div>
                  </div>
                </div>
                <CardDescription className="text-base">
                  {subdomain.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  {subdomain.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  disabled
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  {subdomain.status}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Integration Message */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-8 text-center border">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Integrated Business Guidance
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Unlike competitors who offer isolated tools, our subdomain architecture provides 
            specialized depth while maintaining seamless integration across all business functions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
              <ArrowRight className="mr-2 h-4 w-4" />
              Start with Location Analysis
            </Button>
            <Button size="lg" variant="outline">
              Learn About Our Approach
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}