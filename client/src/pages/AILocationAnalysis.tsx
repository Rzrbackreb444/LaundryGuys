import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Brain, 
  MapPin, 
  TrendingUp, 
  Users, 
  DollarSign,
  Zap,
  Clock,
  CheckCircle,
  ArrowRight,
  Target,
  BarChart3,
  Home
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const locationSchema = z.object({
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().min(5, "ZIP code is required")
});

type LocationForm = z.infer<typeof locationSchema>;

export default function AILocationAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LocationForm>({
    resolver: zodResolver(locationSchema)
  });

  const onSubmit = async (data: LocationForm) => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const aiFeatures = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Demographics",
      description: "Advanced machine learning analyzes population density, income levels, and rental percentages instantly"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Elite PEP Intelligence System",
      description: "Automated Population-Exposure-Parking analysis using 50+ years of industry expertise"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Competitor Intelligence",
      description: "Real-time competitor mapping with market saturation analysis and opportunity identification"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Revenue Projections",
      description: "Predictive modeling for cash flow, ROI timelines, and break-even analysis"
    }
  ];

  const analysisMetrics = [
    { label: "Population Density", value: "23,450/sq mi", status: "excellent", color: "text-green-400" },
    { label: "Median Income", value: "$67,890", status: "good", color: "text-blue-400" },
    { label: "Rental Rate", value: "68%", status: "optimal", color: "text-green-400" },
    { label: "Competition", value: "Low", status: "excellent", color: "text-green-400" },
    { label: "Market Score", value: "92/100", status: "exceptional", color: "text-purple-400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24">
      {/* Header */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 mb-6">
            <Brain className="w-4 h-4 mr-2" />
            AI-Powered Analysis
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-6">
            AI Location Analysis
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Get instant, professional-grade demographic analysis powered by advanced AI and 50+ years of industry expertise. 
            Results in minutes, not days.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-slate-400">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-blue-400" />
              3-minute analysis
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              99.2% accuracy rate
            </div>
            <div className="flex items-center">
              <Zap className="w-4 h-4 mr-2 text-purple-400" />
              Instant results
            </div>
          </div>
        </div>
      </section>

      {/* Analysis Form */}
      <section className="px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Analyze Your Location</CardTitle>
              <CardDescription className="text-slate-300">
                Enter the address for instant AI-powered demographic analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!analysisComplete ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="address" className="text-white">Street Address</Label>
                    <Input
                      {...register("address")}
                      className="bg-slate-900/50 border-slate-600 text-white"
                      placeholder="123 Main Street"
                    />
                    {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address.message}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-white">City</Label>
                      <Input
                        {...register("city")}
                        className="bg-slate-900/50 border-slate-600 text-white"
                        placeholder="Minneapolis"
                      />
                      {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="state" className="text-white">State</Label>
                      <Input
                        {...register("state")}
                        className="bg-slate-900/50 border-slate-600 text-white"
                        placeholder="MN"
                      />
                      {errors.state && <p className="text-red-400 text-sm mt-1">{errors.state.message}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="zipCode" className="text-white">ZIP Code</Label>
                    <Input
                      {...register("zipCode")}
                      className="bg-slate-900/50 border-slate-600 text-white"
                      placeholder="55401"
                    />
                    {errors.zipCode && <p className="text-red-400 text-sm mt-1">{errors.zipCode.message}</p>}
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:opacity-90"
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Analyzing Location...
                      </>
                    ) : (
                      <>
                        Start AI Analysis - $299
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Analysis Complete!</h3>
                  <p className="text-slate-300 mb-6">Your comprehensive location report is ready</p>
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-600">
                    View Full Report
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sample Analysis Results */}
      {analysisComplete && (
        <section className="px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Sample Analysis Results</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {analysisMetrics.map((metric, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-4 text-center">
                    <div className={`text-2xl font-bold ${metric.color} mb-2`}>
                      {metric.value}
                    </div>
                    <div className="text-sm text-slate-300 mb-1">{metric.label}</div>
                    <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-xs">
                      {metric.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 mb-4">
                Overall Recommendation: HIGHLY RECOMMENDED
              </Badge>
              <p className="text-slate-300 max-w-2xl mx-auto">
                This location shows exceptional potential with optimal demographics, low competition, 
                and strong market fundamentals. Projected ROI: 18-24 months.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* AI Features */}
      <section className="px-4 py-16 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Advanced AI Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {aiFeatures.map((feature, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-purple-400">{feature.icon}</div>
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Simple, Transparent Pricing</h2>
          <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20">
            <CardContent className="p-8">
              <div className="text-4xl font-bold text-white mb-2">$299</div>
              <div className="text-slate-300 mb-6">Per Location Analysis</div>
              <ul className="text-left space-y-3 mb-8">
                {[
                  "Complete demographic analysis",
                  "AI-powered market scoring", 
                  "Competitor intelligence report",
                  "Revenue projections & ROI",
                  "Elite PEP Intelligence methodology",
                  "Instant 3-minute results"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center text-slate-300">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:opacity-90"
              >
                Start Analysis Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}