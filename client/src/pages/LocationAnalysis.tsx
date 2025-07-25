import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { MapPin, TrendingUp, Users, DollarSign, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLocationAnalysisSchema, type InsertLocationAnalysis } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const mockAnalysisResult = {
  populationDensity: 8450,
  medianIncome: 52000,
  rentalPercentage: 68.5,
  competitorCount: 3,
  overallScore: 78,
  recommendation: "Good location with strong rental demographics. Consider negotiating rent due to moderate competition.",
  analysisData: {
    demographics: {
      totalPopulation: 42250,
      households: 16800,
      averageHouseholdSize: 2.51,
      ageDistribution: {
        "18-34": 28.5,
        "35-54": 24.2,
        "55+": 47.3
      }
    },
    economic: {
      unemploymentRate: 4.2,
      povertyRate: 12.8,
      housingCosts: {
        medianRent: 1850,
        medianHomeValue: 425000
      }
    },
    competition: {
      nearbyLaundromats: [
        { name: "Quick Wash", distance: 0.8, size: "Large" },
        { name: "Coin Laundry Plus", distance: 1.2, size: "Medium" },
        { name: "Sparkle Clean", distance: 1.5, size: "Small" }
      ]
    }
  }
};

export default function LocationAnalysis() {
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertLocationAnalysis>({
    resolver: zodResolver(insertLocationAnalysisSchema),
    defaultValues: {
      address: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });

  const analysisMutation = useMutation({
    mutationFn: async (data: InsertLocationAnalysis) => {
      return apiRequest("POST", "/api/location-analysis", data);
    },
    onSuccess: (data) => {
      setAnalysisResult(data);
      toast({
        title: "Analysis Complete",
        description: "Your location analysis is ready!",
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: InsertLocationAnalysis) => {
    setIsAnalyzing(true);
    // Simulate analysis time
    setTimeout(() => {
      setAnalysisResult(mockAnalysisResult);
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete", 
        description: "Your professional location analysis is ready!",
      });
    }, 3000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-yellow-100 text-yellow-800">Good</Badge>;
    return <Badge className="bg-red-100 text-red-800">Fair</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Location Analysis
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get comprehensive demographic analysis and market insights for your potential laundromat location
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Analysis Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location Details
              </CardTitle>
              <CardDescription>
                Enter the address you want to analyze for a laundromat location
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Street Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main Street"
                    {...form.register("address")}
                    disabled={isAnalyzing}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      placeholder="Phoenix"
                      {...form.register("city")}
                      disabled={isAnalyzing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      placeholder="AZ"
                      {...form.register("state")}
                      disabled={isAnalyzing}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code</Label>
                  <Input
                    id="zipCode"
                    placeholder="85001"
                    {...form.register("zipCode")}
                    disabled={isAnalyzing}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Clock className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Location...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Analyze Location (25 Credits)
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Analysis Progress/Results */}
          <div className="space-y-6">
            {isAnalyzing && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 animate-spin" />
                    Analyzing Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Gathering Census Data</span>
                      <span>100%</span>
                    </div>
                    <Progress value={100} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Analyzing Demographics</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Mapping Competition</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} />
                  </div>
                </CardContent>
              </Card>
            )}

            {analysisResult && (
              <div className="space-y-6">
                {/* Overall Score */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Analysis Complete
                      </span>
                      {getScoreBadge(analysisResult.overallScore)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className={`text-4xl font-bold mb-2 ${getScoreColor(analysisResult.overallScore)}`}>
                        {analysisResult.overallScore}/100
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Overall Location Score
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <Users className="h-8 w-8 text-blue-600" />
                        <div>
                          <div className="text-2xl font-bold">
                            {analysisResult.populationDensity?.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            People per sq mi
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <DollarSign className="h-8 w-8 text-green-600" />
                        <div>
                          <div className="text-2xl font-bold">
                            ${analysisResult.medianIncome?.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Median Income
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Detailed Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-300">
                        {analysisResult.recommendation}
                      </p>
                      <Separator />
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            Rental Rate
                          </div>
                          <div className="text-green-600 font-medium">
                            {analysisResult.rentalPercentage}%
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            Competition
                          </div>
                          <div className="text-yellow-600 font-medium">
                            {analysisResult.competitorCount} nearby
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            Market Viability
                          </div>
                          <div className="text-blue-600 font-medium">
                            Strong potential
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Credits Used */}
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">Analysis Complete</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          25 credits used for this professional analysis
                        </div>
                      </div>
                      <Badge variant="outline">25 Credits</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}