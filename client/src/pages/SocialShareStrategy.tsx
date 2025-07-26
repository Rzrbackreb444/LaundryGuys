import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Share2, DollarSign, Zap, Users, Target } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import SimpleSEOHead from "@/components/SimpleSEOHead";

export default function SocialShareStrategy() {
  const [copiedText, setCopiedText] = useState<string>("");
  const { toast } = useToast();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    toast({
      title: "Copied!",
      description: `${type} post copied to clipboard`,
    });
    setTimeout(() => setCopiedText(""), 2000);
  };

  // Direct funding posts
  const fundingPosts = {
    facebook: `🚨 LAUNDROMAT OWNERS: Need Funding? 💰

⚡ Get INSTANT pre-qualification for $50K-$2.5M
✅ 24-48 hour approvals through our lender network
✅ Equipment financing, working capital, acquisitions
✅ 25+ years industry expertise

Skip the bank rejections. Get funded fast.

👉 Free consultation: https://your-domain.replit.app/consulting-marketplace

#LaundryBusiness #CommercialFinancing #SmallBusiness`,

    linkedin: `Laundromat owners: Struggling with traditional bank financing? 

Our multi-tier lending network has helped secure $50K-$2.5M for equipment purchases, working capital, and business acquisitions.

✓ 24-48 hour pre-qualification
✓ Levr, LendingClub, Lendflow partnerships
✓ 25+ years industry expertise

Ready to expand? Let's connect: https://your-domain.replit.app/consulting-marketplace

#CommercialFinancing #LaundryBusiness #BusinessGrowth`,

    twitter: `🧺 Laundromat owners: Need funding fast?

⚡ $50K-$2.5M available
⚡ 24-48hr approvals
⚡ Equipment + working capital

Skip bank rejections → https://your-domain.replit.app/consulting-marketplace

#LaundryFinancing #SmallBiz`
  };

  // Complete platform posts
  const platformPosts = {
    facebook: `🚀 GAME-CHANGER for Laundromat Industry! 

Just discovered the most comprehensive laundromat platform ever built:

🔍 AI Location Analysis - Predict profitability before you invest
💡 Digital Service Tech - Instant equipment diagnostics 
💰 Complete Financing Solutions - Multiple lender network
🏪 Equipment Marketplace - Buy/sell with escrow protection
📊 Market Intelligence - Real demographic analysis
🎯 Business Templates - Professional grade documents

This isn't just software - it's your complete business partner.

Check it out: https://your-domain.replit.app

#LaundryBusiness #AI #SmallBusiness #Entrepreneurship`,

    linkedin: `Revolutionary platform transforming the laundromat industry.

Key features:
• AI-powered location analysis with 47-point risk assessment
• Digital service technician for instant diagnostics
• Multi-tier financing network ($50K-$2.5M capacity)
• Professional equipment marketplace with escrow
• Comprehensive business intelligence and templates

Built by industry veterans with 25+ years experience. This represents the future of laundromat business management.

Explore the platform: https://your-domain.replit.app

#LaundryIndustry #BusinessIntelligence #CommercialReal Estate #AI`,

    twitter: `🧺 The future of laundromat business is here

✨ AI location analysis
✨ Instant equipment diagnostics  
✨ Multi-lender financing network
✨ Professional marketplace
✨ Complete business intelligence

This changes everything → https://your-domain.replit.app

#LaundryTech #AI #SmallBiz`
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <SimpleSEOHead 
        title="Social Share Strategy - Dual Audience Targeting | Laundry Guys"
        description="Strategic social media posts for funding-focused and complete platform promotion"
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Social Share Strategy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Dual approach: Direct funding vs Complete platform showcase
          </p>
        </div>

        {/* Strategy Overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="border-green-200 dark:border-green-800">
            <CardHeader>
              <CardTitle className="text-green-700 dark:text-green-400 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Direct Funding Approach
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Targets business owners with immediate funding needs. Drives directly to consultation and financing services.
              </p>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Higher Conversion Rate
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-blue-400 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Complete Platform Showcase
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Showcases full ecosystem value. Builds brand authority and attracts diverse audience segments.
              </p>
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                Brand Building + Lead Generation
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Direct Funding Posts */}
        <Card className="mb-8 border-green-200 dark:border-green-800">
          <CardHeader>
            <CardTitle className="text-2xl text-green-700 dark:text-green-400 flex items-center gap-2">
              <Target className="h-6 w-6" />
              Direct Funding Posts
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Focus on immediate funding solutions - drives to consultation page
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(fundingPosts).map(([platform, content]) => (
                <div key={platform} className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-lg capitalize flex items-center gap-2">
                      <Share2 className="h-4 w-4" />
                      {platform}
                    </h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(content, `${platform} funding`)}
                      className="flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      {copiedText === `${platform} funding` ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-3 rounded border whitespace-pre-line font-mono text-sm">
                    {content}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Complete Platform Posts */}
        <Card className="mb-8 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-2xl text-blue-700 dark:text-blue-400 flex items-center gap-2">
              <Users className="h-6 w-6" />
              Complete Platform Posts
            </CardTitle>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Showcase full ecosystem value - drives to main platform
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(platformPosts).map(([platform, content]) => (
                <div key={platform} className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-lg capitalize flex items-center gap-2">
                      <Share2 className="h-4 w-4" />
                      {platform}
                    </h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(content, `${platform} platform`)}
                      className="flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      {copiedText === `${platform} platform` ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-3 rounded border whitespace-pre-line font-mono text-sm">
                    {content}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Implementation Strategy */}
        <Card className="border-yellow-200 dark:border-yellow-800">
          <CardHeader>
            <CardTitle className="text-yellow-700 dark:text-yellow-400">
              Implementation Strategy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-green-700 dark:text-green-400">
                  Funding-Focused Distribution
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Post in laundromat business groups</li>
                  <li>• Target entrepreneurs seeking capital</li>
                  <li>• Use in direct messages to prospects</li>
                  <li>• Share during financing consultations</li>
                  <li>• Post during business acquisition discussions</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-blue-700 dark:text-blue-400">
                  Platform Showcase Distribution
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Post in general business communities</li>
                  <li>• Share with industry professionals</li>
                  <li>• Use for brand building campaigns</li>
                  <li>• Share during networking events</li>
                  <li>• Use for partnership discussions</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
              <h3 className="font-semibold text-yellow-800 dark:text-yellow-400 mb-2">
                Pro Tip: Audience Segmentation
              </h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Use funding posts for immediate prospects who need capital. Use platform posts for industry networking, 
                brand building, and attracting diverse customer segments including equipment buyers, real estate investors, 
                and service providers.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}