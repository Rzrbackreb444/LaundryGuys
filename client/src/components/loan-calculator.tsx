import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, DollarSign, TrendingUp, Clock, ExternalLink, Shield } from "lucide-react";
import LeadCaptureModal from "./lead-capture-modal";
import { AutopilotSystemBenefits, useAttributionTracking } from "./attribution-system";

interface LoanCalculation {
  monthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  interestRate: number;
  term: number;
  recommendedPartner: {
    name: string;
    reason: string;
    applicationUrl: string;
    commission: string;
  };
}

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>("250000");
  const [loanType, setLoanType] = useState<string>("equipment");
  const [creditScore, setCreditScore] = useState<string>("720");
  const [term, setTerm] = useState<string>("60");
  const [calculation, setCalculation] = useState<LoanCalculation | null>(null);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const { getAttribution } = useAttributionTracking();

  // GoKapital's actual rate structures (2025)
  const getLoanRate = (type: string, credit: number): number => {
    const baseRates = {
      equipment: 20.5,    // GoKapital Equipment: 6%-35% (midpoint ~20.5%)
      sba: 8.5,           // GoKapital SBA 7(a): 3%-14% (midpoint ~8.5%)
      revenue: 18.0,      // GoKapital Working Capital/Revenue-based
      startup: 25.0       // GoKapital higher-risk personal/startup loans
    };

    let rate = baseRates[type as keyof typeof baseRates] || 12.0;

    // GoKapital credit score adjustments
    if (credit >= 750) rate -= 3.0;
    else if (credit >= 700) rate -= 2.0;
    else if (credit >= 650) rate -= 1.0;
    else if (credit < 600) rate += 5.0;

    // GoKapital rate floors and ceilings
    if (type === 'equipment') return Math.max(Math.min(rate, 35.0), 6.0);
    if (type === 'sba') return Math.max(Math.min(rate, 14.0), 3.0);
    
    return Math.max(rate, 6.0); // GoKapital minimum rate floor
  };

  const getRecommendedPartner = (type: string, credit: number, amount: number) => {
    // ROK Financial - Business financing for established businesses
    if (type === 'equipment' && credit >= 500 && amount >= 50000) {
      return {
        name: 'ROK Financial Partner Network',
        reason: 'Best for established businesses with equipment financing needs',
        applicationUrl: 'https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1',
        commission: 'Established partnership with competitive terms'
      };
    }
    
    // Preferred Funding Group - Personal credit startup funding
    if ((type === 'startup' || credit < 600) && amount <= 250000) {
      return {
        name: 'Preferred Funding Group',
        reason: 'Perfect for startup funding using personal credit (no business history required)',
        applicationUrl: 'https://preferredfundinggroup.wufoo.com/forms/z84eu6p0dp3x12/',
        commission: 'Specialized personal credit solutions for startups'
      };
    }
    
    // AAdvantage Laundry Systems - Equipment focus
    if (type === 'equipment') {
      return {
        name: 'AAdvantage Laundry Systems',
        reason: 'Made in USA equipment with integrated financing solutions',
        applicationUrl: 'https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q',
        commission: 'Equipment and financing solutions with Made in USA quality'
      };
    }
    
    // Default to ROK Financial for other scenarios
    return {
      name: 'ROK Financial Partner Network',
      reason: 'Comprehensive business financing solutions',
      applicationUrl: 'https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1',
      commission: 'Comprehensive business financing through established network'
    };
  };

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const creditNum = parseInt(creditScore);
    const termMonths = parseInt(term);
    
    if (!principal || !creditNum || !termMonths) return;

    const annualRate = getLoanRate(loanType, creditNum);
    const monthlyRate = annualRate / 100 / 12;
    
    // Standard loan payment formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthlyPayment = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
      (Math.pow(1 + monthlyRate, termMonths) - 1);

    const totalPayment = monthlyPayment * termMonths;
    const totalInterest = totalPayment - principal;
    const recommendedPartner = getRecommendedPartner(loanType, creditNum, principal);

    setCalculation({
      monthlyPayment,
      totalInterest,
      totalPayment,
      interestRate: annualRate,
      term: termMonths,
      recommendedPartner
    });
  };

  useEffect(() => {
    calculateLoan();
  }, [loanAmount, loanType, creditScore, term]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatRate = (rate: number) => {
    return `${rate.toFixed(2)}%`;
  };

  const scrollToQualification = () => {
    document.getElementById('qualification')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Card className="shadow-xl border-2 border-teal-200">
      <CardHeader className="bg-gradient-to-r from-teal-50 to-blue-50">
        <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
          <Calculator className="w-7 h-7 mr-3 text-teal-primary" />
          Professional Financing Calculator
        </CardTitle>
        <p className="text-sm text-gray-600 mt-2">
          Real payment estimates from a lifetime in commercial laundry financing
        </p>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div>
              <Label htmlFor="loanAmount" className="text-sm font-semibold text-gray-700 mb-2 block">
                Loan Amount
              </Label>
              <Input
                id="loanAmount"
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="Enter loan amount"
                className="h-12 text-lg"
                min="10000"
                max="5000000"
                step="1000"
              />
            </div>

            <div>
              <Label htmlFor="loanType" className="text-sm font-semibold text-gray-700 mb-2 block">
                Loan Type
              </Label>
              <Select value={loanType} onValueChange={setLoanType}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equipment">Equipment Financing (6%-35% APR)</SelectItem>
                  <SelectItem value="sba">SBA 7(a) Business Loan (3%-14% APR)</SelectItem>
                  <SelectItem value="revenue">Working Capital/Revenue Loan (6%-30% APR)</SelectItem>
                  <SelectItem value="startup">Personal/Startup Financing (6%-35% APR)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="creditScore" className="text-sm font-semibold text-gray-700 mb-2 block">
                Credit Score Range
              </Label>
              <Select value={creditScore} onValueChange={setCreditScore}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="780">Excellent (780+)</SelectItem>
                  <SelectItem value="750">Very Good (750-779)</SelectItem>
                  <SelectItem value="720">Good (720-749)</SelectItem>
                  <SelectItem value="680">Fair (680-719)</SelectItem>
                  <SelectItem value="630">Poor (630-679)</SelectItem>
                  <SelectItem value="580">Very Poor (580-629)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="term" className="text-sm font-semibold text-gray-700 mb-2 block">
                Loan Term (Months)
              </Label>
              <Select value={term} onValueChange={setTerm}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="12">1 Year (12 months)</SelectItem>
                  <SelectItem value="24">2 Years (24 months)</SelectItem>
                  <SelectItem value="36">3 Years (36 months)</SelectItem>
                  <SelectItem value="48">4 Years (48 months)</SelectItem>
                  <SelectItem value="60">5 Years (60 months)</SelectItem>
                  <SelectItem value="84">7 Years (84 months)</SelectItem>
                  <SelectItem value="120">10 Years (120 months)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {calculation && (
              <>
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-6 border border-teal-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-teal-primary" />
                    Loan Calculation Results
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Monthly Payment:</span>
                      <span className="text-2xl font-bold text-teal-primary">
                        {formatCurrency(calculation.monthlyPayment)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Interest Rate:</span>
                      <span className="text-lg font-semibold text-gray-900">
                        {formatRate(calculation.interestRate)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Interest:</span>
                      <span className="text-lg font-semibold text-gray-900">
                        {formatCurrency(calculation.totalInterest)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center border-t pt-2">
                      <span className="text-gray-600">Total Payment:</span>
                      <span className="text-lg font-bold text-gray-900">
                        {formatCurrency(calculation.totalPayment)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recommended Partner Section */}
                <div className="bg-white border-2 border-teal-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-teal-primary" />
                    Recommended Financing Partner
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="bg-teal-light p-4 rounded-lg">
                      <h4 className="font-bold text-teal-dark text-lg mb-2">
                        {calculation.recommendedPartner.name}
                      </h4>
                      <p className="text-gray-700 mb-3">
                        {calculation.recommendedPartner.reason}
                      </p>
                      <p className="text-sm text-gray-600 font-medium">
                        <strong>Partnership:</strong> Established relationship providing competitive terms and efficient processing
                      </p>
                    </div>
                    
                    <Button 
                      onClick={() => setShowLeadCapture(true)}
                      className="bg-teal-primary hover:bg-teal-dark font-semibold w-full"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Apply with {calculation.recommendedPartner.name}
                    </Button>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Professional Estimates:</strong> Payment calculations based on current market rates and lending criteria. 
                    Our consultation services are provided at no cost - we're compensated by lending partners upon successful funding.
                  </p>
                </div>

                <AutopilotSystemBenefits />

                <div className="text-center space-y-4">
                  <Button 
                    onClick={scrollToQualification}
                    className="bg-teal-primary hover:bg-teal-dark font-semibold text-lg px-8 py-3 w-full"
                  >
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Get Pre-Qualified Now
                  </Button>
                  
                  <Button 
                    onClick={() => window.location.href = 'tel:+14798834314'}
                    variant="outline"
                    className="border-2 border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white font-semibold w-full"
                  >
                    <Clock className="w-5 h-5 mr-2" />
                    Speak with Nicholas Now
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
      
      {calculation && (
        <LeadCaptureModal
          isOpen={showLeadCapture}
          onClose={() => setShowLeadCapture(false)}
          partnerName={calculation.recommendedPartner.name}
          partnerUrl={calculation.recommendedPartner.applicationUrl}
          partnerReason={calculation.recommendedPartner.reason}
        />
      )}
    </Card>
  );
}