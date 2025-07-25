import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Star, Flag, Wrench, Clock, DollarSign } from "lucide-react";
import aadvantageImg from "@assets/Aadvantage Marketing Material_1753409816674.jpg";
import tlfgLogo from "@assets/transparent logo tlfg_1753417899708.png";
import commercialLaundryBg from "@assets/AdobeStock_507641449_1753409325547.jpeg";

export default function EquipmentSection() {
  const openAAdvantageContact = () => {
    // Scroll to contact section for equipment consultation
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      
      // Add visual highlight to the section
      setTimeout(() => {
        contactSection.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.3)';
        setTimeout(() => {
          contactSection.style.boxShadow = '';
        }, 2000);
      }, 500);
    } else {
      // Fallback to phone contact
      window.location.href = 'tel:+14798834314';
    }
  };

  const benefits = [
    "Parts in Stock - No Overseas Wait Times",
    "No Tariff Hikes on Equipment",
    "Built in the USA Quality",
    "AAdvantage Partnership Advantage",
    "Dexter Laundry Equipment Access",
    "Integrated Equipment + Financing Solutions"
  ];

  const equipmentTypes = [
    "Commercial Washers",
    "Commercial Dryers", 
    "Card Systems & Payment Solutions",
    "Laundry Equipment Packages",
    "Replacement Parts & Service",
    "Installation & Maintenance"
  ];

  return (
    <section id="equipment" className="py-20 relative">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.93), rgba(255, 255, 255, 0.93)), url(${commercialLaundryBg})`
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Equipment Partnership</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional equipment solutions through our AAdvantage Laundry Systems partnership
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Equipment Benefits Card */}
          <Card className="program-card shadow-xl overflow-hidden">
            <div 
              className="h-64 bg-cover bg-center relative"
              style={{
                backgroundImage: `url(${aadvantageImg})`
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-red-600 text-white border-0 flex items-center">
                  <Flag className="w-4 h-4 mr-1" />
                  Made in USA
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold mb-2">AVOID DELAYS AND RISING COSTS</h3>
                <p className="text-lg">CHOOSE DEXTER, BUILT IN THE USA</p>
              </div>
            </div>

            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-6">
                <img 
                  src={tlfgLogo} 
                  alt="The Laundromat Financial Group Logo" 
                  className="h-12 object-contain"
                />
                <div className="mx-6">
                  <Star className="w-8 h-8 text-yellow-500" />
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">AAdvantage</div>
                  <div className="text-sm text-gray-600">Laundry Systems</div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Equipment Partnership Benefits</h4>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <Wrench className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                  <div className="text-xs font-medium text-blue-800">Parts in Stock</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <Flag className="w-6 h-6 text-green-600 mx-auto mb-1" />
                  <div className="text-xs font-medium text-green-800">Made in USA</div>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <Clock className="w-6 h-6 text-red-600 mx-auto mb-1" />
                  <div className="text-xs font-medium text-red-800">No Wait Times</div>
                </div>
              </div>

              <Button 
                onClick={openAAdvantageContact}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Get Equipment Quote + Financing
              </Button>
            </CardContent>
          </Card>

          {/* Equipment Types and Integration */}
          <div className="space-y-8">
            <Card className="program-card shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Wrench className="w-6 h-6 text-teal-primary mr-3" />
                  All Equipment Brands Financed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  We provide financing for all commercial laundry equipment brands and manufacturers.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {equipmentTypes.map((type, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-teal-primary mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{type}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-800">
                    <strong>Dexter Equipment Special:</strong> Direct financing partnership available for Dexter laundry equipment with expedited processing.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="program-card shadow-lg bg-teal-light">
              <CardContent className="p-6">
                <div className="text-center">
                  <DollarSign className="w-12 h-12 text-teal-primary mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-teal-dark mb-2">Complete Solutions</h4>
                  <p className="text-teal-dark mb-4">
                    Get both equipment and financing through one expert consultation
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center mb-4">
                    <div>
                      <div className="text-lg font-bold text-teal-primary">Equipment</div>
                      <div className="text-sm text-teal-dark">AAdvantage Partnership</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-teal-primary">Financing</div>
                      <div className="text-sm text-teal-dark">GoKapital Network</div>
                    </div>
                  </div>
                  <Button 
                    onClick={openAAdvantageContact}
                    className="bg-teal-primary hover:bg-teal-dark text-white font-semibold"
                  >
                    Schedule Equipment Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="bg-gradient-to-r from-red-50 to-blue-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center justify-center mb-4">
                <Flag className="w-8 h-8 text-red-600 mr-3" />
                <h4 className="text-xl font-bold text-gray-900">American-Made Advantage</h4>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">✓ No Delays</div>
                  <div className="text-sm text-gray-600">Parts Always Available</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">✓ No Tariffs</div>
                  <div className="text-sm text-gray-600">Made in USA Pricing</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">✓ Quality</div>
                  <div className="text-sm text-gray-600">Dexter Equipment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}