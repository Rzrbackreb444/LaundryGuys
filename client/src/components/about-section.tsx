import { Button } from "@/components/ui/button";
import { Star, Users, Handshake, Award, Phone, Mail } from "lucide-react";
import nickImage from "@assets/Nick_1753417952693.jpg";
import modernLaundryBg from "@assets/big dexter laundromat_1753409319243.jpg";

export default function AboutSection() {
  const callPhone = () => {
    window.location.href = 'tel:+14798834314';
  };

  const sendEmail = () => {
    window.location.href = 'mailto:thelaundromatfinancialgroupfb@gmail.com';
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
            <h3 className="text-2xl font-semibold text-teal-primary mb-4">Commercial Financing Specialist</h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              On December 3, 2018, at age 36, I suffered a massive hemorrhagic stroke requiring a craniotomy and 50 staples. Doctors said I might never walk again. I spent 2.5 years in a wheelchair, watched my son Nicholas Jr. be born from that wheelchair, and decided to fight for the quality life he deserved. Today, I can jog and am building multiple businesses to secure my family's future.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              My journey from stroke survivor on food stamps to entrepreneur has taught me that access to capital can transform lives. Through The Laundromat Financial Group, I connect laundromat owners with established financing partners including ROK Financial, Preferred Funding Group, and AAdvantage Laundry Systems. My goal is simple: help you access the capital that turns your laundromat dreams into profitable reality through professional consultation and industry expertise.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-500 mr-3" />
                <span className="text-gray-700">Massive Stroke Survivor - Wheelchair to Entrepreneur</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">65,000+ Facebook Community Leader</span>
              </div>
              <div className="flex items-center">
                <Handshake className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">Professional Financing Consultant</span>
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 text-teal-primary mr-3" />
                <span className="text-gray-700">ROK Financial • Preferred Funding • AAdvantage Partner</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-teal-light rounded-lg">
                <div className="text-2xl font-bold text-teal-dark">$12B+</div>
                <div className="text-sm text-gray-600">Network Funding</div>
              </div>
              <div className="text-center p-4 bg-teal-light rounded-lg">
                <div className="text-2xl font-bold text-teal-dark">24 Hours</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={callPhone}
                className="bg-teal-primary hover:bg-teal-dark font-semibold"
              >
                <Phone className="w-4 h-4 mr-2" />
                (479) 883-4314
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
                <Mail className="w-4 h-4 mr-2" />
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
