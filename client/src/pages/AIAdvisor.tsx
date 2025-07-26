import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Zap, 
  MessageSquare, 
  TrendingUp, 
  Target, 
  Lightbulb, 
  BarChart3,
  CheckCircle, 
  ArrowRight,
  Brain,
  Sparkles,
  Clock,
  Shield
} from "lucide-react";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function AIAdvisor() {
  const [question, setQuestion] = useState('');
  const [businessType, setBusinessType] = useState('');
  
  const advisorServices = [
    {
      title: "Business Strategy AI",
      description: "Strategic planning and growth optimization using advanced AI analysis",
      features: ["Market analysis", "Growth strategies", "Competitive positioning", "Revenue optimization"],
      pricing: "$99/month",
      icon: Target,
      color: "blue"
    },
    {
      title: "Financial Planning AI",
      description: "AI-powered financial modeling and investment analysis",
      features: ["ROI projections", "Cash flow analysis", "Investment planning", "Risk assessment"],
      pricing: "$149/month",
      icon: TrendingUp,
      color: "green"
    },
    {
      title: "Operations AI",
      description: "Operational efficiency and process optimization guidance",
      features: ["Workflow optimization", "Cost reduction", "Quality control", "Performance metrics"],
      pricing: "$199/month",
      icon: BarChart3,
      color: "purple"
    },
    {
      title: "Innovation AI",
      description: "Cutting-edge industry insights and innovation opportunities",
      features: ["Industry trends", "Technology adoption", "Innovation strategies", "Future planning"],
      pricing: "$249/month",
      icon: Lightbulb,
      color: "orange"
    }
  ];

  const expertiseAreas = [
    { area: "Market Analysis", confidence: 98 },
    { area: "Financial Planning", confidence: 96 },
    { area: "Operations Management", confidence: 94 },
    { area: "Equipment Selection", confidence: 97 },
    { area: "Location Assessment", confidence: 95 },
    { area: "Revenue Optimization", confidence: 93 },
    { area: "Risk Management", confidence: 91 },
    { area: "Growth Strategy", confidence: 89 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleSEOHead 
        title="AI Business Advisor - Intelligent Laundry Business Guidance | Laundry Guys"
        description="Get AI-powered business advice, strategic planning, and operational guidance for your laundromat business."
      />
      
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-3">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl font-bold text-slate-900">
                AI Business Advisor
              </h1>
            </div>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Get intelligent business guidance powered by advanced AI trained on 25+ years of industry data. 
              Strategic planning, financial analysis, and operational optimization at your fingertips.
            </p>
            
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">25+ Years</div>
                <div className="text-sm text-slate-600">Industry Data</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">50M+</div>
                <div className="text-sm text-slate-600">Data Points</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-slate-600">Availability</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">95%</div>
                <div className="text-sm text-slate-600">Accuracy Rate</div>
              </div>
            </div>

            {/* Quick Question */}
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  Ask Your Business Question
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea 
                  placeholder="What business challenge would you like help with? (e.g., 'How can I increase my laundromat's revenue by 20%?')"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Brain className="h-4 w-4 mr-2" />
                  Get AI Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          
          {/* AI Services */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              AI Advisory Services
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {advisorServices.map((service, index) => (
                <Card key={index} className="relative overflow-hidden">
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${service.color}-500`}></div>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg bg-${service.color}-100`}>
                        <service.icon className={`h-5 w-5 text-${service.color}-600`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <Badge variant="secondary">{service.pricing}</Badge>
                      </div>
                    </div>
                    <p className="text-slate-600">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="text-sm font-semibold text-slate-900 mb-3">AI Capabilities:</div>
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
                      Start AI Advisory
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* AI Expertise Areas */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              AI Expertise Areas
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {expertiseAreas.map((expertise, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="text-lg font-semibold text-slate-900 mb-2">{expertise.area}</div>
                    <div className="text-2xl font-bold text-blue-600 mb-2">{expertise.confidence}%</div>
                    <div className="text-sm text-slate-500">Confidence Level</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${expertise.confidence}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sample Questions */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Popular Business Questions
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "How can I increase my revenue by 25%?",
                "What's the optimal pricing strategy?",
                "Should I expand to a second location?",
                "How do I reduce operational costs?",
                "What equipment upgrades should I prioritize?",
                "How can I improve customer retention?"
              ].map((q, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <div className="font-medium text-slate-900 mb-2">"{q}"</div>
                        <div className="text-sm text-slate-500">Click to get AI analysis</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Instant Analysis</h3>
                <p className="text-slate-600">
                  Get comprehensive business analysis and recommendations in seconds, not days.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Industry Expertise</h3>
                <p className="text-slate-600">
                  Trained on 25+ years of laundromat industry data and best practices.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Actionable Insights</h3>
                <p className="text-slate-600">
                  Receive specific, actionable recommendations you can implement immediately.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Ready for AI-Powered Business Growth?</CardTitle>
              <p className="text-center text-blue-100">
                Start your AI advisory subscription and transform your business today
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <Button variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100" size="lg">
                <Brain className="h-5 w-5 mr-2" />
                Start AI Advisory ($99/month)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}