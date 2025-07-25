import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Download, 
  Search,
  Shield,
  Calculator,
  MapPin,
  Users,
  Building2,
  DollarSign,
  Zap,
  Crown,
  Star,
  Clock,
  CheckCircle,
  PieChart,
  BarChart3,
  Lightbulb,
  Award,
  BookOpen,
  Target,
  TrendingUp
} from "lucide-react";

export default function ProfessionalDocuments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const documentCategories = [
    {
      id: "education",
      name: "Education & Training",
      icon: <BookOpen className="h-5 w-5" />,
      count: 23,
      description: "Comprehensive laundromat education modules"
    },
    {
      id: "due-diligence", 
      name: "Due Diligence",
      icon: <Shield className="h-5 w-5" />,
      count: 15,
      description: "Complete evaluation and analysis tools"
    },
    {
      id: "financial",
      name: "Financial Analysis",
      icon: <Calculator className="h-5 w-5" />,
      count: 12,
      description: "Valuation and financial modeling"
    },
    {
      id: "legal",
      name: "Legal & Insurance",
      icon: <FileText className="h-5 w-5" />,
      count: 8,
      description: "Legal documents and insurance guidance"
    },
    {
      id: "equipment",
      name: "Equipment & Tech",
      icon: <Building2 className="h-5 w-5" />,
      count: 18,
      description: "Equipment specifications and comparisons"
    },
    {
      id: "operations",
      name: "Operations",
      icon: <Target className="h-5 w-5" />,
      count: 14,
      description: "Daily operations and management"
    }
  ];

  const professionalDocuments = [
    // Education & Training
    {
      id: 1,
      category: "education",
      title: "Laundromat Business Investing Guide",
      description: "Complete guide to laundromat investment fundamentals",
      type: "PDF Guide",
      pages: 45,
      level: "Beginner",
      price: 0,
      downloadUrl: "/docs/laundromat-investing-guide.pdf",
      popular: true
    },
    {
      id: 2,
      category: "education", 
      title: "First Time Buyer Information Package",
      description: "Essential information for first-time laundromat buyers",
      type: "PDF Package",
      pages: 32,
      level: "Beginner",
      price: 0,
      downloadUrl: "/docs/first-time-buyer-package.pdf",
      popular: true
    },
    {
      id: 3,
      category: "education",
      title: "Operating Laundromat Basics",
      description: "Day-to-day operations and management fundamentals",
      type: "PDF Manual",
      pages: 28,
      level: "Intermediate",
      price: 0,
      downloadUrl: "/docs/operating-basics.pdf"
    },

    // Due Diligence
    {
      id: 4,
      category: "due-diligence",
      title: "Site Selection Analysis Form",
      description: "Comprehensive site evaluation checklist and scoring system",
      type: "Excel Template",
      pages: 8,
      level: "Professional",
      price: 150,
      downloadUrl: "/docs/site-evaluation-form.xlsx",
      featured: true
    },
    {
      id: 5,
      category: "due-diligence",
      title: "Equipment Inspection Checklist",
      description: "Professional equipment evaluation and condition assessment",
      type: "PDF Checklist",
      pages: 12,
      level: "Professional",
      price: 100,
      downloadUrl: "/docs/equipment-inspection.pdf"
    },
    {
      id: 6,
      category: "due-diligence",
      title: "Due Diligence Questions Master List",
      description: "200+ critical questions for thorough business evaluation",
      type: "PDF List",
      pages: 18,
      level: "Advanced",
      price: 200,
      downloadUrl: "/docs/due-diligence-questions.pdf",
      featured: true
    },

    // Financial Analysis
    {
      id: 7,
      category: "financial",
      title: "Laundromat Valuation Calculator",
      description: "Professional valuation model with multiple methodologies",
      type: "Excel Model",
      pages: 25,
      level: "Professional",
      price: 500,
      downloadUrl: "/docs/valuation-calculator.xlsx",
      featured: true
    },
    {
      id: 8,
      category: "financial",
      title: "Water Bill Analysis Template",
      description: "Analyze and verify water usage patterns and costs",
      type: "Excel Template",
      pages: 6,
      level: "Intermediate",
      price: 75,
      downloadUrl: "/docs/water-bill-analysis.xlsx"
    },
    {
      id: 9,
      category: "financial",
      title: "Coin Count Collection Sheet",
      description: "Track and verify coin collection patterns",
      type: "PDF Form",
      pages: 2,
      level: "Beginner",
      price: 25,
      downloadUrl: "/docs/coin-count-sheet.pdf"
    },

    // Legal & Insurance
    {
      id: 10,
      category: "legal",
      title: "Laundromat Insurance Application",
      description: "Complete insurance application with industry-specific coverage",
      type: "PDF Application",
      pages: 15,
      level: "Professional",
      price: 100,
      downloadUrl: "/docs/insurance-application.pdf"
    },
    {
      id: 11,
      category: "legal",
      title: "ADA Compliance Checklist",
      description: "Ensure full ADA compliance for your laundromat",
      type: "PDF Checklist",
      pages: 8,
      level: "Professional",
      price: 150,
      downloadUrl: "/docs/ada-compliance.pdf"
    },

    // Equipment & Tech
    {
      id: 12,
      category: "equipment",
      title: "Washer Size Comparison Chart",
      description: "Detailed specifications and capacity comparisons",
      type: "PDF Chart",
      pages: 4,
      level: "Intermediate",
      price: 50,
      downloadUrl: "/docs/washer-comparison.pdf"
    },
    {
      id: 13,
      category: "equipment",
      title: "Maytag vs Dexter Analysis",
      description: "In-depth comparison of leading washer manufacturers",
      type: "PDF Report",
      pages: 12,
      level: "Advanced",
      price: 200,
      downloadUrl: "/docs/maytag-dexter-analysis.pdf"
    },

    // Operations
    {
      id: 14,
      category: "operations",
      title: "Security Camera Setup Guide",
      description: "Complete guide to laundromat security systems",
      type: "PDF Guide",
      pages: 20,
      level: "Intermediate",
      price: 125,
      downloadUrl: "/docs/security-setup.pdf"
    },
    {
      id: 15,
      category: "operations",
      title: "Laundromat Success Hints",
      description: "Proven strategies for maximizing profitability",
      type: "PDF Guide",
      pages: 16,
      level: "Advanced",
      price: 175,
      downloadUrl: "/docs/success-hints.pdf"
    }
  ];

  const filteredDocuments = professionalDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalDocuments = professionalDocuments.length;
  const freeDocuments = professionalDocuments.filter(doc => doc.price === 0).length;
  const averagePrice = Math.round(professionalDocuments.reduce((sum, doc) => sum + doc.price, 0) / totalDocuments);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
              <FileText className="h-4 w-4 mr-2" />
              Professional Document Library
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-4">Industry Knowledge Base</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Professional-grade documents, templates, and analysis tools for serious laundromat investors
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">{totalDocuments}</div>
                <div className="text-sm text-slate-400">Total Documents</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">{freeDocuments}</div>
                <div className="text-sm text-slate-400">Free Resources</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-400 mb-1">${averagePrice}</div>
                <div className="text-sm text-slate-400">Avg Price</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">50+</div>
                <div className="text-sm text-slate-400">Years Experience</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <div className="max-w-2xl mx-auto">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-600 text-white text-lg py-3"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="categories" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="documents">All Documents</TabsTrigger>
            <TabsTrigger value="professional">Professional Only</TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="space-y-8">
            {/* Categories Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {documentCategories.map((category) => (
                <Card 
                  key={category.id}
                  className={`bg-slate-800/50 border-slate-700/50 cursor-pointer transition-all duration-200 hover:border-amber-500/50 ${
                    selectedCategory === category.id ? 'ring-2 ring-amber-500' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 bg-amber-500/10 rounded-lg">
                        {category.icon}
                      </div>
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                        {category.count} docs
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-lg">{category.name}</CardTitle>
                    <CardDescription className="text-slate-300">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Filtered Documents */}
            <div className="space-y-6">
              {filteredDocuments.map((doc) => (
                <Card key={doc.id} className="bg-slate-800/50 border-slate-700/50">
                  <div className="md:flex">
                    <div className="md:w-1/4 bg-slate-700/30 p-6 flex items-center justify-center">
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-amber-400 mx-auto mb-2" />
                        <div className="text-sm font-semibold text-white">{doc.type}</div>
                        <div className="text-xs text-slate-400">{doc.pages} pages</div>
                      </div>
                    </div>
                    
                    <div className="md:w-3/4 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-white">{doc.title}</h3>
                            {doc.popular && (
                              <Badge className="bg-amber-500 text-slate-900">Popular</Badge>
                            )}
                            {doc.featured && (
                              <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                                Featured
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-slate-300 mb-4">{doc.description}</p>
                          
                          <div className="flex items-center space-x-4 text-sm text-slate-400">
                            <div className="flex items-center space-x-1">
                              <BarChart3 className="h-4 w-4" />
                              <span>{doc.level}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FileText className="h-4 w-4" />
                              <span>{doc.pages} pages</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right ml-6">
                          <div className="text-3xl font-bold text-amber-400 mb-2">
                            {doc.price === 0 ? 'FREE' : `$${doc.price}`}
                          </div>
                          <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold mb-2">
                            <Download className="mr-2 h-4 w-4" />
                            {doc.price === 0 ? 'Download' : 'Purchase & Download'}
                          </Button>
                          {doc.price > 0 && (
                            <div className="text-xs text-slate-400">
                              Credits: {Math.ceil(doc.price / 10)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="documents">
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Complete Document Library</h3>
              <p className="text-slate-300">All professional documents in one view</p>
            </div>
          </TabsContent>
          
          <TabsContent value="professional">
            <div className="text-center py-12">
              <Crown className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Professional-Grade Documents</h3>
              <p className="text-slate-300">Advanced tools for serious investors</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}