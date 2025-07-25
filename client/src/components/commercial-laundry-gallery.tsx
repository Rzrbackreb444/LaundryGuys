import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Users, TrendingUp, Building } from "lucide-react";
import modernLaundromatImg from "@assets/the laundromat modern design_1753409385390.png";
import modernLaundromatImg2 from "@assets/the laundromat modern design_1753409398017.png";
import bigDexterImg from "@assets/big dexter laundromat_1753409319243.jpg";
import dexterCornerImg from "@assets/dexter laundromat corner shot_1753409335579.jpg";
import dexterStockImg from "@assets/Dexter Laundromat Stock photo_1753409350432.jpg";
import laundromatImg from "@assets/laundromat image_1753409499457.png";
import commercialLaundryImg1 from "@assets/AdobeStock_824530835_1753409312356.jpeg";
import commercialLaundryImg2 from "@assets/AdobeStock_711286802_1753409301421.jpeg";
import commercialLaundryImg3 from "@assets/AdobeStock_790549884_1753409307807.jpeg";
import commercialLaundryImg4 from "@assets/AdobeStock_641331151_1753409473385.jpeg";
import commercialLaundryImg5 from "@assets/AdobeStock_507641449_1753409325547.jpeg";
import commercialLaundryImg6 from "@assets/AdobeStock_328444813_1753409408488.jpeg";

export default function CommercialLaundryGallery() {
  const scrollToQualification = () => {
    document.getElementById('qualification')?.scrollIntoView({ behavior: 'smooth' });
  };

  const laundryImages = [
    {
      src: commercialLaundryImg1,
      title: "Modern Commercial Laundromat",
      description: "State-of-the-art facility with premium equipment financing available"
    },
    {
      src: bigDexterImg,
      title: "Large-Scale Dexter Operation",
      description: "High-capacity commercial laundry with full equipment partnership support"
    },
    {
      src: commercialLaundryImg2,
      title: "Professional Laundry Facility",
      description: "Clean, efficient commercial operation ready for expansion financing"
    },
    {
      src: dexterCornerImg,
      title: "Dexter Equipment Installation",
      description: "Premium American-made equipment with integrated financing solutions"
    },
    {
      src: commercialLaundryImg3,
      title: "High-Volume Commercial Space",
      description: "Multi-machine setup perfect for working capital expansion"
    },
    {
      src: modernLaundromatImg,
      title: "Contemporary Laundromat Design",
      description: "Modern facilities requiring specialized commercial financing expertise"
    }
  ];

  const industryStats = [
    {
      icon: Building,
      stat: "65,000+",
      label: "Industry Professionals Served",
      color: "bg-teal-primary"
    },
    {
      icon: TrendingUp,
      stat: "$12B+",
      label: "Network Funding Available",
      color: "bg-blue-600"
    },
    {
      icon: Star,
      stat: "A+ Rating",
      label: "BBB Accredited Business",
      color: "bg-yellow-500"
    },
    {
      icon: Users,
      stat: "10+ Years",
      label: "Commercial Laundry Experience",
      color: "bg-green-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Commercial Laundry Expertise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized financing solutions for real commercial laundry operations across all industry segments
          </p>
        </div>

        {/* Industry Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {industryStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.stat}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Commercial Laundry Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {laundryImages.map((image, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative">
                <img 
                  src={image.src} 
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button 
                    onClick={scrollToQualification}
                    className="bg-teal-primary hover:bg-teal-dark font-semibold"
                  >
                    Get Financing Quote
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{image.title}</h3>
                <p className="text-gray-600 text-sm">{image.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8 border border-teal-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Finance Your Commercial Laundry Operation?
          </h3>
          <p className="text-lg text-gray-700 mb-6">
            Get expert consultation on financing solutions tailored specifically for your laundromat business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={scrollToQualification}
              className="bg-teal-primary hover:bg-teal-dark font-semibold text-lg px-8 py-3"
            >
              Start Qualification Now
            </Button>
            <Button 
              onClick={() => window.location.href = 'tel:+14798834314'}
              variant="outline"
              className="border-2 border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white font-semibold text-lg px-8 py-3"
            >
              Call (479) 883-4314
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}