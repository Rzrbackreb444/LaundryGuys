import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface ServicePageHeaderProps {
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  backLink?: string;
  externalLink?: {
    url: string;
    text: string;
  };
}

export default function ServicePageHeader({ 
  title, 
  subtitle, 
  description, 
  badge, 
  backLink = "/professional-services",
  externalLink 
}: ServicePageHeaderProps) {
  return (
    <section className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href={backLink}>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Professional Services
            </Button>
          </Link>
        </div>

        {/* Header Content */}
        <div className="text-center mb-16">
          {badge && (
            <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
              {badge}
            </Badge>
          )}
          <h1 className="text-5xl font-bold text-white mb-6">
            {title}
          </h1>
          <p className="text-2xl text-blue-400 mb-4 font-semibold">
            {subtitle}
          </p>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            {description}
          </p>
          
          {externalLink && (
            <div className="mt-8">
              <Button 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => window.open(externalLink.url, '_blank')}
              >
                {externalLink.text}
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}