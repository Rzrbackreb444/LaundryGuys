import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin,
  DollarSign,
  Wrench,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Clock,
  Users,
  Target,
  Zap,
  Award,
  TrendingUp,
  Shield,
  BookOpen
} from "lucide-react";
import { Link } from "wouter";

interface JourneyStep {
  id: number;
  title: string;
  description: string;
  icon: JSX.Element;
  duration: string;
  cost: string;
  platform: string;
  outcome: string;
  status: "complete" | "current" | "upcoming";
  dependencies?: number[];
}

export default function CompleteBusinessJourney() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const journeySteps: JourneyStep[] = [
    {
      id: 1,
      title: "Market Research & Location Analysis",
      description: "AI-powered demographic analysis using Larry Larsen's PEP methodology to identify optimal locations",
      icon: <MapPin className="h-6 w-6" />,
      duration: "3 minutes",
      cost: "$299",
      platform: "location.laundryguys.net",
      outcome: "Validated location with 92+ market score and revenue projections",
      status: "current"
    },
    {
      id: 2,
      title: "Business Plan Development",
      description: "Professional templates and industry-specific documents for comprehensive business planning",
      icon: <BookOpen className="h-6 w-6" />,
      duration: "2-5 days",
      cost: "$49-599",
      platform: "laundryguys.net/documents",
      outcome: "Complete business plan, financial projections, and operational guidelines",
      status: "upcoming",
      dependencies: [1]
    },
    {
      id: 3,
      title: "Financing & Capital Acquisition",
      description: "Multi-tier lending network with Levr, LendingClub, and Lendflow for optimal funding terms",
      icon: <DollarSign className="h-6 w-6" />,
      duration: "48-72 hours",
      cost: "0% upfront",
      platform: "funding.laundryguys.net",
      outcome: "$50K-$5M approved funding with competitive rates",
      status: "upcoming",
      dependencies: [1, 2]
    },
    {
      id: 4,
      title: "Equipment Sourcing & Installation",
      description: "USA-made equipment through AAdvantage Laundry Systems with financing integration",
      icon: <Wrench className="h-6 w-6" />,
      duration: "2-4 weeks",
      cost: "$45K-185K",
      platform: "marketplace.laundryguys.net",
      outcome: "Premium equipment installed with warranty and support",
      status: "upcoming",
      dependencies: [3]
    },
    {
      id: 5,
      title: "Launch & Operations Setup",
      description: "Expert consulting for grand opening strategy, marketing, and operational optimization",
      icon: <Target className="h-6 w-6" />,
      duration: "1-2 weeks",
      cost: "$2,500-25K",
      platform: "laundryguys.net/consulting",
      outcome: "Successful launch with optimized operations and marketing strategy",
      status: "upcoming",
      dependencies: [4]
    },
    {
      id: 6,
      title: "AI-Powered Maintenance & Support",
      description: "24/7 ServiceTech AI for predictive maintenance, troubleshooting, and performance optimization",
      icon: <Zap className="h-6 w-6" />,
      duration: "Ongoing",
      cost: "$99-399/month",
      platform: "servicetech.laundryguys.net",
      outcome: "40% reduced maintenance costs with 95% uptime guarantee",
      status: "upcoming",
      dependencies: [5]
    },
    {
      id: 7,
      title: "Performance Analytics & Growth",
      description: "Real-time analytics dashboard for revenue optimization and expansion planning",
      icon: <BarChart3 className="h-6 w-6" />,
      duration: "Continuous",
      cost: "Revenue share",
      platform: "analytics.laundryguys.net",
      outcome: "Data-driven growth with ROI tracking and expansion opportunities",
      status: "upcoming",
      dependencies: [6]
    }
  ];

  const totalInvestment = "$97K-215K";
  const timeToProfit = "12-18 months";
  const projectedROI = "25-35% annually";

  const handleStepComplete = (stepId: number) => {
    setCompletedSteps([...completedSteps, stepId]);
    if (stepId === currentStep) {
      setCurrentStep(stepId + 1);
    }
  };

  const getStepStatus = (step: JourneyStep) => {
    if (completedSteps.includes(step.id)) return "complete";
    if (step.id === currentStep) return "current";
    return "upcoming";
  };

  const progressPercentage = (completedSteps.length / journeySteps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24">
      {/* Header */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-400 border-blue-500/20 mb-6">
            <Award className="w-4 h-4 mr-2" />
            Complete A-Z Business Solution
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            Your Complete Laundromat Business Journey
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            From market research to profitable operations - the only platform that guides you through 
            every step of building a successful laundromat business.
          </p>
          
          {/* Journey Progress */}
          <div className="bg-slate-800/50 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white font-semibold">Journey Progress</span>
              <span className="text-slate-300">{completedSteps.length} of {journeySteps.length} steps</span>
            </div>
            <Progress value={progressPercentage} className="h-3 mb-4" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-400">{totalInvestment}</div>
                <div className="text-slate-400 text-sm">Total Investment</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">{timeToProfit}</div>
                <div className="text-slate-400 text-sm">Time to Profit</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400">{projectedROI}</div>
                <div className="text-slate-400 text-sm">Projected ROI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Steps */}
      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {journeySteps.map((step, index) => {
              const status = getStepStatus(step);
              const isAccessible = !step.dependencies || step.dependencies.every(dep => completedSteps.includes(dep));
              
              return (
                <Card key={step.id} className={`
                  ${status === 'complete' ? 'border-green-500/20 bg-green-500/5' : 
                    status === 'current' ? 'border-blue-500/20 bg-blue-500/5' : 
                    'border-slate-700 bg-slate-800/30'}
                  ${!isAccessible ? 'opacity-50' : ''}
                `}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Step Number & Icon */}
                      <div className="flex flex-col items-center">
                        <div className={`
                          w-12 h-12 rounded-full flex items-center justify-center mb-2
                          ${status === 'complete' ? 'bg-green-500/20 text-green-400' :
                            status === 'current' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-slate-700/50 text-slate-400'}
                        `}>
                          {status === 'complete' ? <CheckCircle className="h-6 w-6" /> : step.icon}
                        </div>
                        <Badge variant="outline" className={`
                          text-xs
                          ${status === 'complete' ? 'border-green-500/20 text-green-400' :
                            status === 'current' ? 'border-blue-500/20 text-blue-400' :
                            'border-slate-600 text-slate-400'}
                        `}>
                          Step {step.id}
                        </Badge>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-xl font-bold text-white">{step.title}</h3>
                          <div className="text-right">
                            <div className="text-lg font-bold text-blue-400">{step.cost}</div>
                            <div className="text-sm text-slate-400">{step.duration}</div>
                          </div>
                        </div>
                        
                        <p className="text-slate-300 mb-4">{step.description}</p>
                        
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <div className="text-sm font-semibold text-slate-400 mb-1">Platform</div>
                            <div className="text-blue-400 font-mono text-sm">{step.platform}</div>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-400 mb-1">Expected Outcome</div>
                            <div className="text-slate-300 text-sm">{step.outcome}</div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          {status === 'current' && isAccessible && (
                            <Button 
                              className="bg-gradient-to-r from-blue-500 to-purple-600"
                              onClick={() => handleStepComplete(step.id)}
                            >
                              Start Step {step.id}
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          )}
                          {status === 'complete' && (
                            <Button variant="outline" className="border-green-500/20 text-green-400">
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Completed
                            </Button>
                          )}
                          {status === 'upcoming' && !isAccessible && (
                            <Button variant="outline" disabled className="border-slate-600 text-slate-500">
                              <Clock className="mr-2 h-4 w-4" />
                              Requires Previous Steps
                            </Button>
                          )}
                          <Link href={`/${step.platform.split('.')[0]}`}>
                            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                              View Platform
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Guarantee */}
      <section className="px-4 py-16 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Success Guarantee</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">Risk-Free Planning</h3>
                <p className="text-slate-300">30-day money-back guarantee on all analysis and planning services</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">Expert Support</h3>
                <p className="text-slate-300">50+ years industry expertise guiding every step of your journey</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">Proven Results</h3>
                <p className="text-slate-300">95% of clients achieve profitability within 18 months using our system</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Join the only platform that takes you from idea to profitable laundromat business.
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-lg px-8 py-4"
            onClick={() => setCurrentStep(1)}
          >
            🇺🇸 Begin Your Journey - Step 1
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}