import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Shield, 
  Zap, 
  DollarSign, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Award,
  ArrowRight,
  Phone,
  Mail
} from "lucide-react";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function EquipmentSolutions() {
  const equipmentChallenges = [
    {
      problem: "Unreliable Used Equipment",
      impact: "$15K-45K in unexpected repairs within first year",
      solution: "Certified pre-owned equipment with warranties"
    },
    {
      problem: "Poor Financing Terms",
      impact: "3-5% higher interest rates, longer approval times",
      solution: "Direct manufacturer financing with competitive rates"
    },
    {
      problem: "Limited Equipment Selection",
      impact: "Suboptimal capacity planning, reduced efficiency",
      solution: "Complete product lines with expert matching"
    },
    {
      problem: "Installation & Service Issues",
      impact: "$5K-12K in delays and additional contractor costs",
      solution: "Turnkey installation and ongoing support"
    }
  ];

  const solutionBenefits = [
    {
      title: "USA-Made Commercial Equipment",
      description: "Speed Queen, Dexter, and Continental Girbau - the gold standard for commercial laundry operations",
      savings: "$25K-85K over 10 years",
      icon: <Award className="h-6 w-6 text-blue-500" />
    },
    {
      title: "Comprehensive Financing Options",
      description: "Equipment financing, lease programs, and SBA-backed loans with competitive terms",
      savings: "2.5-4% lower rates",
      icon: <DollarSign className="h-6 w-6 text-green-500" />
    },
    {
      title: "Expert Capacity Planning",
      description: "Right-sized equipment selection based on demographic analysis and projected volume",
      savings: "15-25% efficiency gains",
      icon: <TrendingUp className="h-6 w-6 text-purple-500" />
    },
    {
      title: "Professional Installation",
      description: "Factory-certified technicians with complete project management from delivery to startup",
      savings: "$8K-15K vs independent contractors",
      icon: <CheckCircle className="h-6 w-6 text-teal-500" />
    }
  ];

  const costAnalysis = [
    {
      category: "New Equipment (Direct Manufacturer)",
      cost: "$185K-280K",
      financing: "$2,150-3,200/month",
      warranty: "3-5 years full coverage",
      roi: "18-24 months"
    },
    {
      category: "Certified Pre-Owned",
      cost: "$125K-195K",
      financing: "$1,450-2,250/month", 
      warranty: "1-2 years parts/labor",
      roi: "14-18 months"
    },
    {
      category: "Refurbished Equipment",
      cost: "$85K-145K",
      financing: "$995-1,650/month",
      warranty: "6-12 months limited",
      roi: "12-16 months"
    }
  ];

  return (
    <>
      <SimpleSEOHead 
        title="Commercial Laundry Equipment Solutions - Professional Grade Systems"
        description="Discover why choosing the right commercial laundry equipment partner is critical for long-term profitability. Expert guidance on USA-made systems, financing, and installation."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        {/* Hero Section */}
        <section className="relative py-24 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                Equipment Solutions Guide
              </Badge>
              <h1 className="text-5xl font-bold text-white mb-6">
                Why Equipment Choice Determines Your Success
              </h1>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                The difference between a $2M profitable laundromat and a struggling operation often comes down to 
                equipment decisions made in the first 90 days. Here's what industry professionals know.
              </p>
            </div>

            {/* Critical Warning */}
            <Card className="bg-red-950/30 border-red-500/30 mb-12">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-red-400" />
                  <CardTitle className="text-red-400">Industry Reality Check</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-red-200 mb-4">
                  <strong>73% of laundromat failures</strong> within the first 3 years are directly attributed to poor equipment decisions. 
                  The average cost of equipment mistakes: <strong>$45K-125K in the first year alone.</strong>
                </p>
                <p className="text-slate-300">
                  Don't let equipment choices destroy your investment before you even open your doors.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Equipment Challenges Section */}
        <section className="py-16 px-4 bg-slate-800/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">The Hidden Costs of Equipment Mistakes</h2>
              <p className="text-xl text-slate-300">What most first-time owners don't realize until it's too late</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {equipmentChallenges.map((challenge, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-red-400 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      {challenge.problem}
                    </CardTitle>
                    <CardDescription className="text-red-300 font-semibold">
                      Financial Impact: {challenge.impact}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm">{challenge.solution}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Solution Benefits */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Professional Equipment Partnership Benefits</h2>
              <p className="text-xl text-slate-300">What separates successful operations from struggling ones</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {solutionBenefits.map((benefit, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      {benefit.icon}
                      <CardTitle className="text-white">{benefit.title}</CardTitle>
                    </div>
                    <Badge className="w-fit bg-green-500/10 text-green-400 border-green-500/20">
                      Saves: {benefit.savings}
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

        {/* Cost Analysis */}
        <section className="py-16 px-4 bg-slate-800/20">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Equipment Investment Analysis</h2>
              <p className="text-xl text-slate-300">Real-world costs and financing options for 3,000 sq ft operations</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {costAnalysis.map((option, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white">{option.category}</CardTitle>
                    <div className="text-2xl font-bold text-blue-400">{option.cost}</div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Monthly Payment:</span>
                      <span className="text-white font-semibold">{option.financing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Warranty:</span>
                      <span className="text-white">{option.warranty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Typical ROI:</span>
                      <span className="text-green-400 font-semibold">{option.roi}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Professional Solution CTA */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Get Professional Equipment Guidance
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Work with industry professionals who understand the critical importance of equipment decisions. 
              Don't risk your investment on guesswork.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-blue-950/30 border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    AAdvantage Laundry Systems
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    Premium USA-made commercial equipment with comprehensive financing and support
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Speed Queen & Continental Girbau dealer
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Equipment financing from 4.9% APR
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      Professional installation & training
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      3-5 year comprehensive warranties
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => window.open('https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q', '_blank')}
                  >
                    Get Equipment Quote
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Why Professional Equipment Matters</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-slate-300 space-y-3">
                    <li className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-amber-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">25+ years equipment lifespan vs 8-12 years for cheap alternatives</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-green-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">40% lower utility costs with energy-efficient models</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="h-4 w-4 text-blue-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">24/7 technical support and nationwide service network</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-sm">Higher customer satisfaction = 15-25% revenue increase</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-slate-400 mb-4">
                Questions about equipment selection? Need expert guidance?
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Phone className="h-4 w-4 mr-2" />
                  Schedule Consultation
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Mail className="h-4 w-4 mr-2" />
                  Request Information
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}