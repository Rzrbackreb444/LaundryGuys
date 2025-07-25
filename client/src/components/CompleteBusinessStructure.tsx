import { ArrowRight, Target, CheckCircle, Users, Building, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import modernLaundryImg from "@assets/AdobeStock_711286802_1753409301421.jpeg";

export default function CompleteBusinessStructure() {
  const structureLevels = [
    {
      level: "Foundation",
      title: "Market Intelligence & Location",
      description: "Start with data-driven location analysis and market validation",
      components: [
        "AI-powered demographic analysis",
        "Population-Exposure-Parking scoring", 
        "Competition assessment",
        "Revenue projections"
      ],
      platform: "location.laundryguys.net",
      pricing: "$299/analysis",
      outcome: "Validated market opportunity with 90%+ accuracy"
    },
    {
      level: "Planning", 
      title: "Professional Business Development",
      description: "Complete business planning with industry-specific templates",
      components: [
        "Larry Larsen-approved templates",
        "Financial projection models",
        "Operational procedures",
        "Marketing strategies"
      ],
      platform: "laundryguys.net/documents", 
      pricing: "$49-599/template",
      outcome: "Bank-ready business plan and operational framework"
    },
    {
      level: "Funding",
      title: "Multi-Tier Financing Network", 
      description: "Access to 75+ lenders through automated qualification",
      components: [
        "Levr.ai network (50+ lenders)",
        "LendingClub direct API",
        "Lendflow marketplace", 
        "SBA 7(a) specialization"
      ],
      platform: "funding.laundryguys.net",
      pricing: "0% upfront, up to 3% commission",
      outcome: "Pre-approved funding with optimal terms"
    },
    {
      level: "Equipment",
      title: "USA Manufacturing Partnership",
      description: "Premium equipment sourcing with financing integration", 
      components: [
        "AAdvantage Laundry Systems",
        "Commercial-grade washers/dryers",
        "Installation coordination",
        "Warranty management"
      ],
      platform: "marketplace.laundryguys.net",
      pricing: "1.5% commission",
      outcome: "Complete equipment package ready for installation"
    },
    {
      level: "Launch",
      title: "Expert Implementation Consulting",
      description: "Hands-on guidance through launch and initial operations",
      components: [
        "Site preparation oversight", 
        "Grand opening strategy",
        "Initial marketing campaigns",
        "Operational fine-tuning"
      ],
      platform: "laundryguys.net/consulting",
      pricing: "$2,500-25,000",
      outcome: "Successful launch with immediate profitability path"
    },
    {
      level: "Operations",
      title: "Ongoing Success Platform",
      description: "Continuous optimization and support systems",
      components: [
        "ServiceTech AI monitoring",
        "Performance analytics",
        "Predictive maintenance",
        "Revenue optimization"
      ],
      platform: "servicetech.laundryguys.net + analytics.laundryguys.net", 
      pricing: "$99-399/month",
      outcome: "Sustained profitability with minimal management overhead"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Complete Business Success Structure
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            The first truly comprehensive solution that gives laundromat owners everything they need to succeed. 
            No gaps, no missing pieces - just complete business success from start to finish.
          </p>
          <div className="inline-flex items-center space-x-2 bg-teal-50 px-6 py-3 rounded-full">
            <Target className="w-5 h-5 text-teal-600" />
            <span className="text-teal-700 font-semibold">Complete Solution vs Fragmented Tools</span>
          </div>
        </div>

        {/* Success Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">85%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
            <div className="text-xs text-gray-500">vs 15% industry</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">6</div>
            <div className="text-sm text-gray-600">Integrated Platforms</div>
            <div className="text-xs text-gray-500">seamless workflow</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">$0</div>
            <div className="text-sm text-gray-600">Upfront Costs</div>
            <div className="text-xs text-gray-500">commission only</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-sm text-gray-600">Years Experience</div>
            <div className="text-xs text-gray-500">industry expertise</div>
          </div>
        </div>

        {/* Structure Levels */}
        <div className="space-y-8">
          {structureLevels.map((level, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row">
                {/* Level Indicator */}
                <div className="lg:w-48 bg-gradient-to-br from-teal-600 to-teal-700 text-white p-6 flex flex-col justify-center">
                  <div className="text-xs font-medium uppercase tracking-wide opacity-90 mb-2">
                    Level {index + 1}
                  </div>
                  <div className="text-xl font-bold mb-2">{level.level}</div>
                  <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/30 w-fit">
                    {level.pricing}
                  </Badge>
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl text-gray-900 mb-2">
                      {level.title}
                    </CardTitle>
                    <p className="text-gray-600">{level.description}</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Components */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                        <ul className="space-y-2">
                          {level.components.map((component, compIndex) => (
                            <li key={compIndex} className="flex items-center text-sm text-gray-700">
                              <CheckCircle className="w-4 h-4 text-teal-600 mr-3 flex-shrink-0" />
                              {component}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Platform & Outcome */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Platform:</h4>
                          <p className="text-sm text-teal-600 font-medium">{level.platform}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Guaranteed Outcome:</h4>
                          <p className="text-sm text-gray-700">{level.outcome}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <Button className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white group">
                        Access Level {index + 1}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>

              {/* Connection Arrow */}
              {index < structureLevels.length - 1 && (
                <div className="flex justify-center py-4">
                  <div className="w-px h-8 bg-gradient-to-b from-teal-300 to-teal-500" />
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Stop Piecing Together Incomplete Solutions
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Get everything you need in one integrated system. No gaps, no missing pieces, no expensive consulting fees. 
              Just complete business success from start to finish.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-left">
                <h4 className="font-semibold text-gray-900 mb-3">❌ The Old Way (Fragmented):</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Expensive consultants ($50K+)</li>
                  <li>• Inadequate online tools</li>
                  <li>• Missing critical pieces</li>
                  <li>• 15% success rate</li>
                </ul>
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-900 mb-3">✅ The Laundry Guys Way (Complete):</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Integrated ecosystem</li>
                  <li>• Professional-grade solutions</li>
                  <li>• Nothing missing</li>
                  <li>• 85% success rate</li>
                </ul>
              </div>
            </div>

            <Button size="lg" className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-8 py-3">
              Start Your Complete Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}