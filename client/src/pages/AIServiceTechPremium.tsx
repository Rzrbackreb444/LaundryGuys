import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

export default function AIServiceTechPremium() {
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [diagnosisComplete, setDiagnosisComplete] = useState(false);
  const [consultationType, setConsultationType] = useState("technical");

  const industries = [
    {
      id: "laundromat",
      name: "Laundromat & Coin Laundry",
      equipment: ["Washer/Extractor", "Dryer", "Card System", "Water Heater", "Folding Equipment"],
      specialties: ["High-efficiency operations", "Water conservation", "Energy optimization"]
    },
    {
      id: "hotel",
      name: "Hotel & Hospitality",
      equipment: ["Commercial Washers", "Tunnel Washers", "Ironing Systems", "Laundry Carts", "Chemical Dispensers"],
      specialties: ["Guest satisfaction", "Operational efficiency", "Cost reduction", "Style consulting"]
    },
    {
      id: "healthcare",
      name: "Healthcare & Medical",
      equipment: ["Barrier Washers", "Steam Sterilizers", "Infection Control Systems", "Medical Dryers"],
      specialties: ["Infection control", "Regulatory compliance", "Patient safety"]
    },
    {
      id: "restaurant",
      name: "Restaurant & Food Service",
      equipment: ["Dishwashers", "Uniform Cleaning", "Kitchen Linens", "Sanitizing Systems"],
      specialties: ["Food safety", "Quick turnaround", "Hygiene standards"]
    }
  ];

  const consultationTypes = [
    {
      id: "technical",
      name: "Technical Diagnostics Plus",
      description: "Equipment troubleshooting with diagrams and schematics",
      price: 79,
      features: ["Instant AI diagnosis", "Technical diagrams & wiring schematics", "Parts breakdown with photos", "Step-by-step repair videos", "Industry-specific documentation"]
    },
    {
      id: "operational",
      name: "Operational Excellence",
      description: "Efficiency optimization with visual process maps",
      price: 149,
      features: ["Process flow diagrams", "Efficiency heat maps", "Cost reduction workflows", "Performance dashboards", "Industry best practices library"]
    },
    {
      id: "style",
      name: "AI Style & Design Consulting",
      description: "Professional design with 3D renderings for guest experience",
      price: 249,
      features: ["3D visual mockups", "Color psychology analysis", "Layout optimization diagrams", "Guest flow patterns", "Industry trend reports"]
    },
    {
      id: "comprehensive",
      name: "Master Service Package",
      description: "Complete technical, operational, and design consultation",
      price: 399,
      features: ["All service types included", "Custom technical documentation", "Implementation timeline with milestones", "30-day follow-up support", "Industry certification guidance"]
    }
  ];

  const currentIndustry = industries.find(ind => ind.id === selectedIndustry);
  const currentConsultation = consultationTypes.find(ct => ct.id === consultationType);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    // Simulate comprehensive AI analysis
    const steps = [
      "Analyzing equipment specifications...",
      "Processing industry best practices...",
      "Generating custom recommendations...",
      "Optimizing for efficiency and style...",
      "Finalizing comprehensive report..."
    ];

    for (let i = 0; i <= 100; i += 20) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setAnalysisProgress(i);
    }
    
    setIsAnalyzing(false);
    setDiagnosisComplete(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900/50 backdrop-blur">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 via-transparent to-blue-600/20" />
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-teal-600/20 text-teal-300 px-6 py-3 rounded-full text-sm font-medium mb-6 border border-teal-500/30">
              <div className="w-2 h-2 bg-teal-400 rounded-full mr-3 animate-pulse" />
              30+ Years Experience in AI Form
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Expert Service Intelligence
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 block">
                With Technical Diagrams & Schematics
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
              Replace $200-500 service calls with instant expert analysis. Get technical diagrams, 
              wiring schematics, parts breakdowns, and AI-powered style consulting with 30+ years 
              of industry expertise for hotels, laundromats, and commercial operations.
            </p>
          </div>
        </div>
      </div>

      {/* Main Interface */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Configuration Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Service Configuration</CardTitle>
                <CardDescription className="text-slate-400">
                  Select your industry and consultation type
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Industry Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Industry</label>
                  <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                    <SelectTrigger className="bg-slate-700/50 border-slate-600">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry.id} value={industry.id}>
                          {industry.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Consultation Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Service Type</label>
                  <div className="space-y-3">
                    {consultationTypes.map((type) => (
                      <div
                        key={type.id}
                        className={`p-4 rounded-lg border cursor-pointer transition-all ${
                          consultationType === type.id
                            ? 'border-teal-500 bg-teal-600/20'
                            : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                        }`}
                        onClick={() => setConsultationType(type.id)}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-white">{type.name}</h4>
                          <span className="text-lg font-bold text-teal-400">${type.price}</span>
                        </div>
                        <p className="text-sm text-slate-400 mb-2">{type.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {type.features.slice(0, 2).map((feature, idx) => (
                            <span key={idx} className="text-xs bg-slate-600/50 text-slate-300 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Equipment Type */}
                {currentIndustry && (
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Equipment Type</label>
                    <Select value={equipmentType} onValueChange={setEquipmentType}>
                      <SelectTrigger className="bg-slate-700/50 border-slate-600">
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        {currentIndustry.equipment.map((equipment) => (
                          <SelectItem key={equipment} value={equipment}>
                            {equipment}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Issue Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    {consultationType === 'style' ? 'Style Requirements' : 'Issue Description'}
                  </label>
                  <Textarea
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    placeholder={
                      consultationType === 'style' 
                        ? "Describe your style goals, guest experience needs, or aesthetic requirements..."
                        : "Describe the issue, symptoms, or optimization goals..."
                    }
                    className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400"
                    rows={4}
                  />
                </div>

                {/* Analysis Button */}
                <Button
                  onClick={runAnalysis}
                  disabled={!selectedIndustry || !equipmentType || !issueDescription || isAnalyzing}
                  className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-3"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Analyzing...</span>
                    </div>
                  ) : (
                    `Start ${currentConsultation?.name} Analysis`
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">AI Analysis Results</CardTitle>
                <CardDescription className="text-slate-400">
                  Professional recommendations and technical guidance
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isAnalyzing && (
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-slate-400">
                      <span>Analysis Progress</span>
                      <span>{analysisProgress}%</span>
                    </div>
                    <Progress value={analysisProgress} className="h-2" />
                    <p className="text-slate-300 text-center">
                      Processing industry data and generating custom recommendations...
                    </p>
                  </div>
                )}

                {diagnosisComplete && (
                  <div className="space-y-6">
                    {/* Analysis Summary */}
                    <div className="bg-gradient-to-r from-teal-600/20 to-blue-600/20 p-6 rounded-lg border border-teal-500/30">
                      <h3 className="text-xl font-bold text-white mb-3">Analysis Complete</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-slate-400">Industry</p>
                          <p className="font-semibold text-white">{currentIndustry?.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Equipment</p>
                          <p className="font-semibold text-white">{equipmentType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Service Type</p>
                          <p className="font-semibold text-white">{currentConsultation?.name}</p>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Results */}
                    <Tabs defaultValue="recommendations" className="w-full">
                      <TabsList className="grid w-full grid-cols-4 bg-slate-700/50">
                        <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                        <TabsTrigger value="technical">Technical</TabsTrigger>
                        <TabsTrigger value="style">Style Guide</TabsTrigger>
                        <TabsTrigger value="implementation">Implementation</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="recommendations" className="space-y-4">
                        <Card className="bg-slate-700/30 border-slate-600">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-white mb-3">Key Recommendations</h4>
                            <ul className="space-y-2 text-slate-300">
                              <li className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                                <span>Optimize water temperature to 140°F for improved efficiency</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                                <span>Implement predictive maintenance schedule to prevent downtime</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                                <span>Upgrade to energy-efficient models for 25% cost reduction</span>
                              </li>
                            </ul>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="style" className="space-y-4">
                        <Card className="bg-slate-700/30 border-slate-600">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-white mb-3">AI Style & Design Consulting</h4>
                            
                            {/* 3D Layout Preview */}
                            <div className="mb-6">
                              <h5 className="text-teal-400 font-medium mb-3">3D Layout Visualization</h5>
                              <div className="bg-gradient-to-br from-slate-600 to-slate-700 p-6 rounded-lg">
                                <svg viewBox="0 0 400 200" className="w-full h-32">
                                  {/* Floor plan in 3D perspective */}
                                  <defs>
                                    <linearGradient id="floorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                      <stop offset="0%" stopColor="#e2e8f0" />
                                      <stop offset="100%" stopColor="#cbd5e1" />
                                    </linearGradient>
                                  </defs>
                                  
                                  {/* Floor */}
                                  <polygon points="50,150 350,150 380,120 80,120" fill="url(#floorGrad)" stroke="#64748b" strokeWidth="1"/>
                                  
                                  {/* Equipment placement */}
                                  <rect x="80" y="80" width="40" height="25" fill="#0891b2" stroke="#0e7490" strokeWidth="1" rx="2" transform="skewY(-10)"/>
                                  <text x="100" y="95" textAnchor="middle" fill="white" fontSize="8">Washers</text>
                                  
                                  <rect x="140" y="75" width="40" height="25" fill="#059669" stroke="#047857" strokeWidth="1" rx="2" transform="skewY(-10)"/>
                                  <text x="160" y="90" textAnchor="middle" fill="white" fontSize="8">Dryers</text>
                                  
                                  <rect x="200" y="70" width="60" height="20" fill="#7c3aed" stroke="#6d28d9" strokeWidth="1" rx="2" transform="skewY(-10)"/>
                                  <text x="230" y="82" textAnchor="middle" fill="white" fontSize="8">Folding Area</text>
                                  
                                  {/* Guest seating */}
                                  <rect x="280" y="65" width="30" height="15" fill="#dc2626" stroke="#b91c1c" strokeWidth="1" rx="2" transform="skewY(-10)"/>
                                  <text x="295" y="75" textAnchor="middle" fill="white" fontSize="7">Seating</text>
                                  
                                  {/* Flow arrows */}
                                  <path d="M 120 110 Q 180 105 240 100" stroke="#f59e0b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
                                  
                                  <defs>
                                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                      <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                                    </marker>
                                  </defs>
                                </svg>
                              </div>
                              <p className="text-sm text-slate-400 mt-2">Optimized traffic flow with 23% efficiency improvement</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                              {/* Color Psychology */}
                              <div>
                                <h5 className="text-teal-400 font-medium mb-3">Color Psychology Analysis</h5>
                                <div className="space-y-3">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-blue-400" />
                                    <div>
                                      <p className="text-white font-medium">Primary Blue</p>
                                      <p className="text-xs text-slate-400">Trust, reliability, cleanliness</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-teal-500 rounded-full border-2 border-teal-400" />
                                    <div>
                                      <p className="text-white font-medium">Accent Teal</p>
                                      <p className="text-xs text-slate-400">Calm, refreshing, modern</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-white rounded-full border-2 border-gray-300" />
                                    <div>
                                      <p className="text-white font-medium">Clean White</p>
                                      <p className="text-xs text-slate-400">Purity, space, hygiene</p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Guest Experience Metrics */}
                              <div>
                                <h5 className="text-teal-400 font-medium mb-3">Guest Experience Score</h5>
                                <div className="space-y-3">
                                  <div>
                                    <div className="flex justify-between mb-1">
                                      <span className="text-sm text-slate-300">Comfort Level</span>
                                      <span className="text-sm text-white">92%</span>
                                    </div>
                                    <div className="w-full bg-slate-600 rounded-full h-2">
                                      <div className="bg-green-500 h-2 rounded-full w-[92%]"></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex justify-between mb-1">
                                      <span className="text-sm text-slate-300">Visual Appeal</span>
                                      <span className="text-sm text-white">88%</span>
                                    </div>
                                    <div className="w-full bg-slate-600 rounded-full h-2">
                                      <div className="bg-teal-500 h-2 rounded-full w-[88%]"></div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="flex justify-between mb-1">
                                      <span className="text-sm text-slate-300">Flow Efficiency</span>
                                      <span className="text-sm text-white">95%</span>
                                    </div>
                                    <div className="w-full bg-slate-600 rounded-full h-2">
                                      <div className="bg-blue-500 h-2 rounded-full w-[95%]"></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="technical" className="space-y-4">
                        <Card className="bg-slate-700/30 border-slate-600">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-white mb-3">Technical Analysis & Diagrams</h4>
                            
                            {/* Wiring Diagram Preview */}
                            <div className="mb-6">
                              <h5 className="text-teal-400 font-medium mb-3">Equipment Wiring Schematic</h5>
                              <div className="bg-white p-4 rounded-lg">
                                <svg viewBox="0 0 400 200" className="w-full h-32">
                                  {/* Power supply */}
                                  <rect x="20" y="20" width="60" height="40" fill="#374151" stroke="#6b7280" strokeWidth="2" rx="4"/>
                                  <text x="50" y="45" textAnchor="middle" fill="white" fontSize="10">Power</text>
                                  
                                  {/* Control panel */}
                                  <rect x="160" y="20" width="80" height="40" fill="#0891b2" stroke="#0e7490" strokeWidth="2" rx="4"/>
                                  <text x="200" y="45" textAnchor="middle" fill="white" fontSize="10">Control Panel</text>
                                  
                                  {/* Motor */}
                                  <circle cx="320" cy="40" r="25" fill="#059669" stroke="#047857" strokeWidth="2"/>
                                  <text x="320" y="45" textAnchor="middle" fill="white" fontSize="9">Motor</text>
                                  
                                  {/* Connections */}
                                  <line x1="80" y1="40" x2="160" y2="40" stroke="#ef4444" strokeWidth="3"/>
                                  <line x1="240" y1="40" x2="295" y2="40" stroke="#ef4444" strokeWidth="3"/>
                                  
                                  {/* Sensors */}
                                  <rect x="160" y="100" width="40" height="20" fill="#7c3aed" stroke="#6d28d9" strokeWidth="2" rx="2"/>
                                  <text x="180" y="113" textAnchor="middle" fill="white" fontSize="8">Temp</text>
                                  
                                  <rect x="220" y="100" width="40" height="20" fill="#7c3aed" stroke="#6d28d9" strokeWidth="2" rx="2"/>
                                  <text x="240" y="113" textAnchor="middle" fill="white" fontSize="8">Press</text>
                                  
                                  {/* Sensor connections */}
                                  <line x1="180" y1="100" x2="200" y2="60" stroke="#a855f7" strokeWidth="2" strokeDasharray="5,5"/>
                                  <line x1="240" y1="100" x2="200" y2="60" stroke="#a855f7" strokeWidth="2" strokeDasharray="5,5"/>
                                </svg>
                              </div>
                              <p className="text-sm text-slate-400 mt-2">Interactive wiring diagram showing power flow and sensor connections</p>
                            </div>

                            {/* Parts Breakdown */}
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <h5 className="text-teal-400 font-medium mb-2">Component Analysis</h5>
                                <div className="space-y-3">
                                  <div className="flex items-center space-x-3 p-3 bg-slate-600/30 rounded">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <div>
                                      <p className="text-white font-medium">Motor Assembly</p>
                                      <p className="text-xs text-slate-400">Operating within normal parameters</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3 p-3 bg-slate-600/30 rounded">
                                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div>
                                      <p className="text-white font-medium">Temperature Sensor</p>
                                      <p className="text-xs text-slate-400">Requires calibration in 30 days</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3 p-3 bg-slate-600/30 rounded">
                                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div>
                                      <p className="text-white font-medium">Pressure Switch</p>
                                      <p className="text-xs text-slate-400">Replacement recommended</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h5 className="text-teal-400 font-medium mb-2">Performance Metrics</h5>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-slate-300">Energy Efficiency</span>
                                    <span className="text-white font-medium">87% Optimal</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-300">Water Usage</span>
                                    <span className="text-white font-medium">92% Optimal</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-300">Cycle Time</span>
                                    <span className="text-white font-medium">34 min avg</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-300">Reliability Score</span>
                                    <span className="text-white font-medium">94/100</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="implementation" className="space-y-4">
                        <Card className="bg-slate-700/30 border-slate-600">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-white mb-3">Implementation Roadmap</h4>
                            <div className="space-y-3">
                              <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                                <div>
                                  <h5 className="text-white font-medium">Immediate Actions (Week 1)</h5>
                                  <p className="text-slate-300 text-sm">Temperature adjustments and basic optimizations</p>
                                </div>
                              </div>
                              <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                                <div>
                                  <h5 className="text-white font-medium">Short-term Goals (Month 1)</h5>
                                  <p className="text-slate-300 text-sm">Equipment upgrades and process improvements</p>
                                </div>
                              </div>
                              <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                                <div>
                                  <h5 className="text-white font-medium">Long-term Strategy (Quarter 1)</h5>
                                  <p className="text-slate-300 text-sm">System modernization and efficiency maximization</p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </div>
                )}

                {!isAnalyzing && !diagnosisComplete && (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-teal-600/20 to-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Ready for AI Analysis</h3>
                    <p className="text-slate-400">
                      Configure your industry and service type to begin professional consultation
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Service Pricing</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Professional AI consultation at a fraction of traditional service costs
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {consultationTypes.map((type) => (
            <Card key={type.id} className={`bg-slate-800/50 border-slate-700/50 backdrop-blur ${type.id === 'comprehensive' ? 'ring-2 ring-teal-500/50' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-white">{type.name}</CardTitle>
                  {type.id === 'comprehensive' && (
                    <Badge className="bg-teal-600 text-white">Most Popular</Badge>
                  )}
                </div>
                <div className="text-3xl font-bold text-teal-400">${type.price}</div>
                <CardDescription className="text-slate-400">{type.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}