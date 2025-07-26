import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  TrendingUp, 
  Shield, 
  CheckCircle, 
  AlertTriangle,
  Users,
  Clock,
  Zap,
  ArrowRight,
  Phone,
  Mail,
  CreditCard,
  Banknote,
  Smartphone
} from "lucide-react";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function ATMSolutions() {
  const revenueImpact = [
    {
      metric: "Average Revenue Increase",
      value: "$850-1,400/month",
      description: "Direct ATM transaction fees and increased customer spending"
    },
    {
      metric: "Customer Retention Rate",
      value: "+23%",
      description: "Customers stay longer when cash access is convenient"
    },
    {
      metric: "Transaction Volume Boost",
      value: "+35%",
      description: "Cash availability increases wash/dry cycle purchases"
    },
    {
      metric: "Competitive Advantage",
      value: "85% differentiation",
      description: "Most competitors lack convenient ATM access"
    }
  ];

  const businessProblems = [
    {
      problem: "Credit Card Processing Fees",
      cost: "$2,800-4,500/month",
      impact: "3.5-4.2% of gross revenue lost to processing fees",
      solution: "ATM reduces card dependency by 40-60%"
    },
    {
      problem: "Customer Complaints About Cash",
      cost: "15-25% customer loss",
      impact: "Customers leave when they can't access cash for services",
      solution: "24/7 cash access eliminates this friction completely"
    },
    {
      problem: "Limited Revenue Streams",
      cost: "Single income source risk",
      impact: "Vulnerable to laundry industry fluctuations",
      solution: "ATM creates secondary passive income stream"
    },
    {
      problem: "Neighborhood Banking Gaps",
      cost: "Lost foot traffic opportunity",
      impact: "Potential customers drive elsewhere for cash",
      solution: "Become the neighborhood cash hub"
    }
  ];

  const atmBenefits = [
    {
      title: "Immediate Revenue Generation",
      description: "Start earning $1.50-3.50 per transaction from day one with industry-leading surcharge rates",
      monthlyValue: "$650-1,200",
      icon: <DollarSign className="h-6 w-6 text-green-500" />
    },
    {
      title: "Increased Customer Spending",
      description: "Customers with cash access spend 25-40% more on laundry services and vending",
      monthlyValue: "$280-650",
      icon: <TrendingUp className="h-6 w-6 text-blue-500" />
    },
    {
      title: "Enhanced Security & Monitoring",
      description: "Professional ATM placement improves overall location security and surveillance",
      monthlyValue: "Risk reduction",
      icon: <Shield className="h-6 w-6 text-purple-500" />
    },
    {
      title: "Zero Operational Burden",
      description: "Complete cash management, maintenance, and technical support handled professionally",
      monthlyValue: "Time savings",
      icon: <Clock className="h-6 w-6 text-amber-500" />
    }
  ];

  const implementationSteps = [
    {
      step: 1,
      title: "Site Assessment & Planning",
      description: "Professional evaluation of optimal ATM placement for maximum usage and security",
      timeline: "Week 1"
    },
    {
      step: 2,
      title: "Equipment Installation",
      description: "Professional installation with electrical, networking, and security integration",
      timeline: "Week 2-3"
    },
    {
      step: 3,
      title: "Cash Loading & Testing",
      description: "Initial cash load, system testing, and staff training on basic operations",
      timeline: "Week 3"
    },
    {
      step: 4,
      title: "Marketing & Promotion",
      description: "Signage installation and customer education about new convenient cash access",
      timeline: "Week 4"
    }
  ];

  return (
    <>
      <SimpleSEOHead 
        title="ATM Solutions for Laundromats - Boost Revenue & Customer Satisfaction"
        description="Discover how professional ATM placement can increase laundromat revenue by $850-1,400/month while improving customer experience and reducing credit card processing fees."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-800">
        {/* Hero Section */}
        <section className="relative py-24 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/20">
                ATM Revenue Solutions
              </Badge>
              <h1 className="text-5xl font-bold text-white mb-6">
                Why Every Successful Laundromat Needs an ATM
              </h1>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                The most profitable laundromats generate 15-25% of their income from strategic ATM placement. 
                Here's how to capture this revenue stream while solving customer pain points.
              </p>
            </div>

            {/* Revenue Impact Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {revenueImpact.map((stat, index) => (
                <Card key={index} className="bg-green-950/30 border-green-500/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-green-400 text-lg">{stat.metric}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                    <p className="text-slate-300 text-sm">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Critical Business Case */}
            <Card className="bg-amber-950/30 border-amber-500/30">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Zap className="h-6 w-6 text-amber-400" />
                  <CardTitle className="text-amber-400">The Cash-Dependent Customer Reality</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-amber-200 mb-4">
                  <strong>68% of laundromat customers</strong> prefer cash transactions, but <strong>43% of locations</strong> 
                  lack convenient ATM access. This creates a massive opportunity gap that smart operators are capitalizing on.
                </p>
                <p className="text-slate-300">
                  Every day without an ATM, you're losing potential revenue and frustrating cash-preferring customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Business Problems Section */}
        <section className="py-16 px-4 bg-slate-800/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Business Problems ATMs Solve</h2>
              <p className="text-xl text-slate-300">Revenue leaks that are silently destroying your profitability</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {businessProblems.map((problem, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-red-400 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      {problem.problem}
                    </CardTitle>
                    <CardDescription className="text-red-300 font-semibold">
                      Monthly Impact: {problem.cost}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 mb-3">{problem.impact}</p>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm font-semibold">{problem.solution}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ATM Benefits */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Professional ATM Benefits</h2>
              <p className="text-xl text-slate-300">How strategic ATM placement transforms your business</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {atmBenefits.map((benefit, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-green-500/50 transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      {benefit.icon}
                      <CardTitle className="text-white">{benefit.title}</CardTitle>
                    </div>
                    <Badge className="w-fit bg-green-500/10 text-green-400 border-green-500/20">
                      Value: {benefit.monthlyValue}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-300">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="py-16 px-4 bg-slate-800/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Professional Implementation Process</h2>
              <p className="text-xl text-slate-300">From consultation to cash generation in 4 weeks</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {implementationSteps.map((step, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-lg">{step.step}</span>
                    </div>
                    <CardTitle className="text-white text-center">{step.title}</CardTitle>
                    <Badge className="mx-auto bg-green-500/10 text-green-400 border-green-500/20">
                      {step.timeline}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-300 text-center">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">ATM Revenue Calculator</h2>
              <p className="text-xl text-slate-300">Conservative projections for 3,000 sq ft laundromat</p>
            </div>

            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-white text-center">Monthly Revenue Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-green-400" />
                      <span className="text-slate-300">ATM Transaction Fees (200 transactions @ $2.50)</span>
                    </div>
                    <span className="text-white font-bold">$500</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Banknote className="h-5 w-5 text-blue-400" />
                      <span className="text-slate-300">Increased Laundry Revenue (30% boost)</span>
                    </div>
                    <span className="text-white font-bold">$650</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-5 w-5 text-purple-400" />
                      <span className="text-slate-300">Vending & Additional Services</span>
                    </div>
                    <span className="text-white font-bold">$280</span>
                  </div>
                  <div className="border-t border-slate-600 pt-4">
                    <div className="flex items-center justify-between text-xl">
                      <span className="text-green-400 font-bold">Total Monthly Revenue Increase:</span>
                      <span className="text-green-400 font-bold">$1,430</span>
                    </div>
                    <div className="text-center mt-4">
                      <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-lg px-4 py-2">
                        Annual Revenue Impact: $17,160
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Professional Solution CTA */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Get Professional ATM Solutions
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Work with ATM professionals who understand laundromat operations. Don't leave money on the table 
              with poor ATM placement or unreliable service providers.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-green-950/30 border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    ATM Depot Laundromat Specialists
                  </CardTitle>
                  <CardDescription className="text-green-200">
                    Complete ATM solutions designed specifically for laundromat operations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Laundromat-specific ATM placement expertise
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Complete cash management services
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      24/7 technical support and maintenance
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Revenue-sharing partnerships available
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => window.open('https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                  >
                    Get ATM Consultation
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Why Professional ATM Placement Matters</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-3">
                    <li className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">Strategic placement increases usage by 40-60%</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">Professional security integration prevents theft and vandalism</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-amber-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">99.8% uptime with professional maintenance contracts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">Optimal cash loading schedules maximize revenue potential</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-slate-400 mb-4">
                Ready to add $1,400+ monthly revenue to your laundromat?
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Phone className="h-4 w-4 mr-2" />
                  Schedule Site Assessment
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Mail className="h-4 w-4 mr-2" />
                  Request Revenue Analysis
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}