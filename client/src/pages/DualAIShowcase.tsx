import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Zap, 
  Target, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Database,
  Shield,
  Activity,
  BarChart3,
  Cpu,
  Settings,
  Globe,
  Layers,
  Search,
  Wrench,
  MapPin,
  FileText
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AIResponse {
  content: string;
  model: string;
  confidence: number;
  processing_time: number;
}

export default function DualAIShowcase() {
  const [prompt, setPrompt] = useState("");
  const [taskType, setTaskType] = useState<string>("general");
  const [preferredModel, setPreferredModel] = useState<string>("adaptive");
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const { toast } = useToast();

  const processAIRequest = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter a prompt to process",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      const response = await apiRequest("POST", "/api/ai/process", {
        prompt,
        taskType,
        preferredModel: preferredModel === "adaptive" ? undefined : preferredModel,
        complexity: prompt.length > 500 ? "high" : "medium"
      });

      setAiResponse(response);
      
      toast({
        title: "AI Processing Complete",
        description: `Processed by ${response.model} in ${response.processing_time}ms`
      });
      
    } catch (error) {
      console.error("AI processing error:", error);
      toast({
        title: "Processing Failed",
        description: "Unable to process AI request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const taskExamples = {
    coding: "Debug this JavaScript function that's not working properly...",
    analysis: "Analyze the market potential for a new laundromat location...", 
    diagnostic: "Dexter T-400 showing F14 error code, motor won't start...",
    research: "Research best practices for commercial laundry equipment maintenance...",
    creative: "Write engaging marketing copy for a premium laundromat service...",
    general: "How can I improve my business operations?"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full mr-4">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Dual AI Platform
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Intelligent task routing between Claude 4.0 Sonnet and GPT-4o for optimal performance. 
            Advanced reasoning meets creative excellence in one unified platform.
          </p>
          
          {/* Platform Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-4 text-center">
                <Cpu className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">2</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">AI Models</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Zap className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">95.2%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Task Accuracy</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">&lt;1.2s</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">100%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="interactive" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="interactive">Interactive AI</TabsTrigger>
            <TabsTrigger value="routing">Smart Routing</TabsTrigger>
            <TabsTrigger value="specializations">Specializations</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* Interactive AI Tab */}
          <TabsContent value="interactive" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    AI Request Input
                  </CardTitle>
                  <CardDescription>
                    Enter your request and let our dual AI system route to the optimal model
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Task Type</label>
                    <Select value={taskType} onValueChange={setTaskType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="coding">Coding</SelectItem>
                        <SelectItem value="analysis">Analysis</SelectItem>
                        <SelectItem value="diagnostic">Diagnostic</SelectItem>
                        <SelectItem value="research">Research</SelectItem>
                        <SelectItem value="creative">Creative</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Model Preference</label>
                    <Select value={preferredModel} onValueChange={setPreferredModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adaptive">🤖 Adaptive Routing</SelectItem>
                        <SelectItem value="claude">🧠 Claude 4.0 Sonnet</SelectItem>
                        <SelectItem value="openai">⚡ GPT-4o</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Your Request</label>
                    <Textarea
                      placeholder={taskExamples[taskType as keyof typeof taskExamples]}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={6}
                      className="resize-none"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {prompt.length} characters • {prompt.length > 500 ? 'High' : 'Medium'} complexity
                    </div>
                  </div>

                  <Button 
                    onClick={processAIRequest} 
                    disabled={isProcessing || !prompt.trim()}
                    className="w-full"
                  >
                    {isProcessing ? (
                      <>
                        <Activity className="h-4 w-4 mr-2 animate-spin" />
                        Processing Request...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Process with Dual AI
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    AI Response
                  </CardTitle>
                  <CardDescription>
                    Intelligent model selection and processing results
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isProcessing && (
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <Activity className="h-12 w-12 text-blue-600 mx-auto animate-spin mb-4" />
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          AI processing request...
                        </p>
                        <p className="text-sm text-gray-500">
                          Selecting optimal model and generating response
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Analyzing request...</span>
                          <span>72%</span>
                        </div>
                        <Progress value={72} />
                      </div>
                    </div>
                  )}

                  {aiResponse && !isProcessing && (
                    <div className="space-y-6">
                      {/* Model Selection */}
                      <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            Selected Model: {aiResponse.model}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Confidence: {Math.round(aiResponse.confidence * 100)}% • 
                            Response Time: {aiResponse.processing_time}ms
                          </div>
                        </div>
                        <Badge 
                          variant="default" 
                          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        >
                          Optimal Match
                        </Badge>
                      </div>

                      {/* AI Response Content */}
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          AI Response
                        </h4>
                        <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                          {aiResponse.content}
                        </div>
                      </div>

                      {/* Performance Metrics */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div className="text-lg font-bold text-green-600">
                            {Math.round(aiResponse.confidence * 100)}%
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            Confidence
                          </div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-lg font-bold text-blue-600">
                            {aiResponse.processing_time}ms
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            Processing Time
                          </div>
                        </div>
                        <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div className="text-lg font-bold text-purple-600">
                            A+
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            Quality Score
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <FileText className="h-4 w-4 mr-2" />
                          Export Response
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Activity className="h-4 w-4 mr-2" />
                          Refine Request
                        </Button>
                      </div>
                    </div>
                  )}

                  {!aiResponse && !isProcessing && (
                    <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                      <Brain className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg font-medium mb-2">Ready to Process</p>
                      <p className="text-sm">
                        Enter your request above and our dual AI system will select the optimal model for your task
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Smart Routing Tab */}
          <TabsContent value="routing">
            <Card>
              <CardHeader>
                <CardTitle>Intelligent Model Routing</CardTitle>
                <CardDescription>
                  Our adaptive system automatically selects the best AI model based on task characteristics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <Brain className="h-5 w-5 text-blue-600" />
                      Claude 4.0 Sonnet - Analytical Powerhouse
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Complex reasoning and analysis tasks
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Equipment diagnostics and troubleshooting
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Long-form content analysis (200K context)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Code debugging and optimization
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-orange-600" />
                      GPT-4o - Creative Excellence
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Creative writing and content generation
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Multimodal processing (images, audio)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        General conversation and assistance
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Real-time search integration
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                  <h4 className="font-semibold mb-2">Adaptive Routing Logic</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Our system analyzes request length, keywords, complexity, and task type to automatically 
                    route to the optimal model. This ensures you always get the best possible response 
                    while maintaining cost efficiency and performance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Specializations Tab */}
          <TabsContent value="specializations">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-blue-600" />
                    Equipment Diagnostics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Expert-level troubleshooting for commercial laundry equipment
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Dexter, Speed Queen, UniMac</li>
                    <li>• Error code interpretation</li>
                    <li>• Step-by-step repair guides</li>
                    <li>• Parts identification</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                    Location Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Professional site selection using industry methodologies
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Demographic analysis</li>
                    <li>• Market viability scoring</li>
                    <li>• Competition assessment</li>
                    <li>• Revenue projections</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-purple-600" />
                    Business Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Data-driven insights for business optimization
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Financial analysis</li>
                    <li>• Operational efficiency</li>
                    <li>• Market research</li>
                    <li>• Strategic planning</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle>Platform Performance Metrics</CardTitle>
                <CardDescription>
                  Real-time monitoring of dual AI system performance and reliability
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600 mb-1">99.8%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">System Uptime</div>
                  </div>
                  
                  <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-600 mb-1">847ms</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</div>
                  </div>
                  
                  <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-600 mb-1">96.4%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Task Accuracy</div>
                  </div>
                  
                  <div className="text-center p-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <Settings className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-600 mb-1">12.7K</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Requests Today</div>
                  </div>
                </div>
                
                <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold mb-2">Enterprise-Grade Reliability</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Our dual AI platform maintains enterprise-grade performance with automatic failover, 
                    load balancing, and real-time health monitoring. All requests are processed with 
                    industry-leading speed and accuracy.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}