import { Button } from "@/components/ui/button";
import { Star, Users, Handshake, Award, Phone, Mail } from "lucide-react";
import nickImage from "@assets/Nick_1753417952693.jpg";
import modernLaundryBg from "@assets/big dexter laundromat_1753409319243.jpg";

export default function AboutSection() {
  const sendEmail = () => {
    window.location.href = 'mailto:thelaundromatfb@gmail.com?subject=Financing Consultation';
  };

  return (
    <section id="about" className="py-20 relative">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)), url(${modernLaundryBg})`
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={nickImage} 
              alt="Nicholas Kremers - Commercial Loan Consultant" 
              className="rounded-2xl shadow-xl w-full max-w-md mx-auto lg:mx-0"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Nicholas Kremers</h2>
            <h3 className="text-2xl font-semibold text-teal-primary mb-4">Principal Commercial Financing Consultant</h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Drawing from decades of commercial laundry industry experience and resilient leadership through adversity, I specialize in securing capital for laundromat acquisitions, startup ventures, and equipment financing. My expertise spans startup funding utilizing personal credit, business acquisitions, and strategic growth capital solutions.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Through established partnerships with premier financing institutions including ROK Financial, National Business Capital, and specialized acquisition lenders, we deliver comprehensive funding solutions. Our network provides access to startup capital from $25K-$500K using personal credit, SBA acquisition loans up to $5M, and equipment financing for complete laundromat buildouts.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-500 mr-3" />
                <span className="text-gray-700">Startup Funding Specialist - Personal Credit Solutions</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">65,000+ Industry Professional Network</span>
              </div>
              <div className="flex items-center">
                <Handshake className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">Business Acquisition & SBA Loan Expert</span>
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">Equipment Financing & Commercial Loans</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-teal-light rounded-lg">
                <div className="text-xl font-bold text-teal-dark">$25K-$500K</div>
                <div className="text-xs text-gray-600">Startup Capital</div>
              </div>
              <div className="text-center p-4 bg-teal-light rounded-lg">
                <div className="text-xl font-bold text-teal-dark">Up to $5M</div>
                <div className="text-xs text-gray-600">Acquisitions</div>
              </div>
              <div className="text-center p-4 bg-teal-light rounded-lg">
                <div className="text-xl font-bold text-teal-dark">24 Hours</div>
                <div className="text-xs text-gray-600">Response</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={sendEmail}
                className="bg-teal-primary hover:bg-teal-dark font-semibold"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact for Consultation
              </Button>
              <Button 
                onClick={() => {
                  const qualificationSection = document.getElementById('qualification');
                  if (qualificationSection) {
                    qualificationSection.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    sendEmail();
                  }
                }}
                variant="outline"
                className="border-2 border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white font-semibold"
              >
                <Award className="w-4 h-4 mr-2" />
                Get Pre-Qualified
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
