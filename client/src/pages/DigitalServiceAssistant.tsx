import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MessageSquare, 
  Send, 
  Mic, 
  Camera, 
  Upload, 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Phone,
  DollarSign,
  MapPin,
  FileText,
  Zap,
  Brain,
  Settings,
  Video,
  Image,
  Download,
  Star,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  attachments?: string[];
  diagnosis?: {
    issue: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    solution: string;
    cost: string;
    timeframe: string;
  };
}

interface ServiceCall {
  id: string;
  equipment: string;
  issue: string;
  status: 'diagnosed' | 'scheduled' | 'in-progress' | 'completed';
  cost: string;
  technician?: string;
  scheduledDate?: string;
}

const commonIssues = [
  { id: 'washer-not-spinning', text: 'Washer not spinning', category: 'Washers' },
  { id: 'dryer-not-heating', text: 'Dryer not heating', category: 'Dryers' },
  { id: 'coin-jam', text: 'Coin mechanism jammed', category: 'Payment' },
  { id: 'water-leak', text: 'Water leak detected', category: 'Plumbing' },
  { id: 'electrical-issue', text: 'Electrical problems', category: 'Electrical' },
  { id: 'door-stuck', text: 'Door won\'t open/close', category: 'Mechanical' }
];

export default function DigitalServiceAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hi! I\'m your Digital Service Tech assistant. I can help diagnose equipment issues, schedule repairs, and provide maintenance guidance. What can I help you with today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [serviceCalls] = useState<ServiceCall[]>([
    {
      id: '1',
      equipment: 'Washer #3',
      issue: 'Not draining properly',
      status: 'scheduled',
      cost: '$185',
      technician: 'Mike Johnson',
      scheduledDate: 'Tomorrow 2:00 PM'
    },
    {
      id: '2',
      equipment: 'Dryer #7',
      issue: 'Heating element failure',
      status: 'completed',
      cost: '$245',
      technician: 'Sarah Wilson'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const diagnoseMutation = useMutation({
    mutationFn: async (issue: string) => {
      return apiRequest('POST', '/api/diagnose-equipment', { issue });
    },
    onSuccess: (data: any) => {
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'assistant',
        content: data.response || "I've analyzed the issue and here's my recommendation.",
        timestamp: new Date(),
        diagnosis: data.diagnosis
      };
      setMessages(prev => [...prev, assistantMessage]);
    },
    onError: () => {
      toast({
        title: "Diagnosis Failed",
        description: "Unable to diagnose the issue. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    diagnoseMutation.mutate(inputMessage);
    setInputMessage('');
  };

  const handleQuickIssue = (issue: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: issue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    diagnoseMutation.mutate(issue);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'diagnosed': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-orange-100 text-orange-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="Digital Service Tech Assistant - AI Equipment Diagnostics | Laundry Guys"
        description="24/7 AI-powered equipment diagnostics and repair assistance. Reduce service calls by 80% with instant troubleshooting and maintenance guidance."
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Digital Service Tech Assistant
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            24/7 AI-powered equipment diagnostics and repair assistance
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Badge className="bg-green-100 text-green-800">
              80% Fewer Service Calls
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              24/7 Available
            </Badge>
            <Badge className="bg-purple-100 text-purple-800">
              Instant Diagnosis
            </Badge>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Chat Assistant
            </TabsTrigger>
            <TabsTrigger value="quick-diagnosis" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Quick Diagnosis
            </TabsTrigger>
            <TabsTrigger value="service-calls" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Service Calls
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Maintenance
            </TabsTrigger>
          </TabsList>

          {/* Chat Assistant */}
          <TabsContent value="chat">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Chat Interface */}
              <div className="lg:col-span-2">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-teal-600" />
                      AI Service Assistant
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[80%] p-3 rounded-lg ${
                              message.type === 'user'
                                ? 'bg-teal-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p>{message.content}</p>
                            {message.diagnosis && (
                              <div className="mt-3 p-3 bg-white rounded border">
                                <div className="flex items-center gap-2 mb-2">
                                  <AlertTriangle className="h-4 w-4" />
                                  <span className="font-semibold">Diagnosis</span>
                                  <Badge className={getSeverityColor(message.diagnosis.severity)}>
                                    {message.diagnosis.severity}
                                  </Badge>
                                </div>
                                <p className="text-sm mb-2"><strong>Issue:</strong> {message.diagnosis.issue}</p>
                                <p className="text-sm mb-2"><strong>Solution:</strong> {message.diagnosis.solution}</p>
                                <div className="flex gap-4 text-sm">
                                  <span><strong>Cost:</strong> {message.diagnosis.cost}</span>
                                  <span><strong>Time:</strong> {message.diagnosis.timeframe}</span>
                                </div>
                              </div>
                            )}
                            <div className="text-xs opacity-70 mt-2">
                              {message.timestamp.toLocaleTimeString()}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="flex gap-2">
                      <Input
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Describe the equipment issue..."
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        disabled={diagnoseMutation.isPending}
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!inputMessage.trim() || diagnoseMutation.isPending}
                        className="bg-teal-600 hover:bg-teal-700"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsRecording(!isRecording)}
                        className={isRecording ? 'bg-red-100' : ''}
                      >
                        <Mic className="h-4 w-4" />
                      </Button>
                      <Button variant="outline">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/equipment-diagnostics-pro">
                      <Button className="w-full justify-start">
                        <Wrench className="h-4 w-4 mr-2" />
                        Full Diagnostics
                      </Button>
                    </Link>
                    <Link href="/consulting">
                      <Button variant="outline" className="w-full justify-start">
                        <Phone className="h-4 w-4 mr-2" />
                        Schedule Service
                      </Button>
                    </Link>
                    <Link href="/parts-marketplace">
                      <Button variant="outline" className="w-full justify-start">
                        <Upload className="h-4 w-4 mr-2" />
                        Order Parts
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Service Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Issues Resolved</span>
                        <span className="font-semibold">847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Avg Response</span>
                        <span className="font-semibold">&lt; 30 sec</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Cost Savings</span>
                        <span className="font-semibold text-green-600">$12,450</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Quick Diagnosis */}
          <TabsContent value="quick-diagnosis">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commonIssues.map((issue) => (
                <Card key={issue.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                        <Wrench className="h-5 w-5 text-teal-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{issue.text}</h3>
                        <p className="text-sm text-gray-600">{issue.category}</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleQuickIssue(issue.text)}
                      className="w-full bg-teal-600 hover:bg-teal-700"
                      disabled={diagnoseMutation.isPending}
                    >
                      Get Diagnosis
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Service Calls */}
          <TabsContent value="service-calls">
            <div className="space-y-6">
              {serviceCalls.map((call) => (
                <Card key={call.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{call.equipment}</h3>
                        <p className="text-gray-600">{call.issue}</p>
                      </div>
                      <Badge className={getStatusColor(call.status)}>
                        {call.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Cost:</span>
                        <span className="ml-2 font-semibold">{call.cost}</span>
                      </div>
                      {call.technician && (
                        <div>
                          <span className="text-gray-500">Technician:</span>
                          <span className="ml-2">{call.technician}</span>
                        </div>
                      )}
                      {call.scheduledDate && (
                        <div>
                          <span className="text-gray-500">Scheduled:</span>
                          <span className="ml-2">{call.scheduledDate}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Maintenance */}
          <TabsContent value="maintenance">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Preventive Maintenance Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <h4 className="font-semibold">Monthly Filter Cleaning</h4>
                        <p className="text-sm text-gray-600">All dryers</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Done
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <h4 className="font-semibold">Quarterly Belt Inspection</h4>
                        <p className="text-sm text-gray-600">Washers #1-5</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        <Clock className="h-3 w-3 mr-1" />
                        Due Soon
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Equipment Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Washer #1</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-green-200 rounded">
                          <div className="w-3/4 h-full bg-green-600 rounded"></div>
                        </div>
                        <span className="text-sm">95%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Dryer #3</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-yellow-200 rounded">
                          <div className="w-2/3 h-full bg-yellow-600 rounded"></div>
                        </div>
                        <span className="text-sm">67%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Washer #4</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-red-200 rounded">
                          <div className="w-1/3 h-full bg-red-600 rounded"></div>
                        </div>
                        <span className="text-sm">34%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Pricing & Upgrade */}
        <Card className="mt-12 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-teal-700 dark:text-teal-300">
              Upgrade to Digital Service Tech Pro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">$299</div>
                <div className="text-sm text-gray-600">per month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">80%</div>
                <div className="text-sm text-gray-600">fewer service calls</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">$2,400</div>
                <div className="text-sm text-gray-600">average monthly savings</div>
              </div>
            </div>
            <div className="flex justify-center">
              <Link href="/checkout?service=digital-service-tech&amount=299">
                <Button className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-3">
                  Start 7-Day Free Trial
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}