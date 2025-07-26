import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  DollarSign, 
  TrendingUp, 
  Shield, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Calculator,
  FileText,
  Users,
  Target
} from "lucide-react";
import { Link } from "wouter";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function FinancingHub() {
  const [loanAmount, setLoanAmount] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [creditScore, setCreditScore] = useState('');
  
  const financingOptions = [
    {
      title: "SBA 7(a) Loans",
      description: "Government-backed loans with favorable terms for established businesses",
      minAmount: "$50,000",
      maxAmount: "$5,000,000",
      rate: "Prime + 2.75% - 6.5%",
      term: "Up to 25 years",
      requirements: ["2+ years in business", "Good credit score", "Collateral may be required"],
      commission: "3%",
      icon: Shield,
      color: "green"
    },
    {
      title: "Equipment Financing",
      description: "Dedicated financing for commercial laundry equipment purchases",
      minAmount: "$25,000",
      maxAmount: "$2,000,000",
      rate: "6% - 12%",
      term: "3-10 years",
      requirements: ["Equipment as collateral", "Business financials", "Down payment 10-20%"],
      commission: "1.5%",
      icon: Calculator,
      color: "blue"
    },
    {
      title: "Business Acquisition Loans",
      description: "Financing for purchasing existing laundromat businesses",
      minAmount: "$100,000",
      maxAmount: "$10,000,000",
      rate: "7% - 15%",
      term: "5-20 years",
      requirements: ["Business valuation", "Due diligence", "Management experience"],
      commission: "2%",
      icon: TrendingUp,
      color: "purple"
    },
    {
      title: "Working Capital Lines",
      description: "Flexible credit lines for operational expenses and inventory",
      minAmount: "$10,000",
      maxAmount: "$500,000",
      rate: "8% - 18%",
      term: "6 months - 3 years",
      requirements: ["Regular revenue", "Bank statements", "Credit approval"],
      commission: "2.5%",
      icon: Target,
      color: "orange"
    }
  ];

  const lendingPartners = [
    {
      name: "MyPartner.io",
      type: "Primary Partner",
      specialty: "Business Financing Specialists",
      retention: "72%",
      lenders: "Established Network",
      commission: "1.5-3%",
      link: "https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1",
      amount: "$25K-$150K",
      speed: "5-10 days",
      credit: "550+"
    },
    {
      name: "Eastern Funding",
      type: "Equipment Division",
      specialty: "Commercial Laundry Equipment",
      retention: "95%",
      lenders: "Direct Lender",
      commission: "1.5-3%",
      link: "https://easternfunding.com",
      amount: "$25K-$500K",
      speed: "24-48 hours",
      credit: "600+"
    },
    {
      name: "Preferred Funding Group",
      type: "Premium Tier",
      specialty: "Higher Amount Personal Credit",
      retention: "85%",
      lenders: "Premium Network",
      commission: "2-4%",
      link: "https://preferredfundinggroup.wufoo.com/forms/z84eu6p0dp3x12/",
      amount: "$50K-$250K",
      speed: "3-7 days",
      credit: "600+"
    },
    {
      name: "Eastern Funding Commercial",
      type: "Commercial Real Estate",
      specialty: "Commercial Laundromat Properties",
      retention: "90%",
      lenders: "Direct Commercial",
      commission: "1-2%",
      link: "https://easternfunding.com/commercial",
      amount: "$500K-$3M",
      speed: "30-45 days",
      credit: "650+"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleSEOHead 
        title="Financing Hub - Commercial Laundry Business Loans | Laundry Guys"
        description="Access SBA loans, equipment financing, and working capital through our multi-tier lending network. Expert guidance for laundromat financing."
      />
      
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-slate-900">
              Commercial Financing Hub
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Access capital through our multi-tier lending network. SBA loans, equipment financing, 
              working capital, and business acquisition funding with expert guidance.
            </p>
            
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">$50M+</div>
                <div className="text-sm text-slate-600">Funded to Date</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">95%</div>
                <div className="text-sm text-slate-600">Approval Rate</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-600">150+</div>
                <div className="text-sm text-slate-600">Lender Partners</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-orange-600">48hrs</div>
                <div className="text-sm text-slate-600">Pre-qualification</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Financing Options */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Financing Solutions
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {financingOptions.map((option, index) => (
                <Card key={index} className="relative overflow-hidden">
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${option.color}-500`}></div>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg bg-${option.color}-100`}>
                        <option.icon className={`h-5 w-5 text-${option.color}-600`} />
                      </div>
                      <CardTitle className="text-xl">{option.title}</CardTitle>
                      <Badge variant="secondary">{option.commission} commission</Badge>
                    </div>
                    <p className="text-slate-600">{option.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Amount Range</div>
                        <div className="text-sm text-slate-600">{option.minAmount} - {option.maxAmount}</div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Interest Rate</div>
                        <div className="text-sm text-slate-600">{option.rate}</div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Loan Term</div>
                        <div className="text-sm text-slate-600">{option.term}</div>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <div className="text-sm font-semibold text-slate-900 mb-2">Requirements:</div>
                      <ul className="space-y-1">
                        {option.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className={`w-full bg-${option.color}-600 hover:bg-${option.color}-700`}>
                      Get Pre-qualified
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Lending Partners */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Our Lending Network
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {lendingPartners.map((partner, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{partner.name}</CardTitle>
                    <Badge variant="outline">{partner.type}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div>
                        <div className="text-xs font-semibold text-slate-900">Specialty</div>
                        <div className="text-xs text-slate-600">{partner.specialty}</div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">Amount Range</div>
                        <div className="text-xs text-slate-600">{partner.amount}</div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">Approval Rate</div>
                        <div className="text-xs text-slate-600">{partner.retention}</div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">Speed</div>
                        <div className="text-xs text-slate-600">{partner.speed}</div>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">Min Credit</div>
                        <div className="text-xs text-slate-600">{partner.credit}</div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <Button 
                        className="w-full text-xs py-1 h-8"
                        onClick={() => window.open(partner.link, '_blank')}
                      >
                        Apply Now →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Pre-qualification Form */}
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Get Pre-qualified in 5 Minutes</CardTitle>
              <p className="text-center text-slate-600">
                Complete our quick assessment to see your financing options
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="loanAmount">Loan Amount Needed</Label>
                  <Select value={loanAmount} onValueChange={setLoanAmount}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select amount range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                      <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                      <SelectItem value="500k+">$500,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="businessType">Business Type</Label>
                  <Select value={businessType} onValueChange={setBusinessType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="existing">Existing Laundromat</SelectItem>
                      <SelectItem value="new">New Laundromat</SelectItem>
                      <SelectItem value="acquisition">Business Acquisition</SelectItem>
                      <SelectItem value="equipment">Equipment Purchase</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="creditScore">Credit Score Range</Label>
                <Select value={creditScore} onValueChange={setCreditScore}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select credit score range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="750+">750+ (Excellent)</SelectItem>
                    <SelectItem value="700-749">700-749 (Good)</SelectItem>
                    <SelectItem value="650-699">650-699 (Fair)</SelectItem>
                    <SelectItem value="600-649">600-649 (Poor)</SelectItem>
                    <SelectItem value="<600">Below 600</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700" 
                  size="lg"
                  onClick={() => window.open('https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1', '_blank')}
                >
                  MyPartner.io
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button 
                  className="bg-green-600 hover:bg-green-700" 
                  size="lg"
                  onClick={() => window.open('https://preferredfundinggroup.wufoo.com/forms/z84eu6p0dp3x12/', '_blank')}
                >
                  Preferred Funding
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
              
              <p className="text-center text-xs text-slate-500">
                No impact to your credit score • Secure SSL encryption • Results in 24 hours
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}