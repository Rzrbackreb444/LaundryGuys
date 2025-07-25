import { Shield, ExternalLink, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransparencyDisclosure() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="w-16 h-16 text-teal-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Transparency</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            As a consultant, I believe in complete honesty about how I earn income from helping you access financing.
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
                I earn a performance-based commission when your business financing application funds through ROK Financial's partner network.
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
                I earn a commission when your personal credit startup funding application funds through Preferred Funding Group.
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
                I earn commissions on both equipment sales and financing when you purchase through AAdvantage Laundry Systems.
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
          <h3 className="text-2xl font-bold text-gray-900 mb-4">My Commitment to You</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">No Hidden Fees</h4>
              <p className="text-gray-700">You never pay me directly. My compensation comes only from successful deals with my partner lenders.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Best Fit Matching</h4>
              <p className="text-gray-700">I recommend the financing option that best fits your situation, not the one that pays me the most.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Complete Disclosure</h4>
              <p className="text-gray-700">I tell you exactly which partners I work with and how I'm compensated for successful referrals.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Your Success First</h4>
              <p className="text-gray-700">My reputation depends on helping you succeed. I only earn when you get funded at terms that work for your business.</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            <strong>Bottom Line:</strong> I'm a stroke survivor who spent 2.5 years in a wheelchair building back my life. 
            I understand struggle, and I believe access to capital can transform lives. I earn commissions when I successfully 
            connect you with funding, but my goal is your success—because that's what builds lasting business relationships.
          </p>
        </div>
      </div>
    </section>
  );
}