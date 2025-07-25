import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Wrench, 
  AlertTriangle, 
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Phone
} from "lucide-react";

export default function ServiceTechAI() {
  const aiCapabilities = [
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "Predictive Diagnostics",
      description: "AI identifies potential equipment failures before they happen, preventing costly downtime"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Smart Maintenance Scheduling", 
      description: "Automated maintenance alerts based on usage patterns and manufacturer recommendations"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Performance Optimization",
      description: "Real-time monitoring and recommendations to maximize efficiency and reduce operating costs"
    },
    {
      icon: <Bot className="h-6 w-6" />,
      title: "24/7 Virtual Technician",
      description: "Instant troubleshooting assistance with step-by-step repair guidance and parts ordering"
    }
  ];

  const troubleshootingScenarios = [
    {
      issue: "Washer Not Spinning",
      solution: "Check door latch alignment and inspect drive belt tension",
      timesSaved: "45 minutes",
      costSaved: "$120"
    },
    {
      issue: "Dryer Overheating", 
      solution: "Clean lint filter and verify exhaust vent airflow",
      timesSaved: "30 minutes",
      costSaved: "$85"
    },
    {
      issue: "Payment System Error",
      solution: "Reset card reader and update firmware to v3.2.1", 
      timesSaved: "60 minutes",
      costSaved: "$150"
    }
  ];

  const pricingTiers = [
    {
      name: "Essential",
      price: "$99",
      features: [
        "Basic diagnostics AI",
        "Maintenance scheduling",
        "Email support",
        "Up to 20 machines"
      ]
    },
    {
      name: "Professional", 
      price: "$199",
      popular: true,
      features: [
        "Advanced predictive analytics",
        "24/7 AI troubleshooting",
        "Priority phone support", 
        "Up to 50 machines",
        "Performance optimization",
        "Parts ordering integration"
      ]
    },
    {
      name: "Enterprise",
      price: "$399", 
      features: [
        "Custom AI training",
        "Dedicated account manager",
        "Multiple locations",
        "Unlimited machines",
        "API integrations",
        "On-site training"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24">
      {/* Header */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-6">
            <Bot className="w-4 h-4 mr-2" />
            AI-Powered Service Technology
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            ServiceTech AI
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Revolutionary AI-powered service platform that prevents equipment failures, optimizes performance, 
            and provides 24/7 technical support for your laundromat operations.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-slate-400">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-blue-400" />
              24/7 availability
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              95% issue resolution
            </div>
            <div className="flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-purple-400" />
              40% cost reduction
            </div>
          </div>
        </div>
      </section>

      {/* Hero Demo */}
      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Live AI Assistant</h3>
                  <p className="text-slate-300">Try our AI troubleshooting demo</p>
                </div>
                <div className="flex items-center text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Online</span>
                </div>
              </div>
              
              <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
                <div className="flex items-start mb-4">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center mr-3">
                    <Bot className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm mb-1">ServiceTech AI</div>
                    <div className="text-slate-300">
                      I detected unusual vibration patterns in Washer #3. Based on the frequency analysis, 
                      this suggests an unbalanced load or worn shock absorbers. Would you like me to run 
                      a diagnostic cycle?
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Run Diagnostic
                </Button>
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  Schedule Maintenance
                </Button>
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  Order Parts
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Advanced AI Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {aiCapabilities.map((capability, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-blue-400">{capability.icon}</div>
                  </div>
                  <CardTitle className="text-white">{capability.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300">
                    {capability.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Troubleshooting Examples */}
      <section className="px-4 py-16 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Real Problem Solving</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {troubleshootingScenarios.map((scenario, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-white text-lg">{scenario.issue}</CardTitle>
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-4">{scenario.solution}</p>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div className="text-green-400 font-semibold">Time Saved</div>
                      <div className="text-slate-400">{scenario.timesSaved}</div>
                    </div>
                    <div>
                      <div className="text-blue-400 font-semibold">Cost Saved</div>
                      <div className="text-slate-400">{scenario.costSaved}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`${tier.popular ? 'border-blue-500 ring-1 ring-blue-500/20' : 'border-slate-700'} bg-slate-800/50`}>
                <CardHeader>
                  {tier.popular && (
                    <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 w-fit mb-4">
                      Most Popular
                    </Badge>
                  )}
                  <CardTitle className="text-white text-2xl">{tier.name}</CardTitle>
                  <div className="text-3xl font-bold text-white">
                    {tier.price}
                    <span className="text-lg text-slate-400">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-slate-300">
                        <CheckCircle className="w-4 h-4 text-green-400 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${tier.popular ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}
                  >
                    {tier.popular ? 'Start Free Trial' : 'Get Started'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Reduce Service Costs by 40%?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Join 500+ laundromat owners using ServiceTech AI to prevent breakdowns and optimize operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90"
            >
              Start 30-Day Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              <Phone className="mr-2 h-5 w-5" />
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}