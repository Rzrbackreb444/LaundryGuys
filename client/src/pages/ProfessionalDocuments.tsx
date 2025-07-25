import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, 
  Download, 
  Star, 
  CheckCircle,
  Calculator,
  Building2,
  Users,
  DollarSign,
  Target,
  Shield,
  Award,
  Briefcase,
  Search,
  Filter,
  Eye,
  BookOpen,
  TrendingUp,
  MapPin,
  Wrench,
  Scale,
  AlertTriangle,
  Clock
} from "lucide-react";
import { Link } from "wouter";

interface DocumentTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  pages: number;
  includes: string[];
  preview: string;
  icon: JSX.Element;
  featured: boolean;
  larryApproved: boolean;
}

export default function ProfessionalDocuments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const documentTemplates: DocumentTemplate[] = [
    {
      id: "site-selection-guide",
      title: "Professional Site Selection Guide",
      description: "Comprehensive guide using Larry Larsen's PEP methodology for optimal location selection",
      category: "Site Selection",
      price: 299,
      difficulty: "Expert",
      pages: 45,
      includes: ["PEP framework analysis", "Demographic study templates", "Competition assessment forms", "ROI calculation worksheets"],
      preview: "Master the art of location selection with Larry Larsen's proven Population-Exposure-Parking methodology...",
      icon: <MapPin className="h-6 w-6" />,
      featured: true,
      larryApproved: true
    },
    {
      id: "business-plan-template",
      title: "Complete Business Plan Template",
      description: "Professional-grade business plan specifically designed for laundromat ventures",
      category: "Business Planning",
      price: 199,
      difficulty: "Intermediate",
      pages: 35,
      includes: ["Financial projections", "Market analysis framework", "Operational plans", "Risk assessment matrices"],
      preview: "Create a compelling business plan that impresses lenders and guides your success...",
      icon: <FileText className="h-6 w-6" />,
      featured: true,
      larryApproved: true
    },
    {
      id: "due-diligence-checklist",
      title: "Due Diligence Master Checklist",
      description: "Essential checklist covering all critical aspects of laundromat acquisition",
      category: "Due Diligence",
      price: 149,
      difficulty: "Intermediate",
      pages: 25,
      includes: ["Equipment inspection forms", "Financial verification templates", "Legal compliance checks", "Utility analysis sheets"],
      preview: "Avoid costly mistakes with this comprehensive due diligence framework...",
      icon: <CheckCircle className="h-6 w-6" />,
      featured: false,
      larryApproved: true
    },
    {
      id: "financial-calculator-suite",
      title: "Financial Analysis Calculator Suite",
      description: "Excel-based calculators for ROI, cash flow, and profitability analysis",
      category: "Financial Analysis",
      price: 249,
      difficulty: "Advanced",
      pages: 20,
      includes: ["ROI calculator", "Cash flow projections", "Break-even analysis", "Sensitivity analysis tools"],
      preview: "Make data-driven financial decisions with professional-grade calculation tools...",
      icon: <Calculator className="h-6 w-6" />,
      featured: true,
      larryApproved: true
    },
    {
      id: "equipment-inspection-guide",
      title: "Equipment Inspection & Valuation Guide",
      description: "Professional equipment assessment methodology and valuation techniques",
      category: "Equipment",
      price: 179,
      difficulty: "Advanced",
      pages: 30,
      includes: ["Inspection checklists", "Valuation formulas", "Maintenance schedules", "Replacement planning"],
      preview: "Accurately assess equipment value and condition with industry-standard methods...",
      icon: <Wrench className="h-6 w-6" />,
      featured: false,
      larryApproved: true
    },
    {
      id: "legal-compliance-package",
      title: "Legal Compliance Documentation Package",
      description: "Essential legal documents and compliance frameworks for laundromat operations",
      category: "Legal",
      price: 199,
      difficulty: "Intermediate",
      pages: 40,
      includes: ["Operating agreements", "Liability documentation", "Insurance requirements", "Regulatory compliance"],
      preview: "Protect your investment with proper legal structure and compliance documentation...",
      icon: <Scale className="h-6 w-6" />,
      featured: false,
      larryApproved: true
    },
    {
      id: "operational-procedures-manual",
      title: "Operational Procedures Manual",
      description: "Comprehensive operations manual for efficient laundromat management",
      category: "Operations",
      price: 229,
      difficulty: "Intermediate",
      pages: 55,
      includes: ["Daily procedures", "Staff training guides", "Customer service protocols", "Emergency procedures"],
      preview: "Establish professional operations with detailed procedures and protocols...",
      icon: <BookOpen className="h-6 w-6" />,
      featured: false,
      larryApproved: true
    },
    {
      id: "market-analysis-toolkit",
      title: "Market Analysis & Competitive Intelligence Toolkit",
      description: "Professional tools for market research and competitive analysis",
      category: "Market Research",
      price: 189,
      difficulty: "Advanced",
      pages: 28,
      includes: ["Market research templates", "Competitor analysis forms", "Pricing strategies", "Market penetration plans"],
      preview: "Understand your market and competition with professional research methodologies...",
      icon: <TrendingUp className="h-6 w-6" />,
      featured: false,
      larryApproved: false
    }
  ];

  const categories = [
    "all",
    "Site Selection",
    "Business Planning", 
    "Financial Analysis",
    "Due Diligence",
    "Equipment",
    "Legal",
    "Operations",
    "Market Research"
  ];

  const difficulties = ["all", "Beginner", "Intermediate", "Advanced", "Expert"];

  const filteredDocuments = documentTemplates.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || doc.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const featuredDocuments = documentTemplates.filter(doc => doc.featured);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-green-400 bg-green-500/10 border-green-500/20";
      case "Intermediate": return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "Advanced": return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Expert": return "text-red-400 bg-red-500/10 border-red-500/20";
      default: return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-900/95 backdrop-blur">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Professional Document Library</h1>
                <p className="text-xl text-slate-300">Industry-standard templates and guides for laundromat success</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                <Award className="h-4 w-4 mr-2" />
                Larry Larsen Approved
              </Badge>
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Shield className="h-4 w-4 mr-2" />
                50+ Years Expertise
              </Badge>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                <Star className="h-4 w-4 mr-2" />
                Industry Standard
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Search and Filters */}
          <Card className="bg-slate-800/50 border-slate-700/50 mb-8">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search templates and guides..."
                      className="pl-10 bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                </div>
                
                <div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category === "all" ? "All Categories" : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                    <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                      <Target className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((difficulty) => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty === "all" ? "All Levels" : difficulty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Featured Documents */}
          {searchTerm === "" && selectedCategory === "all" && selectedDifficulty === "all" && (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Featured Templates</h2>
                <p className="text-slate-400 mb-6">Essential professional documents for serious laundromat entrepreneurs</p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredDocuments.map((doc) => (
                    <Card key={doc.id} className="bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group relative">
                      {doc.larryApproved && (
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 text-xs">
                            <Award className="h-3 w-3 mr-1" />
                            Larry Approved
                          </Badge>
                        </div>
                      )}
                      
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                            <div className="text-blue-400">{doc.icon}</div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">{doc.title}</h3>
                            <Badge className={`text-xs mt-1 ${getDifficultyColor(doc.difficulty)}`}>
                              {doc.difficulty}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-slate-300 text-sm mb-4 line-clamp-2">{doc.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                          <span>{doc.pages} pages</span>
                          <span>{doc.category}</span>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          {doc.includes.slice(0, 2).map((item, index) => (
                            <div key={index} className="flex items-center text-xs text-slate-400">
                              <CheckCircle className="h-3 w-3 text-green-400 mr-2 flex-shrink-0" />
                              {item}
                            </div>
                          ))}
                          {doc.includes.length > 2 && (
                            <div className="text-xs text-slate-500">+ {doc.includes.length - 2} more items</div>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-blue-400">{formatPrice(doc.price)}</div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              <Download className="h-4 w-4 mr-1" />
                              Get Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* All Documents */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {searchTerm || selectedCategory !== "all" || selectedDifficulty !== "all" 
                    ? "Search Results" 
                    : "Complete Document Library"}
                </h2>
                <p className="text-slate-400">
                  {filteredDocuments.length} professional templates and guides available
                </p>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-slate-400 mb-1">Total Value</div>
                <div className="text-2xl font-bold text-green-400">
                  {formatPrice(filteredDocuments.reduce((sum, doc) => sum + doc.price, 0))}
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocuments.map((doc) => (
                <Card key={doc.id} className="bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 group relative">
                  {doc.larryApproved && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 text-xs">
                        <Award className="h-3 w-3 mr-1" />
                        Larry Approved
                      </Badge>
                    </div>
                  )}
                  
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                        <div className="text-blue-400">{doc.icon}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                          {doc.title}
                        </h3>
                        <Badge className={`text-xs mt-1 ${getDifficultyColor(doc.difficulty)}`}>
                          {doc.difficulty}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-slate-300 text-sm mb-4 line-clamp-3">{doc.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                      <span>{doc.pages} pages</span>
                      <span>{doc.category}</span>
                    </div>
                    
                    <div className="space-y-1 mb-4">
                      {doc.includes.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center text-xs text-slate-400">
                          <CheckCircle className="h-3 w-3 text-green-400 mr-2 flex-shrink-0" />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                      {doc.includes.length > 3 && (
                        <div className="text-xs text-slate-500 ml-5">+ {doc.includes.length - 3} more...</div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-xl font-bold text-blue-400">{formatPrice(doc.price)}</div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Bundle Offer */}
          <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 mb-8">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Briefcase className="h-8 w-8 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">Complete Professional Package</h2>
              </div>
              
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Get all Larry Larsen approved templates and guides in one comprehensive package. 
                Save over 60% compared to individual purchases.
              </p>
              
              <div className="flex items-center justify-center space-x-8 mb-6">
                <div className="text-center">
                  <div className="text-sm text-slate-400">Individual Price</div>
                  <div className="text-2xl font-bold text-slate-500 line-through">
                    {formatPrice(documentTemplates.filter(d => d.larryApproved).reduce((sum, doc) => sum + doc.price, 0))}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-purple-400">Bundle Price</div>
                  <div className="text-4xl font-bold text-purple-400">$999</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-green-400">You Save</div>
                  <div className="text-2xl font-bold text-green-400">
                    {formatPrice(documentTemplates.filter(d => d.larryApproved).reduce((sum, doc) => sum + doc.price, 0) - 999)}
                  </div>
                </div>
              </div>
              
              <Button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-lg px-8 py-4">
                <Download className="h-5 w-5 mr-2" />
                Get Complete Package - $999
              </Button>
              
              <div className="flex items-center justify-center space-x-6 mt-6 text-sm text-slate-400">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>All Larry Larsen approved templates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Lifetime access & updates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Priority email support</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expert Consultation CTA */}
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Need Professional Guidance?</h2>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Our templates provide the foundation, but sometimes you need expert guidance to apply them correctly. 
                Get personalized consultation from industry professionals.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/ai-consulting">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3">
                    <Users className="h-4 w-4 mr-2" />
                    Expert Consultation ($2,500+)
                  </Button>
                </Link>
                <Link href="/location-analysis">
                  <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 font-semibold px-8 py-3">
                    <MapPin className="h-4 w-4 mr-2" />
                    Location Analysis ($299)
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}