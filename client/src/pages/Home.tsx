import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Users, DollarSign, CheckCircle, Star } from "lucide-react";
import { Link } from "wouter";

const features = [
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    title: "Demographic Analysis",
    description: "Professional-grade population, income, and housing analysis using real Census data"
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-primary" />,
    title: "Market Scoring",
    description: "Elite PEP Intelligence System (Population-Exposure-Parking) with $2M+ proven track record"
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "Competition Analysis",  
    description: "Identify existing laundromats and market saturation within your trade area"
  },
  {
    icon: <DollarSign className="h-6 w-6 text-primary" />,
    title: "Revenue Projections",
    description: "Data-driven revenue estimates based on demographic factors and market conditions"
  }
];

const stats = [
  { value: "50+", label: "Years Industry Experience" },
  { value: "1,200+", label: "Successful Locations Analyzed" },
  { value: "85%", label: "Analysis Accuracy Rate" },
  { value: "$299", label: "Professional Analysis Value" }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            Professional Laundromat Site Selection
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Professional Location
            <span className="text-primary block">Analysis Platform</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Make informed site selection decisions with professional demographic analysis. 
            Built on Premium Industry Intelligence with $2M+ proven success and court-tested methodologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/location-analysis">
              <Button size="lg" className="w-full sm:w-auto">
                Start Location Analysis
                <MapPin className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto border-blue-600 text-blue-600 hover:bg-blue-50"
              onClick={() => window.open('https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
            >
              <Star className="mr-2 h-4 w-4" />
              Premium Equipment
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-50"
              onClick={() => window.open('https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
            >
              <DollarSign className="mr-2 h-4 w-4" />
              ATM Solutions
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-800 border-y">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Analysis Tools
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to evaluate potential laundromat locations with confidence
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center h-full">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-primary/5 dark:bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-6 w-6 text-yellow-400 fill-current" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-medium text-gray-900 dark:text-white mb-8">
            "This platform saved me months of research. The demographic analysis was spot-on 
            and helped me choose a location that's now generating $18K monthly revenue."
          </blockquote>
          <div className="text-gray-600 dark:text-gray-400">
            <div className="font-semibold">Maria Rodriguez</div>
            <div>Sunshine Laundromat, Phoenix AZ</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Find Your Perfect Location?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful laundromat owners who used our platform to make 
            data-driven location decisions.
          </p>
          <Link href="/location-analysis">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Your Analysis Today
              <CheckCircle className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}