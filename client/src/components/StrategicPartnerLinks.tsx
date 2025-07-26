import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, DollarSign, Wrench, ArrowRight, CheckCircle } from "lucide-react";

interface StrategicPartnerLinksProps {
  variant?: "hero" | "sidebar" | "footer" | "inline";
  className?: string;
}

export default function StrategicPartnerLinks({ variant = "inline", className = "" }: StrategicPartnerLinksProps) {
  const partnerLinks = [
    {
      name: "AAdvantage Laundry Equipment",
      url: "https://go.laundry.equipment/laundromat-fb-group-aadvantage-laundry?fbclid=IwY2xjawLLP8BleHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q",
      description: "Premium commercial laundry equipment with financing options",
      icon: Star,
      color: "blue",
      category: "Equipment",
      benefits: ["USA Made", "Financing Available", "Expert Support"]
    },
    {
      name: "ATM Depot Laundromat Solutions", 
      url: "https://atmdepot.com/laundromat/?fbclid=IwY2xjawLLTd1leHRuA2FlbQIxMABicmlkETF1VW1taGZaV051M0JWODNkAR5QCEhZz33mlS6TBQu7yoUErBTsOfd-T3ELcGqgaPBqYQbnxdgakR0DeXxJjA_aem_zHpZDphH7ErGrN_a4hin4Q",
      description: "Complete ATM solutions designed specifically for laundromats",
      icon: DollarSign,
      color: "green", 
      category: "ATM Services",
      benefits: ["Revenue Boost", "Customer Convenience", "Easy Installation"]
    }
  ];

  if (variant === "hero") {
    return (
      <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
        {partnerLinks.map((partner) => (
          <Button
            key={partner.name}
            size="lg"
            variant="outline"
            className={`w-full sm:w-auto border-${partner.color}-600 text-${partner.color}-600 hover:bg-${partner.color}-50`}
            onClick={() => window.open(partner.url, '_blank')}
          >
            <partner.icon className="mr-2 h-4 w-4" />
            {partner.category}
          </Button>
        ))}
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className={`space-y-4 ${className}`}>
        <h3 className="text-lg font-semibold text-white mb-4">Trusted Partners</h3>
        {partnerLinks.map((partner) => (
          <Card key={partner.name} className="bg-slate-800/50 border-slate-700/50 hover:border-amber-500/50 transition-all cursor-pointer"
                onClick={() => window.open(partner.url, '_blank')}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <partner.icon className={`h-5 w-5 text-${partner.color}-400`} />
                <CardTitle className="text-white text-sm">{partner.category}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-slate-300 text-xs mb-2">{partner.description}</p>
              <div className="flex flex-wrap gap-1">
                {partner.benefits.map((benefit, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs bg-slate-700/50 text-slate-300">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}>
        {partnerLinks.map((partner) => (
          <div key={partner.name} className="text-center">
            <Button
              className={`w-full bg-${partner.color}-600 hover:bg-${partner.color}-700 mb-2`}
              onClick={() => window.open(partner.url, '_blank')}
            >
              <partner.icon className="mr-2 h-4 w-4" />
              {partner.category}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-slate-400">{partner.description}</p>
          </div>
        ))}
      </div>
    );
  }

  // Default inline variant
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {partnerLinks.map((partner) => (
        <Button
          key={partner.name}
          variant="outline"
          size="sm"
          className={`border-${partner.color}-600 text-${partner.color}-600 hover:bg-${partner.color}-50`}
          onClick={() => window.open(partner.url, '_blank')}
        >
          <partner.icon className="mr-2 h-4 w-4" />
          {partner.category}
        </Button>
      ))}
    </div>
  );
}