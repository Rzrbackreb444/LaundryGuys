import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Star, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  Award, 
  Users, 
  TrendingUp, 
  DollarSign,
  Clock,
  MessageCircle,
  Phone,
  Video,
  Briefcase,
  GraduationCap,
  Building2,
  Wrench
} from "lucide-react";

export default function ConsultingMarketplace() {
  const [searchTerm, setSearchTerm] = useState("");

  const consultants = [
    {
      id: 1,
      name: "AI Industry Expert",
      title: "Industry Expert & Founder",
      location: "Yorba Linda, CA",
      avatar: "/api/placeholder/80/80",
      rating: 5.0,
      reviews: 287,
      experience: "50+ years",
      specialties: ["Business Valuation", "Site Selection", "Equipment Consulting", "Expert Witness"],
      hourlyRate: "$599",
      responseTime: "< 1 hour",
      completedProjects: 500,
      credentials: [
        "50+ laundromats owned/operated",
        "135+ facilities designed/built", 
        "Court-recognized expert witness",
        "American University graduate"
      ],
      description: "The undisputed authority in laundromat consulting with five decades of hands-on experience. Specializes in business valuations, site selection, and expert witness services.",
      availability: "Available",
      languages: ["English"],
      services: [
        {
          name: "Business Valuation & Analysis", 
          price: "$500-$2,500",
          duration: "3-7 days"
        },
        {
          name: "Site Selection Consultation", 
          price: "$300/hour",
          duration: "2-4 hours"
        },
        {
          name: "Equipment Procurement Strategy", 
          price: "$200/hour",
          duration: "1-3 hours"
        },
        {
          name: "Expert Witness Services", 
          price: "$350/hour",
          duration: "Variable"
        }
      ]
    },
    {
      id: 5,
      name: "Sarah Mitchell", 
      title: "Virtual Tour & Real Estate Specialist",
      location: "Portland, OR",
      avatar: "/api/placeholder/80/80",
      rating: 4.9,
      reviews: 156,
      experience: "8 years",
      specialties: ["360° Virtual Tours", "Real Estate Marketing", "Property Showcasing", "Digital Presence"],
      hourlyRate: "$349",
      responseTime: "< 2 hours",
      completedProjects: 240,
      credentials: [
        "Certified Virtual Tour Professional",
        "Digital Marketing Expert",
        "360° Photography Specialist",
        "Google Street View Trusted Pro"
      ],
      description: "Creates immersive virtual tours for real estate marketing and property showcasing, helping potential buyers visualize laundromat spaces and layouts.",
      availability: "Available",
      languages: ["English"],
      services: [
        {
          name: "Complete Virtual Tour Package", 
          price: "$800-$1,500",
          duration: "2-3 days"
        },
        {
          name: "360° Photography Session", 
          price: "$400-$600",
          duration: "4-6 hours"
        },
        {
          name: "Real Estate Marketing Package", 
          price: "$350-$650",
          duration: "3-5 days"
        },
        {
          name: "Property Presentation Consulting", 
          price: "$200/hour",
          duration: "2-4 hours"
        }
      ]
    },
    {
      id: 6,
      name: "David Chen",
      title: "Parts & Equipment Specialist",
      location: "Phoenix, AZ",
      avatar: "/api/placeholder/80/80",
      rating: 4.8,
      reviews: 203,
      experience: "15 years",
      specialties: ["Parts Sourcing", "Equipment Repair", "Maintenance Planning", "Cost Optimization"],
      hourlyRate: "$399",
      responseTime: "< 1 hour",
      completedProjects: 380,
      credentials: [
        "Certified Equipment Technician",
        "Parts Supply Network Access",
        "Maintenance Optimization Expert",
        "OEM Parts Specialist"
      ],
      description: "Expert in sourcing hard-to-find parts, optimizing equipment performance, and creating cost-effective maintenance schedules that maximize uptime.",
      availability: "Available",
      languages: ["English", "Mandarin"],
      services: [
        {
          name: "Parts Sourcing & Procurement", 
          price: "$150-$300",
          duration: "1-3 days"
        },
        {
          name: "Equipment Diagnostic", 
          price: "$200/hour",
          duration: "1-2 hours"
        },
        {
          name: "Maintenance Schedule Optimization", 
          price: "$350-$800",
          duration: "3-5 days"
        },
        {
          name: "Cost Reduction Analysis", 
          price: "$280/hour",
          duration: "2-4 hours"
        }
      ]
    },
    {
      id: 2,
      name: "Maria Rodriguez",
      title: "Financial Planning Specialist",
      location: "Austin, TX",
      avatar: "/api/placeholder/80/80",
      rating: 4.9,
      reviews: 143,
      experience: "15 years",
      specialties: ["Financial Modeling", "SBA Loans", "Cash Flow Analysis", "ROI Optimization"],
      hourlyRate: "$399",
      responseTime: "< 2 hours",
      completedProjects: 200,
      credentials: [
        "CPA & MBA Finance",
        "Former SBA loan officer",
        "Specialized in laundromat financing",
        "$50M+ in deals facilitated"
      ],
      description: "Expert in laundromat financial planning and funding strategies. Helps clients secure optimal financing and maximize profitability.",
      availability: "Available",
      languages: ["English", "Spanish"],
      services: [
        {
          name: "Complete Financial Package", 
          price: "$1,200-$2,500",
          duration: "7-14 days"
        },
        {
          name: "SBA Loan Preparation", 
          price: "$800-$1,500",
          duration: "5-10 days"
        },
        {
          name: "Cash Flow Optimization", 
          price: "$175/hour",
          duration: "2-4 hours"
        }
      ]
    },
    {
      id: 3,
      name: "David Chen",
      title: "Technology Integration Expert",
      location: "San Francisco, CA",
      avatar: "/api/placeholder/80/80",
      rating: 4.8,
      reviews: 98,
      experience: "12 years",
      specialties: ["POS Systems", "Payment Solutions", "Equipment Automation", "Digital Marketing"],
      hourlyRate: "$299",
      responseTime: "< 3 hours",
      completedProjects: 150,
      credentials: [
        "Former tech startup founder",
        "Laundromat POS specialist",
        "Digital transformation expert",
        "300+ installations managed"
      ],
      description: "Modernizes laundromat operations through technology integration. Specializes in POS systems, payment solutions, and automation.",
      availability: "Busy - Next available March 15",
      languages: ["English", "Mandarin"],
      services: [
        {
          name: "Complete Tech Integration", 
          price: "$2,000-$5,000",
          duration: "2-4 weeks"
        },
        {
          name: "POS System Selection & Setup", 
          price: "$500-$1,200",
          duration: "3-7 days"
        },
        {
          name: "Digital Marketing Strategy", 
          price: "$150/hour",
          duration: "2-6 hours"
        }
      ]
    },
    {
      id: 4,
      name: "Jennifer Williams",
      title: "Operations & Efficiency Consultant",
      location: "Chicago, IL",
      avatar: "/api/placeholder/80/80",
      rating: 4.9,
      reviews: 165,
      experience: "18 years",
      specialties: ["Operations Optimization", "Staff Training", "Customer Service", "Multi-Location Management"],
      hourlyRate: "$249",
      responseTime: "< 4 hours",
      completedProjects: 220,
      credentials: [
        "Former chain operations manager",
        "Lean Six Sigma Black Belt",
        "Customer service excellence certified",
        "Multi-location specialist"
      ],
      description: "Optimizes laundromat operations for maximum efficiency and customer satisfaction. Expert in staff training and multi-location management.",
      availability: "Available",
      languages: ["English"],
      services: [
        {
          name: "Operations Audit & Optimization", 
          price: "$1,000-$2,000",
          duration: "1-2 weeks"
        },
        {
          name: "Staff Training Program", 
          price: "$600-$1,200",
          duration: "3-5 days"
        },
        {
          name: "Customer Experience Enhancement", 
          price: "$125/hour",
          duration: "4-8 hours"
        }
      ]
    }
  ];

  const consultingCategories = [
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Business Planning",
      description: "Complete business plans, market analysis, and startup strategies",
      consultants: 24,
      avgRate: "$150-300/hr"
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Financial Advisory",
      description: "Financial modeling, funding strategies, and ROI optimization",
      consultants: 18,
      avgRate: "$175-250/hr"
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Virtual Tours & Marketing",
      description: "360° virtual tours, digital marketing, and online presence optimization",
      consultants: 8,
      avgRate: "$180-350/hr"
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Parts & Equipment",
      description: "Parts sourcing, equipment repair, maintenance planning, and cost optimization",
      consultants: 12,
      avgRate: "$200-400/hr"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Operations & Growth",
      description: "Efficiency optimization, staff training, and expansion planning",
      consultants: 21,
      avgRate: "$100-175/hr"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur border-b border-slate-700/50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">Expert Consulting Marketplace</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Connect with industry experts for personalized guidance and professional consulting services
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input
                placeholder="Search by expertise, location, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 bg-slate-800 border-slate-600 text-white text-lg"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-400">78</div>
              <div className="text-sm text-slate-400">Expert Consultants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">1,200+</div>
              <div className="text-sm text-slate-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">4.8</div>
              <div className="text-sm text-slate-400">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">&lt; 2hr</div>
              <div className="text-sm text-slate-400">Avg Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Consulting Categories */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Consulting Categories</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {consultingCategories.map((category, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 text-center">
              <CardHeader>
                <div className="text-amber-400 mx-auto mb-4">{category.icon}</div>
                <CardTitle className="text-white text-lg">{category.title}</CardTitle>
                <CardDescription className="text-slate-300">{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-slate-400">
                  <div>{category.consultants} consultants available</div>
                  <div className="font-semibold text-amber-400">{category.avgRate}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Consultants */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Featured Consultants</h2>
            <Badge variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
              Verified Experts
            </Badge>
          </div>

          <div className="space-y-6">
            {consultants.map((consultant) => (
              <Card key={consultant.id} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="grid lg:grid-cols-4 gap-6">
                    {/* Profile Section */}
                    <div className="lg:col-span-1">
                      <div className="text-center">
                        <Avatar className="w-20 h-20 mx-auto mb-4">
                          <AvatarImage src={consultant.avatar} alt={consultant.name} />
                          <AvatarFallback className="bg-amber-500 text-slate-900 text-lg font-bold">
                            {consultant.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="text-lg font-bold text-white mb-1">{consultant.name}</h3>
                        <p className="text-sm text-amber-400 mb-2">{consultant.title}</p>
                        <div className="flex items-center justify-center text-sm text-slate-400 mb-3">
                          <MapPin className="h-3 w-3 mr-1" />
                          {consultant.location}
                        </div>
                        <div className="flex items-center justify-center space-x-1 mb-3">
                          <Star className="h-4 w-4 text-amber-400 fill-current" />
                          <span className="text-white font-semibold">{consultant.rating}</span>
                          <span className="text-slate-400">({consultant.reviews})</span>
                        </div>
                        <Badge 
                          variant={consultant.availability === "Available" ? "default" : "secondary"}
                          className={consultant.availability === "Available" 
                            ? "bg-green-500/10 text-green-400 border-green-500/20" 
                            : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                          }
                        >
                          {consultant.availability}
                        </Badge>
                      </div>
                    </div>

                    {/* Details Section */}
                    <div className="lg:col-span-2">
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-white mb-2">About</h4>
                        <p className="text-slate-300 text-sm mb-3">{consultant.description}</p>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-white mb-2">Specialties</h4>
                        <div className="flex flex-wrap gap-2">
                          {consultant.specialties.map((specialty, index) => (
                            <Badge key={index} variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-white mb-2">Credentials</h4>
                        <ul className="space-y-1">
                          {consultant.credentials.map((credential, index) => (
                            <li key={index} className="flex items-start text-sm text-slate-300">
                              <CheckCircle className="h-3 w-3 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                              {credential}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-lg font-semibold text-amber-400">{consultant.hourlyRate}</div>
                          <div className="text-xs text-slate-400">Hourly Rate</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-green-400">{consultant.responseTime}</div>
                          <div className="text-xs text-slate-400">Response Time</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-blue-400">{consultant.completedProjects}</div>
                          <div className="text-xs text-slate-400">Projects Done</div>
                        </div>
                      </div>
                    </div>

                    {/* Services & Actions */}
                    <div className="lg:col-span-1">
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-white mb-3">Popular Services</h4>
                        <div className="space-y-2">
                          {consultant.services.slice(0, 3).map((service, index) => (
                            <div key={index} className="p-2 bg-slate-700/30 rounded text-sm">
                              <div className="font-medium text-white">{service.name}</div>
                              <div className="text-amber-400 text-xs">{service.price}</div>
                              <div className="text-slate-400 text-xs">{service.duration}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Video className="h-4 w-4 mr-2" />
                          Schedule Call
                        </Button>
                        <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-slate-800/30 rounded-lg p-8 mt-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">How Consulting Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">1. Find Your Expert</h3>
              <p className="text-slate-300">Browse consultants by specialty, experience, and ratings to find the perfect match</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">2. Connect & Plan</h3>
              <p className="text-slate-300">Message or schedule a call to discuss your needs and create a custom project plan</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">3. Get Results</h3>
              <p className="text-slate-300">Work with your consultant to implement solutions and achieve your business goals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}