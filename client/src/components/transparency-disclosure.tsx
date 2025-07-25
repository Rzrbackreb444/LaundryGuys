import { Shield, ExternalLink, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransparencyDisclosure() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="w-16 h-16 text-teal-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Trusted Partners</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We work with established financing partners to provide you with the best funding solutions for your business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-teal-primary">
                <DollarSign className="w-6 h-6 mr-2" />
                ROK Financial Network
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Comprehensive business financing solutions through an extensive network of commercial lenders and financial institutions.
              </p>
              <div className="bg-teal-light p-3 rounded">
                <p className="text-sm text-teal-dark font-medium">
                  Best For: Established businesses with revenue and credit history
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-teal-primary">
                <DollarSign className="w-6 h-6 mr-2" />
                Preferred Funding Group
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Personal credit financing solutions designed specifically for startup entrepreneurs and new business ventures.
              </p>
              <div className="bg-teal-light p-3 rounded">
                <p className="text-sm text-teal-dark font-medium">
                  Best For: Startup laundromats using personal credit (no business history required)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-teal-primary">
                <DollarSign className="w-6 h-6 mr-2" />
                AAdvantage Laundry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Premium Made in USA commercial laundry equipment with integrated financing solutions for complete buildouts.
              </p>
              <div className="bg-teal-light p-3 rounded">
                <p className="text-sm text-teal-dark font-medium">
                  Best For: Complete laundromat buildouts with Made in USA equipment
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-lg p-8 shadow-lg border-l-4 border-teal-primary">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Professional Standards</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">No Upfront Costs</h4>
              <p className="text-gray-700">Our consultation services are provided at no cost to you. We're compensated by our lending partners upon successful funding.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Optimal Matching</h4>
              <p className="text-gray-700">We analyze your specific situation to recommend the financing solution that best aligns with your business needs and qualifications.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Established Network</h4>
              <p className="text-gray-700">We maintain relationships with multiple financing partners to ensure you have access to competitive options and terms.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Success-Driven Approach</h4>
              <p className="text-gray-700">Our business model aligns with your success. We focus on securing funding that supports your long-term business growth.</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            <strong>Our Mission:</strong> Having overcome significant personal challenges including stroke recovery, 
            we understand the importance of accessing capital to build and grow successful businesses. Our expertise 
            in commercial laundry financing comes from decades of industry experience and a commitment to helping 
            entrepreneurs achieve their goals through strategic financial partnerships.
          </p>
        </div>
      </div>
    </section>
  );
}