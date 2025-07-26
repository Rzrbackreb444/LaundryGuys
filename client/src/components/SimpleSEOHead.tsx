import { Helmet } from "react-helmet-async";

interface SimpleSEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
}

export default function SimpleSEOHead({ 
  title, 
  description, 
  keywords = "laundromat, commercial laundry, equipment financing, business consulting",
  image = "/api/placeholder/1200/630"
}: SimpleSEOHeadProps) {
  const siteName = "Laundry Guys - Premium Laundromat Business Platform";
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://laundryguys.net';
  
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteName} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={siteUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="Nicholas Kremers, The Laundromat Financial Group" />
      <link rel="canonical" href={siteUrl} />
    </Helmet>
  );
}