import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CreditCard, 
  Building2, 
  Wrench, 
  TrendingUp, 
  DollarSign, 
  Clock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import arFinancingImage from "@assets/AR Financing Overview_1753471953205.png";

export default function FundingSpecialties() {
  const scrollToQualification = () => {
    const qualificationSection = document.getElementById('qualification');
    if (qualificationSection) {
      qualificationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sendEmail = (subject: string) => {
    window.location.href = `mailto:thelaundromatfb@gmail.com?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Professional Financing Solutions
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Specialized funding programs designed for laundromat entrepreneurs, from startup ventures to major acquisitions
          </p>
        </div>

        {/* Main Funding Categories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Startup Funding */}
          <Card className="border-2 border-teal-200 hover:border-teal-400 transition-all duration-300 hover:shadow-xl">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Startup Funding</h3>
                <p className="text-teal-600 font-semibold">Personal Credit Solutions</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">$25K - $500K Funding Range</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Utilize Personal Credit History</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Fast 48-72 Hour Decisions</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Minimal Business History Required</span>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-green-800 font-medium">
                  Perfect for entrepreneurs with good personal credit looking to launch their first laundromat operation.
                </p>
              </div>

              <Button 
                onClick={() => sendEmail('Startup Funding Inquiry - Personal Credit')}
                className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Business Acquisitions */}
          <Card className="border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Business Acquisitions</h3>
                <p className="text-blue-600 font-semibold">SBA & Commercial Loans</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-gray-700">Up to $5M Acquisition Loans</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-gray-700">10% Down Payment Options</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-gray-700">25-Year Repayment Terms</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-gray-700">Existing Business Cash Flow</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-blue-800 font-medium">
                  Ideal for acquiring existing profitable laundromats with established customer base and proven cash flow.
                </p>
              </div>

              <Button 
                onClick={() => sendEmail('Business Acquisition Financing Inquiry')}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Equipment Financing */}
          <Card className="border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-xl">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Equipment Financing</h3>
                <p className="text-purple-600 font-semibold">Complete Buildouts</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700">$100K - $2M Equipment Loans</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700">Equipment as Collateral</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700">7-Year Financing Terms</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 mr-3" />
                  <span className="text-gray-700">AAdvantage Partnership</span>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-purple-800 font-medium">
                  Complete financing for washers, dryers, renovation, and all equipment needed for operations.
                </p>
              </div>

              <Button 
                onClick={() => sendEmail('Equipment Financing Inquiry')}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* AR Financing Professional Overview */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Professional Funding Requirements
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Our funding network includes specialized programs for accounts receivable financing, working capital, and commercial real estate acquisition.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <DollarSign className="w-5 h-5 text-teal-primary mr-3 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Minimum Requirements</div>
                    <div className="text-gray-600">$500K+ annual revenue, 6+ months in business</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-teal-primary mr-3 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Fast Processing</div>
                    <div className="text-gray-600">2-5 days funding for qualified applications</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="w-5 h-5 text-teal-primary mr-3 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Competitive Terms</div>
                    <div className="text-gray-600">Industry-leading rates and flexible repayment</div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={scrollToQualification}
                className="bg-teal-primary hover:bg-teal-dark text-lg px-8 py-3"
              >
                Get Pre-Qualified Now
              </Button>
            </div>
            <div className="bg-gray-50 p-8 lg:p-12 flex items-center justify-center">
              <img 
                src={arFinancingImage} 
                alt="AR Financing Professional Overview"
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-teal-primary to-teal-dark rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Secure Your Financing?</h3>
          <p className="text-xl mb-8 text-teal-pale">
            Professional consultation and pre-qualification available within 24 hours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={scrollToQualification}
              className="bg-white text-teal-primary hover:bg-gray-100 font-semibold px-8 py-3 text-lg"
            >
              Start Application
            </Button>
            <Button 
              onClick={() => sendEmail('Professional Consultation Request')}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-teal-primary font-semibold px-8 py-3 text-lg"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}