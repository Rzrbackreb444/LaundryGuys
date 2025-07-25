import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function SEOHead({ 
  title, 
  description, 
  keywords = "laundromat, commercial financing, equipment, business analysis, location analysis", 
  image = "/og-default.jpg",
  url = "https://laundryguys.net",
  type = "website"
}: SEOHeadProps) {
  const fullTitle = title.includes("LaundryGuys") ? title : `${title} | LaundryGuys - Professional Laundromat Success Platform`;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="LaundryGuys" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <meta name="author" content="Nicholas Kremers, LaundryGuys" />
      <meta name="language" content="en-US" />
      <meta name="geo.region" content="US" />
      <meta name="geo.placename" content="United States" />
      
      {/* Business Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "LaundryGuys",
          "description": description,
          "url": url,
          "logo": "https://laundryguys.net/logo.png",
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "areaServed": "US",
            "availableLanguage": "en"
          },
          "sameAs": [
            "https://funding.laundryguys.net",
            "https://equipment.laundryguys.net",
            "https://ai.laundryguys.net"
          ]
        })}
      </script>
    </Helmet>
  );
}