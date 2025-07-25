import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  DollarSign, 
  Building2, 
  Users, 
  CheckCircle,
  ArrowRight,
  FileText,
  Calculator,
  Target,
  Clock,
  Star
} from "lucide-react";
import { Link } from "wouter";

export default function LaundryGuysOnboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Profile
    name: "",
    email: "",
    phone: "",
    experience: "",
    timeline: "",
    
    // Step 2: Goals
    businessType: "",
    investment: "",
    locations: "",
    services: [] as string[],
    
    // Step 3: Location
    preferredStates: [] as string[],
    populationSize: "",
    demographics: "",
    
    // Step 4: Resources
    needsFinancing: false,
    needsLocation: false,
    needsEquipment: false,
    needsConsulting: false
  });

  const totalSteps = 4;
  const progressPercent = (currentStep / totalSteps) * 100;

  const experienceOptions = [
    { value: "first-time", label: "First-time entrepreneur" },
    { value: "business-owner", label: "Existing business owner" },
    { value: "real-estate", label: "Real estate investor" },
    { value: "franchise", label: "Franchise experience" },
    { value: "laundromat", label: "Laundromat experience" }
  ];

  const timelineOptions = [
    { value: "3-months", label: "Within 3 months" },
    { value: "6-months", label: "3-6 months" },
    { value: "12-months", label: "6-12 months" },
    { value: "exploring", label: "Just exploring" }
  ];

  const businessTypes = [
    { value: "self-service", label: "Self-Service Laundromat", desc: "Traditional coin-operated facility" },
    { value: "full-service", label: "Full-Service Laundromat", desc: "Wash, dry, fold services included" },
    { value: "hybrid", label: "Hybrid Model", desc: "Self-service + pickup/delivery" },
    { value: "mobile", label: "Mobile Laundry", desc: "Van-based pickup/delivery service" }
  ];

  const investmentRanges = [
    { value: "under-200k", label: "Under $200K" },
    { value: "200k-400k", label: "$200K - $400K" },
    { value: "400k-600k", label: "$400K - $600K" },
    { value: "600k-1m", label: "$600K - $1M" },
    { value: "over-1m", label: "Over $1M" }
  ];

  const usStates = [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
    "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
    "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
    "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
    "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
    "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
    "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Process the form data and redirect to personalized dashboard
    console.log("Onboarding complete:", formData);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Tell Us About Yourself</h2>
              <p className="text-slate-300">Help us personalize your experience</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Name *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Smith"
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email Address *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Phone Number</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="(555) 123-4567"
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Business Experience *</label>
                <Select value={formData.experience} onValueChange={(value) => setFormData({...formData, experience: value})}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-300">Timeline *</label>
                <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue placeholder="When do you want to start?" />
                  </SelectTrigger>
                  <SelectContent>
                    {timelineOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Your Business Goals</h2>
              <p className="text-slate-300">What type of laundromat business interests you?</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-medium text-slate-300">Business Type</label>
                <div className="grid md:grid-cols-2 gap-4">
                  {businessTypes.map((type) => (
                    <Card 
                      key={type.value}
                      className={`cursor-pointer border-2 transition-all ${
                        formData.businessType === type.value 
                          ? 'border-blue-500 bg-blue-500/10' 
                          : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                      }`}
                      onClick={() => setFormData({...formData, businessType: type.value})}
                    >
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-white mb-2">{type.label}</h3>
                        <p className="text-sm text-slate-300">{type.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Investment Range</label>
                  <Select value={formData.investment} onValueChange={(value) => setFormData({...formData, investment: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                      <SelectValue placeholder="Select investment range" />
                    </SelectTrigger>
                    <SelectContent>
                      {investmentRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Number of Locations</label>
                  <Select value={formData.locations} onValueChange={(value) => setFormData({...formData, locations: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                      <SelectValue placeholder="How many locations?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single location</SelectItem>
                      <SelectItem value="2-3">2-3 locations</SelectItem>
                      <SelectItem value="4-5">4-5 locations</SelectItem>
                      <SelectItem value="6-10">6-10 locations</SelectItem>
                      <SelectItem value="10+">10+ locations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Location Preferences</h2>
              <p className="text-slate-300">Where are you looking to invest?</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-medium text-slate-300">Preferred States (Select up to 5)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-64 overflow-y-auto bg-slate-800/30 p-4 rounded-lg">
                  {usStates.map((state) => (
                    <div key={state} className="flex items-center space-x-2">
                      <Checkbox
                        id={state}
                        checked={formData.preferredStates.includes(state)}
                        onCheckedChange={(checked) => {
                          if (checked && formData.preferredStates.length < 5) {
                            setFormData({
                              ...formData,
                              preferredStates: [...formData.preferredStates, state]
                            });
                          } else if (!checked) {
                            setFormData({
                              ...formData,
                              preferredStates: formData.preferredStates.filter(s => s !== state)
                            });
                          }
                        }}
                        className="border-slate-500"
                      />
                      <label
                        htmlFor={state}
                        className="text-sm text-slate-300 cursor-pointer"
                      >
                        {state}
                      </label>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  Selected: {formData.preferredStates.length}/5
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Population Size</label>
                  <Select value={formData.populationSize} onValueChange={(value) => setFormData({...formData, populationSize: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                      <SelectValue placeholder="Preferred market size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small towns (Under 25K)</SelectItem>
                      <SelectItem value="medium">Mid-size cities (25K-100K)</SelectItem>
                      <SelectItem value="large">Large cities (100K-500K)</SelectItem>
                      <SelectItem value="metro">Metro areas (500K+)</SelectItem>
                      <SelectItem value="any">Any size market</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Target Demographics</label>
                  <Select value={formData.demographics} onValueChange={(value) => setFormData({...formData, demographics: value})}>
                    <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                      <SelectValue placeholder="Customer focus" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="students">College students</SelectItem>
                      <SelectItem value="families">Families with children</SelectItem>
                      <SelectItem value="apartments">Apartment renters</SelectItem>
                      <SelectItem value="seniors">Senior communities</SelectItem>
                      <SelectItem value="mixed">Mixed demographics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">How Can We Help?</h2>
              <p className="text-slate-300">Select the services you need</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card 
                className={`cursor-pointer border-2 transition-all ${
                  formData.needsFinancing 
                    ? 'border-green-500 bg-green-500/10' 
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                }`}
                onClick={() => setFormData({...formData, needsFinancing: !formData.needsFinancing})}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <DollarSign className="h-8 w-8 text-green-400" />
                    <h3 className="text-xl font-bold text-white">Financing</h3>
                    {formData.needsFinancing && <CheckCircle className="h-5 w-5 text-green-400" />}
                  </div>
                  <p className="text-slate-300">SBA loans, equipment financing, and alternative funding options</p>
                </CardContent>
              </Card>
              
              <Card 
                className={`cursor-pointer border-2 transition-all ${
                  formData.needsLocation 
                    ? 'border-blue-500 bg-blue-500/10' 
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                }`}
                onClick={() => setFormData({...formData, needsLocation: !formData.needsLocation})}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <MapPin className="h-8 w-8 text-blue-400" />
                    <h3 className="text-xl font-bold text-white">Location Analysis</h3>
                    {formData.needsLocation && <CheckCircle className="h-5 w-5 text-blue-400" />}
                  </div>
                  <p className="text-slate-300">AI-powered site selection and demographic analysis</p>
                </CardContent>
              </Card>
              
              <Card 
                className={`cursor-pointer border-2 transition-all ${
                  formData.needsEquipment 
                    ? 'border-purple-500 bg-purple-500/10' 
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                }`}
                onClick={() => setFormData({...formData, needsEquipment: !formData.needsEquipment})}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Building2 className="h-8 w-8 text-purple-400" />
                    <h3 className="text-xl font-bold text-white">Equipment</h3>
                    {formData.needsEquipment && <CheckCircle className="h-5 w-5 text-purple-400" />}
                  </div>
                  <p className="text-slate-300">New and used equipment marketplace with financing options</p>
                </CardContent>
              </Card>
              
              <Card 
                className={`cursor-pointer border-2 transition-all ${
                  formData.needsConsulting 
                    ? 'border-amber-500 bg-amber-500/10' 
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-500'
                }`}
                onClick={() => setFormData({...formData, needsConsulting: !formData.needsConsulting})}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Users className="h-8 w-8 text-amber-400" />
                    <h3 className="text-xl font-bold text-white">Expert Consulting</h3>
                    {formData.needsConsulting && <CheckCircle className="h-5 w-5 text-amber-400" />}
                  </div>
                  <p className="text-slate-300">Professional guidance from 50+ years of industry experience</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="text-center pt-6">
              <Button 
                onClick={handleComplete}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-12 py-4"
              >
                Complete Setup & Continue
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-900/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">LG</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Welcome to LaundryGuys</h1>
                <p className="text-slate-400">Let's get your laundromat business started</p>
              </div>
            </div>
            
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
              🇺🇸 USA Priority
            </Badge>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-800/50 border-b border-slate-700/50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-400">
              Step {currentStep} of {totalSteps}
            </div>
            <div className="text-sm text-slate-400">
              {Math.round(progressPercent)}% Complete
            </div>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-8">
              {renderStep()}
            </CardContent>
          </Card>
          
          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Previous
            </Button>
            
            {currentStep < totalSteps && (
              <Button
                onClick={handleNext}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={
                  (currentStep === 1 && (!formData.name || !formData.email || !formData.experience || !formData.timeline)) ||
                  (currentStep === 2 && (!formData.businessType || !formData.investment)) ||
                  (currentStep === 3 && formData.preferredStates.length === 0)
                }
              >
                Next Step
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}