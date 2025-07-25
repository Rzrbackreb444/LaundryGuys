import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, DollarSign, Clock, FileText, CreditCard, TrendingUp, Building, Home } from "lucide-react";
import arFinancingImg from "@assets/AR Financing Overview_1753410308326.png";
import equipmentFinancingImg from "@assets/Equipment Financing (1)_1753410345340.jpg";
import prequalImg from "@assets/Prequalification Marketing Material_1753410397551.jpg";
import locOverviewImg from "@assets/LOC Overview_1753410421643.png";
import realEstateImg from "@assets/Real Estate TLFG-1_1753410446022.jpg";

export default function LoanRequirementsSection() {
  const openGoKapitalApplication = (program: string) => {
    const baseUrl = "https://www.gokapital.com/apply";
    const affiliateParam = "nicholas_kremers";
    window.open(`${baseUrl}?affiliate=${affiliateParam}&program=${program}`, '_blank');
  };

  const loanTypes = [
    {
      id: "ar-financing",
      title: "AR Financing",
      subtitle: "Leverage your invoices for immediate cash flow",
      icon: FileText,
      backgroundImage: arFinancingImg,
      badge: "Low Cost",
      amounts: "$10,000 - $5 Million",
      terms: "6 Months - 10 Years",
      funding: "2-5 Days",
      qualifications: [
        { label: "Aging AR Report Required", icon: Clock },
        { label: "600+ FICO Score", icon: CreditCard },
        { label: "$500,000 Annual Gross Sales", icon: DollarSign }
      ],
      benefits: [
        "Low Cost",
        "Longer Terms", 
        "Larger Amounts",
        "Revolving Line of Credit"
      ],
      paperwork: [
        "Funding Application",
        "Invoices To Be Leveraged",
        "Current Balance Sheet",
        "AR/AP Aging Reports",
        "Customer List"
      ]
    },
    {
      id: "equipment-financing",
      title: "Equipment Financing",
      subtitle: "Built in the USA - No overseas wait times",
      icon: Building,
      backgroundImage: equipmentFinancingImg,
      badge: "Monthly Payments",
      amounts: "$10,000 - $5 Million",
      terms: "1-5 Years",
      funding: "1-5 Days",
      qualifications: [
        { label: "No Minimum Time in Business", icon: Clock },
        { label: "580+ FICO Score", icon: CreditCard },
        { label: "No Minimum Annual Gross Sales", icon: DollarSign }
      ],
      benefits: [
        "Monthly Payments Available",
        "Multi-year",
        "Longer Terms",
        "Low or NO Down Payment",
        "Tax Benefits (Section 179)"
      ],
      paperworkUnder250: [
        "Funding Application",
        "Last 4 Months of Business Bank Statements",
        "Equipment Invoice"
      ],
      paperworkOver250: [
        "Last 3 Years of Business Tax Returns",
        "Business Debt Schedule",
        "Current YTD Bank Statements (Balance Sheet and P&L)"
      ]
    },
    {
      id: "startup-personal",
      title: "Startup Personal Loans",
      subtitle: "Perfect for new laundromat ventures using personal credit",
      icon: TrendingUp,
      backgroundImage: prequalImg,
      badge: "Personal Credit",
      amounts: "$20,000 - $500,000",
      terms: "5 or 7 Year Term Loans",
      funding: "7-15 Business Days",
      qualifications: [
        { label: "680+ Personal Credit Scores (All 3 Bureaus)", icon: CreditCard },
        { label: "2 Years Personal Tax Returns ($50,000+ Taxable Income)", icon: FileText }
      ],
      benefits: [
        "Rates 9-15% (Dependent on strength of personal credit)",
        "No minimum length of time in business",
        "Fixed monthly payment",
        "No upfront fees or down payment",
        "Full liquidity immediately",
        "No assets or collateral required",
        "No prepayment penalty"
      ],
      businessCreditProgram: {
        benefits: [
          "0% Interest for 6-12 months",
          "No minimum length of time in business",
          "Stated income",
          "No upfront fees",
          "Reports only to the business"
        ],
        requirements: [
          "700+ Personal Credit Scores on all 3 bureaus",
          "Established Business Entity"
        ]
      }
    },
    {
      id: "line-of-credit",
      title: "Line of Credit",
      subtitle: "Flexible funding for ongoing business needs",
      icon: CreditCard,
      backgroundImage: locOverviewImg,
      badge: "Revolving Credit",
      amounts: "$10,000 - $1 Million",
      terms: "6 Months - 10 Years",
      funding: "1-5 Days",
      qualifications: [
        { label: "6 Months Time in Business", icon: Clock },
        { label: "$60,000+ Annual Gross Sales", icon: DollarSign },
        { label: "No Minimum FICO", icon: CreditCard }
      ],
      benefits: [
        "Only Pay Interest on the Funds Drawn",
        "Credit Available as Needed",
        "Draw as Many Times as You Need",
        "Fast Approvals"
      ],
      paperworkUnder250: [
        "Funding Application",
        "Last 4 Months of Business Bank Statements"
      ],
      paperworkOver250: [
        "Previous Year Business Tax Return",
        "Current YTD Bank Statements (Balance Sheet and P&L)"
      ]
    },
    {
      id: "real-estate",
      title: "Real Estate",
      subtitle: "Commercial property financing for all industries",
      icon: Home,
      backgroundImage: realEstateImg,
      badge: "Commercial Property",
      amounts: "No specified range",
      terms: "Varies by property type",
      funding: "3-6 weeks typical",
      qualifications: [
        { label: "6 Months Time in Business", icon: Clock },
        { label: "$120,000 Annual Gross Sales", icon: DollarSign },
        { label: "Must Own Real Estate", icon: Home }
      ],
      benefits: [
        "Large Funding Amounts",
        "Low Rates",
        "Traditional APR"
      ],
      paperwork: [
        "Funding Application",
        "Last 3 Years Business Tax Returns",
        "Current YTD Bank Statements (Balance Sheet and P&L)",
        "Current Balance Sheet",
        "Business Debt Schedule",
        "Schedule of Real Estate Owned (SREO)*",
        "*SREO is only needed if the borrower owns more than 1 commercial/investment property (in addition to their primary residence)"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Loan Requirements</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive breakdown of GoKapital's exact minimum requirements for each financing program
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {loanTypes.map((loan) => {
            const IconComponent = loan.icon;
            return (
              <Card key={loan.id} className="program-card overflow-hidden shadow-lg hover:shadow-xl">
                <div 
                  className="h-32 bg-cover bg-center relative"
                  style={{
                    backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.85), rgba(13, 148, 136, 0.85)), url(${loan.backgroundImage})`
                  }}
                >
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                      {loan.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold flex items-center">
                      <IconComponent className="w-5 h-5 mr-2" />
                      {loan.title}
                    </h3>
                    <p className="text-teal-pale text-sm">{loan.subtitle}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* Key Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6 text-center">
                    <div className="p-3 bg-teal-light rounded-lg">
                      <div className="text-sm font-bold text-teal-dark">{loan.amounts}</div>
                      <div className="text-xs text-gray-600">Amounts</div>
                    </div>
                    <div className="p-3 bg-teal-light rounded-lg">
                      <div className="text-sm font-bold text-teal-dark">{loan.terms}</div>
                      <div className="text-xs text-gray-600">Terms</div>
                    </div>
                    <div className="p-3 bg-teal-light rounded-lg">
                      <div className="text-sm font-bold text-teal-dark">{loan.funding}</div>
                      <div className="text-xs text-gray-600">Funding</div>
                    </div>
                  </div>

                  {/* Qualifications */}
                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 mb-3 text-sm">QUALIFICATIONS</h5>
                    <div className="space-y-2">
                      {loan.qualifications.map((qual, index) => {
                        const QualIcon = qual.icon;
                        return (
                          <div key={index} className="flex items-center text-sm">
                            <QualIcon className="w-4 h-4 text-teal-primary mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{qual.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 mb-3 text-sm">UNIQUE BENEFITS</h5>
                    <div className="space-y-1">
                      {loan.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special case for Startup Personal Loans - Business Credit Program */}
                  {loan.businessCreditProgram && (
                    <div className="mb-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h6 className="font-semibold text-yellow-800 mb-2 text-sm">BUSINESS CREDIT CARD PROGRAM</h6>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-medium text-yellow-700 mb-1">Benefits:</p>
                          {loan.businessCreditProgram.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center text-xs text-yellow-700">
                              <CheckCircle className="w-3 h-3 text-yellow-500 mr-1 flex-shrink-0" />
                              {benefit}
                            </div>
                          ))}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-yellow-700 mb-1">Requirements:</p>
                          {loan.businessCreditProgram.requirements.map((req, index) => (
                            <div key={index} className="flex items-center text-xs text-yellow-700">
                              <CheckCircle className="w-3 h-3 text-yellow-500 mr-1 flex-shrink-0" />
                              {req}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Paperwork */}
                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 mb-3 text-sm">PAPERWORK NEEDED</h5>
                    {loan.paperwork ? (
                      <div className="space-y-1">
                        {loan.paperwork.map((doc, index) => (
                          <div key={index} className="flex items-start text-xs">
                            <FileText className="w-3 h-3 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600">{doc}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {loan.paperworkUnder250 && (
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-2">UNDER $250K</p>
                            {loan.paperworkUnder250.map((doc, index) => (
                              <div key={index} className="flex items-start text-xs mb-1">
                                <FileText className="w-3 h-3 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-600">{doc}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {loan.paperworkOver250 && (
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-2">OVER $250K</p>
                            {loan.paperworkOver250.map((doc, index) => (
                              <div key={index} className="flex items-start text-xs mb-1">
                                <FileText className="w-3 h-3 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-600">{doc}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Button 
                    onClick={() => openGoKapitalApplication(loan.id)}
                    className="w-full bg-teal-primary hover:bg-teal-dark font-semibold"
                  >
                    Apply Now - GoKapital Direct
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