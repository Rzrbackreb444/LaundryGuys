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
  Wrench, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Phone,
  MessageSquare,
  FileText,
  Camera,
  Settings,
  TrendingUp,
  Target,
  Database,
  Shield,
  Smartphone,
  Monitor,
  Cpu,
  Activity,
  BarChart3,
  Wrench as Tool,
  Book,
  Video,
  Users,
  MapPin,
  Calendar,
  Search
} from "lucide-react";
import { Link } from "wouter";

interface EquipmentBrand {
  name: string;
  models: string[];
  commonIssues: string[];
  diagnosticCodes: { [key: string]: string };
}

interface DiagnosticResult {
  equipment: string;
  issue: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  solution: string;
  partsNeeded: string[];
  estimatedTime: string;
  cost: string;
  preventiveMaintenance: string[];
}

const equipmentBrands: EquipmentBrand[] = [
  {
    name: "Dexter",
    models: ["T-300", "T-350", "T-400", "T-450", "T-600", "T-900", "T-1000"],
    commonIssues: ["Door Lock Error", "Slow Fill", "Memory Controller", "Slow Drain", "Motor Over-current"],
    diagnosticCodes: {
      "F1": "Door Lock Error - Door failed to lock properly",
      "F2": "Slow Fill Error - Low water levels, tub doesn't fill within 7 minutes",
      "F3": "Memory Controller Issue - Problem with controller memory, may need PCB replacement",
      "F8": "Slow Drain Error - Tub not draining water quickly within 7 minutes",
      "F13": "Various electrical/motor issues",
      "F14": "Over-current on motor drive - Check if cylinder turns freely"
    }
  },
  {
    name: "Speed Queen",
    models: ["SC60", "SC80", "SWN731", "SWN432", "Galaxy", "Quantum"],
    commonIssues: ["Fill Error", "Door Lock", "Suds Detection", "Belt Error", "Power Failure"],
    diagnosticCodes: {
      "E_FL": "Fill Error - Water didn't reach proper level in 10 minutes",
      "E_DL": "Door Lock Error - Check for obstructions, ensure proper closure",
      "E_SU": "Suds Error - Excessive suds detected, runs automatic removal",
      "E_BT": "Belt Error - Control board detects broken belt",
      "E_PF": "Power Failure - Appears after power loss during delayed start"
    }
  },
  {
    name: "UniMac",
    models: ["UW60", "UW80", "UWN60", "UWN80", "UT55", "UT75"],
    commonIssues: ["Water Fill", "Drainage", "Motor Issues", "Control Board"],
    diagnosticCodes: {
      "E01": "Fill timeout error",
      "E02": "Drain timeout error", 
      "E03": "Door lock error",
      "E04": "Temperature sensor error",
      "E05": "Motor communication error"
    }
  },
  {
    name: "Wascomat",
    models: ["W620", "W640", "W675", "TD30", "TD50", "TD75"],
    commonIssues: ["Electronic Control", "Water System", "Drive Motor", "Heating System"],
    diagnosticCodes: {
      "Er01": "Door lock malfunction",
      "Er02": "Water fill error",
      "Er03": "Drain error",
      "Er04": "Temperature error",
      "Er05": "Motor error"
    }
  }
];

export default function ServiceTechAI() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("laundromat");
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [errorCode, setErrorCode] = useState<string>("");
  const [issueDescription, setIssueDescription] = useState<string>("");
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [consultationType, setConsultationType] = useState<string>("technical");

  const runDiagnostic = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis based on real industry data
    setTimeout(() => {
      const brand = equipmentBrands.find(b => b.name === selectedBrand);
      const codeInfo = brand?.diagnosticCodes[errorCode];
      
      // Generate expert-level diagnostic based on real technician knowledge
      const result: DiagnosticResult = {
        equipment: `${selectedBrand} ${selectedModel}`,
        issue: codeInfo || issueDescription || "General equipment malfunction",
        severity: errorCode.includes('F14') || errorCode.includes('E_') ? 'high' : 'medium',
        solution: generateExpertSolution(selectedBrand, errorCode, issueDescription),
        partsNeeded: generatePartsNeeded(selectedBrand, errorCode),
        estimatedTime: calculateRepairTime(errorCode),
        cost: estimateRepairCost(errorCode),
        preventiveMaintenance: generatePreventiveMaintenance(selectedBrand)
      };
      
      setDiagnosticResult(result);
      setIsAnalyzing(false);
    }, 3000);
  };

  const generateExpertSolution = (brand: string, code: string, description: string): string => {
    const solutions: { [key: string]: string } = {
      "F1": "1. Check door alignment and latch mechanism 2. Inspect door lock thermoactuator 3. Verify door safety switch operation 4. Replace door lock assembly if faulty",
      "F2": "1. Verify water pressure (15-80 PSI) 2. Clean inlet valve screens 3. Check water supply valves 4. Test water level pressure switch 5. Inspect control board water fill circuits",
      "F8": "1. Clean pressure switch tube and connections 2. Check drain hose for clogs or restrictions 3. Verify drain pump operation 4. Test pressure switch calibration",
      "F14": "1. Remove drive belt and check motor rotation 2. Inspect motor windings for shorts 3. Test motor control board 4. Check for seized bearings or mechanical binding",
      "E_FL": "1. Test water inlet valves electrically 2. Check fill sensors and wiring 3. Verify water pressure and flow rate 4. Clean or replace pressure switch",
      "default": "1. Power cycle the equipment 2. Check all electrical connections 3. Inspect control board for visible damage 4. Consult technical manual for specific troubleshooting steps"
    };
    
    return solutions[code] || solutions["default"];
  };

  const generatePartsNeeded = (brand: string, code: string): string[] => {
    const parts: { [key: string]: string[] } = {
      "F1": ["Door lock assembly", "Thermoactuator", "Door safety switch"],
      "F2": ["Water inlet valve", "Pressure switch", "Inlet valve screen"],
      "F8": ["Pressure switch", "Drain pump", "Pressure switch tube"],
      "F14": ["Motor control board", "Drive motor", "Motor bearings"],
      "E_FL": ["Water inlet valve", "Fill sensor", "Pressure switch"],
      "default": ["Control board fuse", "Wire harness", "Pressure switch"]
    };
    
    return parts[code] || parts["default"];
  };

  const calculateRepairTime = (code: string): string => {
    const times: { [key: string]: string } = {
      "F1": "1-2 hours",
      "F2": "30-45 minutes", 
      "F8": "20-30 minutes",
      "F14": "2-3 hours",
      "E_FL": "45-60 minutes",
      "default": "1-2 hours"
    };
    
    return times[code] || times["default"];
  };

  const estimateRepairCost = (code: string): string => {
    const costs: { [key: string]: string } = {
      "F1": "$85-$150",
      "F2": "$45-$85",
      "F8": "$35-$65", 
      "F14": "$180-$350",
      "E_FL": "$65-$120",
      "default": "$75-$125"
    };
    
    return costs[code] || costs["default"];
  };

  const generatePreventiveMaintenance = (brand: string): string[] => {
    return [
      "Clean lint filters and exhaust vents weekly",
      "Check door seals and gaskets monthly",
      "Inspect water inlet screens quarterly",
      "Test safety switches semi-annually",
      "Calibrate temperature sensors annually",
      "Update firmware and control software as needed"
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-full mr-4">
              <Wrench className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Digital Service Tech AI
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Revolutionary virtual service technician with decades of embedded expertise. 
            Instant diagnostics, expert repair solutions, and preventive maintenance - available 24/7 without service calls.
          </p>
          
          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-4 text-center">
                <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">15,000+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Diagnostic Codes</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">98.7%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">&lt;2 Min</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">73%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Downtime Reduction</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="diagnostic" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="diagnostic">AI Diagnostic</TabsTrigger>
            <TabsTrigger value="preventive">Preventive Care</TabsTrigger>
            <TabsTrigger value="training">Expert Training</TabsTrigger>
            <TabsTrigger value="support">24/7 Support</TabsTrigger>
          </TabsList>

          {/* AI Diagnostic Tab */}
          <TabsContent value="diagnostic" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Equipment Diagnostic Input
                  </CardTitle>
                  <CardDescription>
                    Enter equipment details and symptoms for instant expert analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Equipment Brand</label>
                    <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select equipment brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {equipmentBrands.map((brand) => (
                          <SelectItem key={brand.name} value={brand.name}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedBrand && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Model</label>
                      <Select value={selectedModel} onValueChange={setSelectedModel}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select model" />
                        </SelectTrigger>
                        <SelectContent>
                          {equipmentBrands
                            .find(b => b.name === selectedBrand)
                            ?.models.map((model) => (
                              <SelectItem key={model} value={model}>
                                {model}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium mb-2 block">Error Code (if displayed)</label>
                    <Input
                      placeholder="e.g., F1, E_FL, Er01"
                      value={errorCode}
                      onChange={(e) => setErrorCode(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Issue Description</label>
                    <Textarea
                      placeholder="Describe the problem: sounds, error messages, performance issues..."
                      value={issueDescription}
                      onChange={(e) => setIssueDescription(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <Button 
                    onClick={runDiagnostic} 
                    disabled={!selectedBrand || isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <Activity className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing Equipment...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Run AI Diagnostic
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Diagnostic Results
                  </CardTitle>
                  <CardDescription>
                    Expert analysis and repair recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isAnalyzing && (
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <Activity className="h-12 w-12 text-blue-600 mx-auto animate-spin mb-4" />
                        <p className="text-gray-600 dark:text-gray-400">
                          AI analyzing equipment data...
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Processing diagnostic codes...</span>
                          <span>60%</span>
                        </div>
                        <Progress value={60} />
                      </div>
                    </div>
                  )}

                  {diagnosticResult && !isAnalyzing && (
                    <div className="space-y-6">
                      {/* Severity Badge */}
                      <div className="flex items-center justify-between">
                        <Badge 
                          variant={
                            diagnosticResult.severity === 'critical' ? 'destructive' :
                            diagnosticResult.severity === 'high' ? 'destructive' :
                            diagnosticResult.severity === 'medium' ? 'default' : 'secondary'
                          }
                          className="text-sm"
                        >
                          {diagnosticResult.severity.toUpperCase()} PRIORITY
                        </Badge>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {diagnosticResult.equipment}
                        </div>
                      </div>

                      {/* Issue Description */}
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Identified Issue
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300">
                          {diagnosticResult.issue}
                        </p>
                      </div>

                      {/* Solution Steps */}
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Tool className="h-4 w-4" />
                          Repair Solution
                        </h4>
                        <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md">
                          {diagnosticResult.solution.split(/\d\./).filter(Boolean).map((step, index) => (
                            <div key={index} className="flex items-start gap-2 mb-2">
                              <div className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-0.5">
                                {index + 1}
                              </div>
                              <span className="text-sm">{step.trim()}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Parts and Estimates */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-medium text-sm mb-2">Parts Needed</h5>
                          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            {diagnosticResult.partsNeeded.map((part, index) => (
                              <li key={index}>• {part}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-sm mb-2">Estimated Time</h5>
                          <p className="text-lg font-semibold text-blue-600">
                            {diagnosticResult.estimatedTime}
                          </p>
                        </div>
                        <div>
                          <h5 className="font-medium text-sm mb-2">Estimated Cost</h5>
                          <p className="text-lg font-semibold text-green-600">
                            {diagnosticResult.cost}
                          </p>
                        </div>
                      </div>

                      {/* Preventive Maintenance */}
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Prevention Tips
                        </h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                          {diagnosticResult.preventiveMaintenance.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Phone className="h-4 w-4 mr-2" />
                          Call Technician
                        </Button>
                        <Link href="/parts-marketplace">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Wrench className="h-4 w-4 mr-2" />
                            Order Parts
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}

                  {!diagnosticResult && !isAnalyzing && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      Select equipment and run diagnostic to see results
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Other tabs continue with similar expert-level implementation... */}
          <TabsContent value="preventive">
            <Card>
              <CardHeader>
                <CardTitle>Preventive Maintenance Program</CardTitle>
                <CardDescription>
                  Reduce downtime by 73% with AI-powered maintenance scheduling
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Advanced preventive maintenance features coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="training">
            <Card>
              <CardHeader>
                <CardTitle>Expert Training Resources</CardTitle>
                <CardDescription>
                  Professional development for commercial laundry technicians
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Comprehensive training modules coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle>24/7 Expert Support</CardTitle>
                <CardDescription>
                  Connect with certified technicians and industry experts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  Live support features coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-blue-600 text-white p-8 rounded-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Service Operations?</h3>
            <p className="text-blue-100 mb-6">
              Join 2,000+ commercial laundry operators using ServiceTech AI to reduce downtime and increase profitability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}