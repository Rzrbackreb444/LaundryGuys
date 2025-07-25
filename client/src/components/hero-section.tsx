import { Button } from "@/components/ui/button";
import { Phone, Calculator, Star, Zap } from "lucide-react";
import modernLaundromatImg from "@assets/the laundromat modern design_1753409385390.png";

export default function HeroSection() {
  const scrollToQualification = () => {
    document.getElementById('qualification')?.scrollIntoView({ behavior: 'smooth' });
  };

  const callPhone = () => {
    window.location.href = 'tel:+14798834314';
  };

  return (
    <>
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-teal-primary rounded-full flex items-center justify-center">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900 leading-none">
                    The Laundromat Financial Group
                  </div>
                  <div className="text-sm text-teal-primary font-medium">
                    Professional Commercial Financing Consultants
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-700 hover:text-teal-primary transition-colors"
              >
                Services
              </button>
              <button 
                onClick={scrollToQualification}
                className="text-gray-700 hover:text-teal-primary transition-colors"
              >
                Qualify Now
              </button>
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-700 hover:text-teal-primary transition-colors"
              >
                About
              </button>
              <Button onClick={scrollToQualification} className="bg-teal-primary hover:bg-teal-dark">
                Get Started
              </Button>
            </div>
            <button 
              onClick={scrollToQualification}
              className="md:hidden bg-teal-primary text-white px-4 py-2 rounded"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Modern Laundromat Background */}
      <section className="relative min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.85), rgba(13, 148, 136, 0.85)), url(${modernLaundromatImg})`
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="mb-8">
            <span className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full border border-white/30">
              <Star className="w-4 h-4 text-yellow-300 mr-2" />
              Industry Leaders • Proven Track Record • Professional Excellence
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Commercial Laundry<br />
            <span className="text-yellow-300">Financing Experts</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Strategic financing solutions that leverage established partnerships and decades of industry expertise to transform laundromat opportunities into profitable enterprises.
          </p>
          
          {/* Hero Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-teal-pale">$20K - $5M</div>
              <div className="text-sm text-white/90">Funding Range</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-teal-pale">24 Hours</div>
              <div className="text-sm text-white/90">Approval Time</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-teal-pale">No Minimum</div>
              <div className="text-sm text-white/90">Credit Score</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToQualification}
              className="bg-white text-teal-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-lg"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Calculate Your Financing
            </Button>
            <Button 
              onClick={() => window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=Consultation Request'}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-teal-primary px-8 py-4 text-lg font-semibold"
            >
              <Phone className="w-5 h-5 mr-2" />
              Email Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
            <div className="trust-indicator">
              <div className="text-2xl font-bold text-teal-primary">A+ Rating</div>
              <div className="text-sm text-gray-600">Better Business Bureau</div>
            </div>
            <div className="trust-indicator">
              <div className="text-2xl font-bold text-teal-primary">65,000+</div>
              <div className="text-sm text-gray-600">Industry Professionals</div>
            </div>
            <div className="trust-indicator">
              <div className="text-2xl font-bold text-teal-primary">$25K - $5M</div>
              <div className="text-sm text-gray-600">Funding Solutions</div>
            </div>
            <div className="trust-indicator">
              <div className="text-2xl font-bold text-teal-primary">Decades</div>
              <div className="text-sm text-gray-600">Industry Experience</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
