import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Search, 
  Download, 
  FileText, 
  Wrench, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  CheckCircle,
  Package,
  Phone,
  MapPin,
  Star,
  Zap,
  Settings,
  BookOpen
} from "lucide-react";

interface Equipment {
  id: string;
  brand: string;
  model: string;
  category: string;
  manualUrl?: string;
  brochureData?: any;
  specifications?: any;
  commonIssues?: any;
}

interface DiagnosticResult {
  diagnosis: string;
  confidence: number;
  repairSteps: string[];
  partsNeeded: any[];
  estimatedCost: number;
  difficulty: string;
  estimatedTime: number;
}

export default function EquipmentDiagnosticsPro() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [issueDescription, setIssueDescription] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock equipment database with instant manual access
  const equipmentDatabase: Equipment[] = [
    {
      id: "1",
      brand: "Speed Queen",
      model: "SFNNCASP113TW01",
      category: "Front Load Washer",
      manualUrl: "/manuals/speed-queen-sfnncasp113tw01.pdf",
      specifications: {
        capacity: "27 lbs",
        dimensions: "27.5\" W x 31.5\" D x 43\" H",
        voltage: "220V",
        waterTemp: "Up to 160°F"
      },
      commonIssues: [
        "Door seal leakage",
        "Drain pump failure",
        "Control board malfunction",
        "Bearing wear"
      ]
    },
    {
      id: "2", 
      brand: "Huebsch",
      model: "HXN111WD",
      category: "Stack Washer/Dryer",
      manualUrl: "/manuals/huebsch-hxn111wd.pdf",
      specifications: {
        washerCapacity: "11 lbs",
        dryerCapacity: "11 lbs", 
        dimensions: "27\" W x 28\" D x 75\" H",
        voltage: "220V/440V"
      }
    },
    {
      id: "3",
      brand: "Continental Girbau",
      model: "CW-40",
      category: "Commercial Washer",
      manualUrl: "/manuals/continental-cw40.pdf",
      specifications: {
        capacity: "40 lbs",
        extractorSpeed: "200 G-Force",
        waterTemp: "Up to 185°F"
      }
    }
  ];

  const handleEquipmentSearch = async () => {
    try {
      const response = await fetch(`/api/equipment/search?query=${encodeURIComponent(searchQuery)}`);
      const results = await response.json();
      
      if (results.length > 0) {
        setSelectedEquipment(results[0]);
      } else {
        // Fallback to mock data for demo
        const mockResults = equipmentDatabase.filter(eq => 
          eq.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          eq.model.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (mockResults.length > 0) {
          setSelectedEquipment(mockResults[0]);
        }
      }
    } catch (error) {
      console.error("Equipment search failed:", error);
      // Fallback to mock data
      const results = equipmentDatabase.filter(eq => 
        eq.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eq.model.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (results.length > 0) {
        setSelectedEquipment(results[0]);
      }
    }
  };

  const handleDiagnosis = async () => {
    if (!selectedEquipment || !issueDescription) return;
    
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('/api/equipment/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          equipmentId: selectedEquipment.id,
          brand: selectedEquipment.brand,
          model: selectedEquipment.model,
          issueDescription,
          symptoms
        })
      });

      if (response.ok) {
        const result = await response.json();
        setDiagnosticResult(result);
      } else {
        throw new Error('Diagnosis failed');
      }
    } catch (error) {
      console.error("Diagnosis failed:", error);
      // Fallback to mock result for demo
      const mockResult: DiagnosticResult = {
        diagnosis: "Based on symptoms, likely drain pump failure with possible lint blockage. Water retention indicates pump motor or impeller damage.",
        confidence: 92,
        repairSteps: [
          "Disconnect power and water supply",
          "Remove front panel and access drain pump",
          "Check for lint/debris blockage in pump housing",
          "Test pump motor continuity with multimeter",
          "Replace drain pump assembly if motor failed",
          "Reassemble and test drainage cycle"
        ],
        partsNeeded: [
          {
            name: "Drain Pump Assembly",
            partNumber: "SQ-DP-113",
            price: 85.99,
            supplier: "Parts King Supply"
          },
          {
            name: "Pump Housing Gasket",
            partNumber: "SQ-PHG-02",
            price: 12.50,
            supplier: "Parts King Supply"
          }
        ],
        estimatedCost: 145.75,
        difficulty: "Medium",
        estimatedTime: 90
      };
      
      setDiagnosticResult(mockResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const addSymptom = (symptom: string) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-teal-500 rounded-full">
              <Wrench className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Digital Service Tech Pro
            </h1>
          </div>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            30+ Years Commercial Equipment Expertise • Instant Manual Access • AI-Powered Diagnostics
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-teal-500" />
              <span>Instant Diagnostics</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-blue-500" />
              <span>Instant Manuals</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-green-500" />
              <span>Parts Ordering</span>
            </div>
          </div>
        </div>

        {/* Equipment Search */}
        <Card className="shadow-lg border-0 bg-white/70 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Equipment Lookup & Manual Access
            </CardTitle>
            <CardDescription>
              Enter brand and model for instant manual access and diagnostic capabilities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Input
                placeholder="Search by brand/model (e.g., Speed Queen SFNNCASP113TW01)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && handleEquipmentSearch()}
              />
              <Button onClick={handleEquipmentSearch} className="bg-teal-600 hover:bg-teal-700">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
            
            {selectedEquipment && (
              <div className="mt-6 p-6 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-lg border">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">{selectedEquipment.brand} {selectedEquipment.model}</h3>
                    <Badge variant="secondary">{selectedEquipment.category}</Badge>
                    
                    {selectedEquipment.specifications && (
                      <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                        {Object.entries(selectedEquipment.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="font-medium">{key}:</span>
                            <span>{value as string}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          View Manual
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh]">
                        <DialogHeader>
                          <DialogTitle>Service Manual - {selectedEquipment.brand} {selectedEquipment.model}</DialogTitle>
                        </DialogHeader>
                        <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-lg text-center">
                          <FileText className="h-16 w-16 mx-auto mb-4 text-slate-400" />
                          <p className="text-lg font-medium mb-2">Service Manual Available</p>
                          <p className="text-slate-600 dark:text-slate-400 mb-4">
                            Complete technical documentation with wiring diagrams, troubleshooting guides, and parts lists
                          </p>
                          <Button className="bg-teal-600 hover:bg-teal-700">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF Manual
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Download className="h-4 w-4 mr-2" />
                      Brochure
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Diagnostic Interface */}
        {selectedEquipment && (
          <Card className="shadow-lg border-0 bg-white/70 backdrop-blur">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                AI Diagnostic Analysis
              </CardTitle>
              <CardDescription>
                Describe the issue for instant expert diagnosis and repair guidance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Issue Description</label>
                  <Textarea
                    placeholder="Describe the problem in detail (e.g., 'Washer not draining completely, water remains at bottom after cycle')"
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Quick Symptoms</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {["Water not draining", "Unusual noise", "Not starting", "Overheating", "Vibration", "Door won't lock"].map((symptom) => (
                      <Button
                        key={symptom}
                        variant="outline"
                        size="sm"
                        onClick={() => addSymptom(symptom)}
                        className={symptoms.includes(symptom) ? "bg-teal-100 border-teal-300" : ""}
                      >
                        {symptom}
                      </Button>
                    ))}
                  </div>
                  
                  {symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {symptoms.map((symptom, idx) => (
                        <Badge key={idx} variant="secondary">{symptom}</Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handleDiagnosis}
                  disabled={!issueDescription || isAnalyzing}
                  className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Settings className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing with 30+ Years Expertise...
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 mr-2" />
                      Get Expert Diagnosis
                    </>
                  )}
                </Button>
              </div>

              {/* Analysis Progress */}
              {isAnalyzing && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 animate-spin text-teal-600" />
                    <span className="font-medium">AI Expert Analysis in Progress...</span>
                  </div>
                  <Progress value={66} className="h-2" />
                  <div className="text-sm text-slate-600 space-y-1">
                    <div>✓ Equipment specifications loaded</div>
                    <div>✓ Common issue database consulted</div>
                    <div className="text-teal-600">→ Generating expert diagnosis...</div>
                  </div>
                </div>
              )}

              {/* Diagnostic Results */}
              {diagnosticResult && (
                <div className="space-y-6 mt-8">
                  <Separator />
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-green-200 bg-green-50 dark:bg-green-900/20">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="font-medium">Confidence</span>
                        </div>
                        <div className="text-2xl font-bold text-green-700">{diagnosticResult.confidence}%</div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <span className="font-medium">Repair Time</span>
                        </div>
                        <div className="text-2xl font-bold text-blue-700">{diagnosticResult.estimatedTime} min</div>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="h-5 w-5 text-orange-600" />
                          <span className="font-medium">Est. Cost</span>
                        </div>
                        <div className="text-2xl font-bold text-orange-700">${diagnosticResult.estimatedCost}</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Tabs defaultValue="diagnosis" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="diagnosis">Expert Diagnosis</TabsTrigger>
                      <TabsTrigger value="repair">Repair Steps</TabsTrigger>
                      <TabsTrigger value="parts">Parts & Ordering</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="diagnosis" className="mt-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500" />
                            Expert Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription className="text-base">
                              {diagnosticResult.diagnosis}
                            </AlertDescription>
                          </Alert>
                          
                          <div className="mt-4 flex items-center gap-4">
                            <Badge variant={diagnosticResult.difficulty === 'Easy' ? 'default' : 
                                           diagnosticResult.difficulty === 'Medium' ? 'secondary' : 'destructive'}>
                              {diagnosticResult.difficulty} Repair
                            </Badge>
                            <span className="text-sm text-slate-600">Based on 30+ years commercial equipment experience</span>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="repair" className="mt-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Step-by-Step Repair Guide</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ScrollArea className="h-[400px]">
                            <div className="space-y-4">
                              {diagnosticResult.repairSteps.map((step, idx) => (
                                <div key={idx} className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                  <div className="flex-shrink-0 w-8 h-8 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-bold text-teal-700 dark:text-teal-300">{idx + 1}</span>
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-sm">{step}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </ScrollArea>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="parts" className="mt-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Package className="h-5 w-5" />
                            Required Parts & Ordering
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {diagnosticResult.partsNeeded.map((part, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="flex-1">
                                  <h4 className="font-medium">{part.name}</h4>
                                  <p className="text-sm text-slate-600">Part #: {part.partNumber}</p>
                                  <p className="text-sm text-slate-600">Supplier: {part.supplier}</p>
                                </div>
                                <div className="text-right">
                                  <div className="text-lg font-bold">${part.price}</div>
                                  <Button size="sm" className="mt-2">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Order Now
                                  </Button>
                                </div>
                              </div>
                            ))}
                            
                            <div className="pt-4 border-t">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">Total Parts Cost:</span>
                                <span className="text-xl font-bold">${diagnosticResult.estimatedCost}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              )}
            </CardContent>
          </Card>
        )}
        
        {/* Service Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20">
            <CardHeader>
              <CardTitle className="text-teal-700 dark:text-teal-300">Technical Diagnostics Plus</CardTitle>
              <CardDescription>Advanced equipment analysis with manual access</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-teal-700 dark:text-teal-300 mb-4">$79</div>
              <ul className="space-y-2 text-sm">
                <li>✓ Instant manual access</li>
                <li>✓ AI diagnostic analysis</li>
                <li>✓ Parts identification</li>
                <li>✓ Basic repair guidance</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-blue-300">Style Consulting</CardTitle>
              <CardDescription>Expert aesthetic and efficiency optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700 dark:text-blue-300 mb-4">$249</div>
              <ul className="space-y-2 text-sm">
                <li>✓ Equipment layout design</li>
                <li>✓ Aesthetic consultation</li>
                <li>✓ Efficiency optimization</li>
                <li>✓ Brand consistency</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardHeader>
              <CardTitle className="text-purple-700 dark:text-purple-300">Master Package</CardTitle>
              <CardDescription>Complete service tech mastery solution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-700 dark:text-purple-300 mb-4">$399</div>
              <ul className="space-y-2 text-sm">
                <li>✓ Everything in previous tiers</li>
                <li>✓ Priority expert support</li>
                <li>✓ Custom repair procedures</li>
                <li>✓ Parts ordering assistance</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}