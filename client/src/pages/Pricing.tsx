import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Zap, Crown, Building } from "lucide-react";
import { Link } from "wouter";

const pricingTiers = [
  {
    name: "Starter",
    price: 49,
    credits: 200,
    pricePerCredit: 0.245,
    icon: <Zap className="h-6 w-6 text-blue-600" />,
    popular: false,
    features: [
      "200 analysis credits",
      "Basic demographic data",
      "Competition mapping",
      "Email support",
      "30-day credit expiry"
    ]
  },
  {
    name: "Professional", 
    price: 149,
    credits: 750,
    pricePerCredit: 0.199,
    icon: <Crown className="h-6 w-6 text-purple-600" />,
    popular: true,
    features: [
      "750 analysis credits",
      "Advanced demographic analysis",
      "Market scoring & recommendations",
      "Detailed competition reports",
      "Priority email support",
      "90-day credit expiry"
    ]
  },
  {
    name: "Enterprise",
    price: 299,
    credits: 1800,
    pricePerCredit: 0.166,
    icon: <Building className="h-6 w-6 text-green-600" />,
    popular: false,
    features: [
      "1,800 analysis credits",
      "Complete market analysis",
      "Custom reporting",
      "API access",
      "Phone & email support",
      "1-year credit expiry",
      "Multi-user access"
    ]
  }
];

const analysisTypes = [
  {
    name: "Basic Location Analysis",
    credits: 25,
    description: "Population density, median income, rental rates"
  },
  {
    name: "Competition Analysis",
    credits: 15,
    description: "Nearby laundromats and market saturation"
  },
  {
    name: "Full Market Report",
    credits: 50,
    description: "Complete demographic analysis with recommendations"
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Transparent Pricing
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Professional Analysis
            <span className="text-primary block">Credit Packages</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pay-as-you-go credits for professional location analysis. 
            No monthly subscriptions, credits never expire.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingTiers.map((tier, index) => (
            <Card key={index} className={`relative ${tier.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-full w-fit">
                  {tier.icon}
                </div>
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>
                  {tier.credits.toLocaleString()} analysis credits
                </CardDescription>
                <div className="mt-4">
                  <div className="text-4xl font-bold text-gray-900 dark:text-white">
                    ${tier.price}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    ${tier.pricePerCredit.toFixed(3)} per credit
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${tier.popular ? 'bg-primary' : ''}`}
                  variant={tier.popular ? 'default' : 'outline'}
                >
                  Get {tier.credits.toLocaleString()} Credits
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Credit Usage Guide */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            How Credits Work
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {analysisTypes.map((analysis, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    {analysis.name}
                    <Badge variant="outline">{analysis.credits} Credits</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{analysis.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Value Proposition */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Industry-Standard Analysis at Fraction of the Cost
          </h3>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">$299</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Traditional consulting fee
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">$50</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Our complete analysis
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">83%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Cost savings
              </div>
            </div>
          </div>
          <Link href="/location-analysis">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Your First Analysis
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}