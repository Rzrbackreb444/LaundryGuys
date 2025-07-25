import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, CreditCard, Home, Building, TrendingUp, DollarSign } from "lucide-react";
import laundromatInteriorImg from "@assets/laundromat image_1753409499457.png";
import modernLaundryImg from "@assets/AdobeStock_711286802_1753409301421.jpeg";
import laundromatStockImg from "@assets/AdobeStock_824530835_1753409312356.jpeg";
import commercialLaundryImg from "@assets/AdobeStock_641331151_1753409473385.jpeg";
import laundromatFloorImg from "@assets/AdobeStock_790549884_1753409307807.jpeg";

export default function FinancingPrograms() {
  const openGoKapitalApplication = (program: string) => {
    // First scroll to qualification form for pre-screening
    const qualificationSection = document.getElementById('qualification');
    if (qualificationSection) {
      qualificationSection.scrollIntoView({ behavior: 'smooth' });
      
      // Add visual highlight to the section
      setTimeout(() => {
        qualificationSection.style.boxShadow = '0 0 20px rgba(20, 184, 166, 0.3)';
        setTimeout(() => {
          qualificationSection.style.boxShadow = '';
        }, 2000);
      }, 500);
    }
  };

  const programs = [
    {
      id: "revenue-based",
      title: "Revenue-Based Business Loans",
      subtitle: "Fast working capital for growth",
      badge: "Most Popular",
      icon: TrendingUp,
      amount: "$20K - $5M",
      approval: "24 Hours",
      backgroundImage: modernLaundryImg,
      requirements: [
        "$360,000 annual revenue ($30K monthly minimum)",
        "1 year minimum in business",
        "No minimum FICO requirement",
        "3-18 months, daily/weekly payments",
        "Same-day funding available"
      ]
    },
    {
      id: "equipment",
      title: "Equipment Financing",
      subtitle: "Built in the USA - No overseas wait times",
      badge: "Dexter Partnership",
      icon: Building,
      amount: "$20K - $5M",
      approval: "1-2 Days",
      backgroundImage: laundromatStockImg,
      requirements: [
        "$360,000 annual revenue ($30K monthly minimum)",
        "1 year minimum in business",
        "580+ FICO score required",
        "1-5 years, monthly payments",
        "60-95% financing available"
      ]
    },
    {
      id: "sba",
      title: "SBA Business Term Loans",
      subtitle: "Low rates with government backing",
      badge: "Government Backed",
      icon: DollarSign,
      amount: "$30K - $150K",
      approval: "Up to 10 Years",
      backgroundImage: commercialLaundryImg,
      requirements: [
        "$240,000 annual revenue ($20K monthly minimum)",
        "2 years minimum in business",
        "680+ FICO score required",
        "Must show at least 10% profit on taxes",
        "1-2 weeks funding after approval"
      ]
    },
    {
      id: "startup",
      title: "Startup Personal Credit Loans",
      subtitle: "Launch your laundromat using personal credit",
      badge: "No Business Credit Required",
      icon: TrendingUp,
      amount: "$20K - $750K",
      approval: "24-48 Hours",
      backgroundImage: laundromatFloorImg,
      requirements: [
        "$50,000+ annual personal income",
        "620+ personal FICO score (no business credit needed)",
        "AI-powered personal income assessment",
        "No collateral required under $100K",
        "24-48 hours approval with real-time tracking"
      ]
    }
  ];

  const additionalPrograms = [
    {
      id: "line-of-credit",
      title: "Business Line of Credit",
      subtitle: "$5K - $55K revolving credit",
      icon: CreditCard,
      requirements: [
        "• $240K annual revenue minimum",
        "• 2 years in business",
        "• 550+ FICO score",
        "• Same-day funding"
      ]
    },
    {
      id: "hard-money",
      title: "Hard Money/Fix & Flip",
      subtitle: "$100K - $50M property loans",
      icon: Home,
      requirements: [
        "• $150K minimum property value",
        "• 640+ credit for experienced",
        "• 65-80% LTV, up to 100% rehab",
        "• 2-4 weeks closing"
      ]
    },
    {
      id: "commercial-mortgage",
      title: "Commercial Mortgages",
      subtitle: "$100K - $50M commercial property",
      icon: Building,
      requirements: [
        "• $150K minimum property value",
        "• 650+ credit for experienced",
        "• 70-75% LTV income-producing",
        "• 3-4 weeks closing"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Financing Solutions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The Laundromat Financial Group operates from Arkansas as the premier funding network for all commercial laundry operations nationwide - laundromats, commercial laundries, hotels, car washes, apartment complexes, and industrial facilities. Our automated platform connects members with 800+ lenders through SBA Lender Match plus private networks, covering equipment financing, working capital, acquisitions, and real estate
          </p>
          <div className="flex justify-center items-center space-x-3 mt-6 flex-wrap gap-y-2">
            <div className="flex items-center space-x-2 bg-teal-50 px-3 py-2 rounded-full">
              <div className="w-3 h-3 bg-teal-600 rounded-full"></div>
              <span className="text-sm font-medium text-teal-800">Arkansas-Based - No License Required</span>
            </div>
            <div className="flex items-center space-x-2 bg-purple-50 px-3 py-2 rounded-full">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span className="text-sm font-medium text-purple-800">Frappe Platform - Automated Referrals</span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-sm font-medium text-blue-800">All Commercial Laundry - Hotels to Industrial</span>
            </div>
          </div>
        </div>

        {/* Main Programs Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {programs.map((program) => {
            const IconComponent = program.icon;
            return (
              <Card key={program.id} className="program-card overflow-hidden shadow-lg hover:shadow-xl">
                <div 
                  className="h-48 bg-cover bg-center relative"
                  style={{
                    backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.8), rgba(13, 148, 136, 0.8)), url(${program.backgroundImage})`
                  }}
                >
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                      {program.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold flex items-center">
                      <IconComponent className="w-6 h-6 mr-2" />
                      {program.title}
                    </h3>
                    <p className="text-teal-pale">{program.subtitle}</p>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-teal-light rounded-lg">
                      <div className="text-2xl font-bold text-teal-dark">{program.amount}</div>
                      <div className="text-sm text-gray-600">Amounts</div>
                    </div>
                    <div className="text-center p-4 bg-teal-light rounded-lg">
                      <div className="text-2xl font-bold text-teal-dark">{program.approval}</div>
                      <div className="text-sm text-gray-600">
                        {program.approval.includes("Hours") || program.approval.includes("Days") ? "Approval" : "Terms"}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    {program.requirements.map((req, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-teal-primary mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{req}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    onClick={() => openGoKapitalApplication(program.id)}
                    className="w-full bg-teal-primary hover:bg-teal-dark font-semibold"
                  >
                    Apply Now - GoKapital Direct
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Programs Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {additionalPrograms.map((program) => {
            const IconComponent = program.icon;
            return (
              <Card key={program.id} className="program-card shadow-lg hover:shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center text-lg">
                    <div className="w-12 h-12 bg-teal-primary rounded-lg flex items-center justify-center mr-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-gray-900">{program.title}</div>
                      <div className="text-sm text-gray-600 font-normal">{program.subtitle}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2 text-sm text-gray-700 mb-4">
                    {program.requirements.map((req, index) => (
                      <div key={index}>{req}</div>
                    ))}
                  </div>
                  <Button 
                    onClick={() => openGoKapitalApplication(program.id)}
                    className="w-full bg-teal-primary hover:bg-teal-dark font-semibold"
                  >
                    Get Qualified
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
