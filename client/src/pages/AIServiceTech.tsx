import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wrench, 
  Brain, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Phone, 
  Video,
  FileText,
  ShoppingCart,
  MapPin,
  Calendar,
  Star,
  Settings,
  Zap,
  Camera,
  PlayCircle,
  Download,
  Share2
} from "lucide-react";

export default function AIServiceTech() {
  const [equipmentType, setEquipmentType] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisComplete, setDiagnosisComplete] = useState(false);

  const diagnosisData = {
    equipment: "Speed Queen SC60 Commercial Washer",
    model: "SC60MD2OU60001",
    issue: "Not filling with water",
    diagnosis: {
      primaryCause: "Water inlet valve failure",
      confidence: 92,
      severity: "Medium",
      urgency: "High",
      estimatedRepairTime: "45-60 minutes",
      skillLevel: "Intermediate"
    },
    symptoms: [
      "No water entering drum during fill cycle",
      "Fill cycle timer continues but no water flow",
      "Possible clicking sound from inlet valve",
      "Previous drainage appears normal"
    ],
    solutions: [
      {
        step: 1,
        title: "Safety First",
        description: "Disconnect power and water supply",
        time: "5 minutes",
        tools: ["None required"],
        safety: "Critical - Always disconnect utilities first"
      },
      {
        step: 2,
        title: "Access Inlet Valve",
        description: "Remove rear panel to access water inlet valve assembly",
        time: "10 minutes",
        tools: ["Phillips screwdriver", "Flashlight"],
        safety: "Check for sharp edges on panel"
      },
      {
        step: 3,
        title: "Test Inlet Valve",
        description: "Use multimeter to test valve coil resistance (should be 1000-3000 ohms)",
        time: "10 minutes",
        tools: ["Digital multimeter"],
        safety: "Ensure power is disconnected before testing"
      },
      {
        step: 4,
        title: "Replace Inlet Valve",
        description: "Remove old valve and install new water inlet valve assembly",
        time: "20 minutes",
        tools: ["Adjustable wrench", "Needle-nose pliers"],
        safety: "Hand-tighten connections first, then wrench turn"
      },
      {
        step: 5,
        title: "Test Operation",
        description: "Reconnect utilities and run test cycle to verify repair",
        time: "10 minutes",
        tools: ["None required"],
        safety: "Monitor first few cycles for leaks"
      }
    ],
    parts: [
      {
        name: "Water Inlet Valve Assembly",
        partNumber: "431240",
        price: "$47.95",
        vendor: "Speed Queen Parts Direct",
        inStock: true,
        warranty: "1 year",
        compatibility: "Compatible with SC60 series 2018-2024"
      },
      {
        name: "Water Inlet Valve Solenoid",
        partNumber: "431241",
        price: "$23.50",
        vendor: "Commercial Laundry Parts",
        inStock: true,
        warranty: "90 days",
        compatibility: "Alternative if only solenoid failed"
      }
    ],
    technicians: [
      {
        name: "Mike's Appliance Repair",
        rating: 4.8,
        distance: "2.3 miles",
        availability: "Available today",
        hourlyRate: "$85",
        specialties: ["Commercial Washers", "Speed Queen Certified"],
        phone: "(501) 555-0123"
      },
      {
        name: "Arkansas Commercial Service",
        rating: 4.9,
        distance: "4.1 miles", 
        availability: "Next day",
        hourlyRate: "$95",
        specialties: ["All Commercial Brands", "Emergency Service"],
        phone: "(501) 555-0456"
      }
    ]
  };

  const handleDiagnosis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setDiagnosisComplete(true);
    }, 2000);
  };

  const equipmentTypes = [
    "Commercial Washer",
    "Commercial Dryer", 
    "Stack Unit",
    "Card Reader",
    "Change Machine",
    "Soap Dispenser",
    "Security Camera",
    "HVAC System",
    "Other Equipment"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-amber-500/10 text-amber-400 border-amber-500/20">
              AI-Powered Diagnostics
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-4">LaundryTech AI</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Instant equipment diagnostics, step-by-step repairs, and parts ordering for laundromats and hotels
            </p>
          </div>

          {/* Diagnostic Form */}
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Equipment Type</label>
                <Select value={equipmentType} onValueChange={setEquipmentType}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue placeholder="Select equipment type" />
                  </SelectTrigger>
                  <SelectContent>
                    {equipmentTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Model Number (Optional)</label>
                <Input
                  placeholder="e.g., SC60MD2OU60001"
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Describe the Problem</label>
              <Textarea
                placeholder="Describe what's happening... Be as specific as possible about sounds, error codes, or behaviors you've noticed."
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                className="bg-slate-800 border-slate-600 text-white min-h-[100px]"
              />
            </div>

            <div className="flex space-x-4">
              <Button 
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
                onClick={handleDiagnosis}
                disabled={isAnalyzing || !equipmentType || !issueDescription}
              >
                {isAnalyzing ? (
                  <>
                    <Brain className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-5 w-5" />
                    Diagnose Problem
                  </>
                )}
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <Camera className="mr-2 h-4 w-4" />
                Upload Photo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnosis Results */}
      {diagnosisComplete && (
        <div className="container mx-auto px-4 py-8">
          {/* Diagnosis Summary */}
          <Card className="bg-slate-800/50 border-slate-700/50 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white text-xl">{diagnosisData.equipment}</CardTitle>
                  <CardDescription className="text-slate-300">Model: {diagnosisData.model}</CardDescription>
                </div>
                <Badge 
                  className={`${
                    diagnosisData.diagnosis.confidence > 90 ? "bg-green-500" :
                    diagnosisData.diagnosis.confidence > 75 ? "bg-amber-500" : "bg-red-500"
                  } text-white`}
                >
                  {diagnosisData.diagnosis.confidence}% Confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <div className="text-lg font-semibold text-amber-400">{diagnosisData.diagnosis.primaryCause}</div>
                  <div className="text-sm text-slate-400">Primary Cause</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">{diagnosisData.diagnosis.estimatedRepairTime}</div>
                  <div className="text-sm text-slate-400">Estimated Repair Time</div>
                </div>
                <div>
                  <Badge 
                    variant="secondary"
                    className={`${
                      diagnosisData.diagnosis.severity === "Low" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                      diagnosisData.diagnosis.severity === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {diagnosisData.diagnosis.severity} Severity
                  </Badge>
                </div>
                <div>
                  <Badge 
                    variant="secondary"
                    className={`${
                      diagnosisData.diagnosis.urgency === "Low" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                      diagnosisData.diagnosis.urgency === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {diagnosisData.diagnosis.urgency} Urgency
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="repair" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
              <TabsTrigger value="repair">Step-by-Step Repair</TabsTrigger>
              <TabsTrigger value="parts">Parts & Ordering</TabsTrigger>
              <TabsTrigger value="technicians">Find Technicians</TabsTrigger>
              <TabsTrigger value="preventive">Preventive Care</TabsTrigger>
            </TabsList>

            <TabsContent value="repair" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Repair Instructions</h3>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                    <span className="font-semibold text-amber-400">Safety Notice</span>
                  </div>
                  <p className="text-slate-300 text-sm">Always disconnect power and water before beginning any repair. Wear safety glasses and follow all manufacturer guidelines.</p>
                </div>
              </div>

              <div className="space-y-4">
                {diagnosisData.solutions.map((solution, index) => (
                  <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 font-bold">
                          {solution.step}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-white text-lg">{solution.title}</CardTitle>
                          <div className="flex items-center space-x-4 text-sm text-slate-400">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {solution.time}
                            </div>
                            <div className="flex items-center">
                              <Settings className="h-4 w-4 mr-1" />
                              {solution.tools.join(", ")}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300 mb-3">{solution.description}</p>
                      {solution.safety && (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-red-400" />
                            <span className="text-red-400 font-semibold text-sm">Safety: {solution.safety}</span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex space-x-4">
                <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Watch Video Guide
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Download className="mr-2 h-4 w-4" />
                  Download Instructions
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="parts" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Required Parts</h3>
                <p className="text-slate-300">Parts needed for this repair with pricing and availability</p>
              </div>

              <div className="space-y-4">
                {diagnosisData.parts.map((part, index) => (
                  <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white">{part.name}</h4>
                          <p className="text-sm text-slate-400">Part #: {part.partNumber}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-amber-400">{part.price}</div>
                          <Badge 
                            className={part.inStock ? "bg-green-500 text-white" : "bg-red-500 text-white"}
                          >
                            {part.inStock ? "In Stock" : "Out of Stock"}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-slate-400">Vendor</div>
                          <div className="text-white">{part.vendor}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-400">Warranty</div>
                          <div className="text-white">{part.warranty}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-400">Compatibility</div>
                          <div className="text-white text-sm">{part.compatibility}</div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Order Part
                        </Button>
                        <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="technicians" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Local Service Technicians</h3>
                <p className="text-slate-300">Certified technicians in your area for professional repair</p>
              </div>

              <div className="space-y-4">
                {diagnosisData.technicians.map((tech, index) => (
                  <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                    <CardContent className="p-6">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">{tech.name}</h4>
                          <div className="flex items-center space-x-2 mb-2">
                            <Star className="h-4 w-4 text-amber-400 fill-current" />
                            <span className="text-white font-semibold">{tech.rating}</span>
                            <span className="text-slate-400">rating</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-slate-400">
                            <MapPin className="h-4 w-4" />
                            {tech.distance} away
                          </div>
                        </div>
                        
                        <div>
                          <div className="space-y-2">
                            <div>
                              <div className="text-sm text-slate-400">Hourly Rate</div>
                              <div className="text-lg font-semibold text-amber-400">{tech.hourlyRate}</div>
                            </div>
                            <div>
                              <div className="text-sm text-slate-400">Availability</div>
                              <Badge className="bg-green-500 text-white">{tech.availability}</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <div className="text-sm text-slate-400 mb-1">Specialties</div>
                            <div className="flex flex-wrap gap-1">
                              {tech.specialties.map((specialty, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                              <Phone className="mr-1 h-4 w-4" />
                              Call
                            </Button>
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <Calendar className="mr-1 h-4 w-4" />
                              Schedule
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="preventive" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white">Preventive Maintenance Schedule</CardTitle>
                  <CardDescription className="text-slate-300">
                    Recommended maintenance to prevent this issue from recurring
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-white mb-1">Weekly</h4>
                      <p className="text-sm text-slate-300">Clean lint filters and check water pressure</p>
                    </div>
                    <div className="border-l-4 border-amber-500 pl-4">
                      <h4 className="font-semibold text-white mb-1">Monthly</h4>
                      <p className="text-sm text-slate-300">Inspect inlet hoses for wear and test water temperature</p>
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-white mb-1">Quarterly</h4>
                      <p className="text-sm text-slate-300">Professional inspection and cleaning of internal components</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-semibold text-white mb-1">Annually</h4>
                      <p className="text-sm text-slate-300">Complete service including inlet valve testing and replacement if needed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Features Section */}
      {!diagnosisComplete && (
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">AI-Powered Equipment Support</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Comprehensive diagnostics and repair guidance for all commercial laundry equipment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Brain className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Instant Diagnosis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">AI analyzes symptoms and provides accurate diagnosis in seconds</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <FileText className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Step-by-Step Guides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Detailed repair instructions with safety guidelines and tool lists</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <ShoppingCart className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Parts Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Direct ordering of genuine parts with pricing and compatibility</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700/50 text-center">
              <CardHeader>
                <Wrench className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <CardTitle className="text-white">Technician Network</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">Connect with certified local technicians for professional service</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}