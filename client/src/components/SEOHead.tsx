import { Helmet } from 'react-helmet-async';
import { SEOMetadata } from '@shared/seoSchema';

interface SEOHeadProps {
  seo: Partial<SEOMetadata>;
  structuredData?: object;
  alternateUrls?: { hreflang: string; href: string }[];
}

export function SEOHead({ seo, structuredData, alternateUrls }: SEOHeadProps) {
  // Detect if we're on Replit development or production domain
  const isReplit = typeof window !== 'undefined' && window.location.hostname.includes('replit.app');
  const isDevelopment = typeof window !== 'undefined' && (window.location.hostname.includes('localhost') || window.location.hostname.includes('replit.app'));
  
  // High-ranking production metadata for laundryguys.net
  const productionDefaults = {
    title: 'Laundry Guys - #1 Laundromat Business Platform | FREE Equipment Listings',
    description: 'The world\'s largest laundromat business platform. FREE equipment & real estate listings. Expert consulting by Nicholas Kremers. AI location analysis. 65K+ community members.',
    keywords: 'laundromat business, commercial laundry equipment, laundromat for sale, Nicholas Kremers, coin laundry, commercial washing machines, laundry business opportunity, laundromat consulting, commercial real estate, business financing',
    ogImage: '/og-laundry-guys-premium.jpg'
  };
  
  // Development metadata for Replit
  const developmentDefaults = {
    title: 'Laundry Guys Platform - Development Build | Comprehensive Business Ecosystem',
    description: 'Development version of the complete laundromat business platform featuring FREE listings, escrow payments, expert consulting, and white-label marketplace technology.',
    keywords: 'laundromat platform development, marketplace technology, business ecosystem, white label platform, escrow payments, trust verification',
    ogImage: '/og-development-platform.jpg'
  };
  
  const defaults = isDevelopment ? developmentDefaults : productionDefaults;
  
  const {
    title = defaults.title,
    description = defaults.description,
    keywords = defaults.keywords,
    ogTitle,
    ogDescription,
    ogImage = defaults.ogImage,
    twitterCard = 'summary_large_image',
    canonicalUrl,
    robotsDirective = isDevelopment ? 'noindex,nofollow' : 'index,follow'
  } = seo;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={robotsDirective} />
      
      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={canonicalUrl || (typeof window !== 'undefined' ? window.location.href : '')} />
      <meta property="og:site_name" content={isDevelopment ? "Laundry Guys Platform (Dev)" : "Laundry Guys"} />
      <meta property="og:locale" content="en_US" />
      <meta property="fb:app_id" content="YOUR_FACEBOOK_APP_ID" />
      
      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@LaundryGuys" />
      <meta name="twitter:creator" content="@NicholasKremers" />
      <meta name="twitter:domain" content={isDevelopment ? "replit.app" : "laundryguys.net"} />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="Nicholas Kremers, The Laundromat Financial Group" />
      <meta name="theme-color" content="#14b8a6" />
      <meta name="msapplication-TileColor" content="#14b8a6" />
      <meta name="application-name" content="Laundry Guys" />
      <meta name="apple-mobile-web-app-title" content="Laundry Guys" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="mobile-web-app-capable" content="yes" />
      
      {/* Business/Organization Schema */}
      <meta name="business:contact_data:street_address" content="Dexter, Michigan" />
      <meta name="business:contact_data:locality" content="Dexter" />
      <meta name="business:contact_data:region" content="Michigan" />
      <meta name="business:contact_data:country_name" content="United States" />
      <meta name="geo.region" content="US-MI" />
      <meta name="geo.placename" content="Dexter, Michigan" />
      
      {/* High-ranking keywords for production */}
      {!isDevelopment && (
        <>
          <meta name="news_keywords" content="laundromat business, commercial laundry, equipment marketplace, business opportunity" />
          <meta name="rating" content="safe for kids" />
          <meta name="distribution" content="global" />
          <meta name="revisit-after" content="1 day" />
          <meta name="language" content="en" />
          <meta name="geography" content="United States" />
          <meta name="target" content="all" />
          <meta name="audience" content="business owners, entrepreneurs, investors" />
          <meta name="subject" content="Laundromat Business Platform and Equipment Marketplace" />
          <meta name="copyright" content="2025 The Laundromat Financial Group" />
          <meta name="reply-to" content="info@laundryguys.net" />
          <meta name="owner" content="Nicholas Kremers" />
          <meta name="url" content="https://laundryguys.net" />
          <meta name="identifier-URL" content="https://laundryguys.net" />
          <meta name="category" content="Business, Equipment, Marketplace, Consulting" />
          <meta name="coverage" content="Worldwide" />
        </>
      )}
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
      
      {/* Default Organization Schema for high rankings */}
      {!isDevelopment && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Laundry Guys",
            "legalName": "The Laundromat Financial Group",
            "url": "https://laundryguys.net",
            "logo": "https://laundryguys.net/logo-transparent.png",
            "image": "https://laundryguys.net/og-laundry-guys-premium.jpg",
            "description": "The world's largest laundromat business platform with FREE equipment listings, expert consulting, and comprehensive business services.",
            "founder": {
              "@type": "Person",
              "name": "Nicholas Kremers",
              "jobTitle": "Commercial Financing Consultant",
              "worksFor": "The Laundromat Financial Group"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dexter",
              "addressRegion": "MI",
              "addressCountry": "US"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "customer service",
              "availableLanguage": "English"
            },
            "sameAs": [
              "https://www.facebook.com/groups/laundryguys",
              "https://www.linkedin.com/company/laundry-guys",
              "https://twitter.com/LaundryGuys"
            ],
            "serviceArea": {
              "@type": "Country",
              "name": "United States"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Laundromat Equipment & Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Laundromat Equipment Marketplace",
                    "description": "FREE listings for commercial laundry equipment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service", 
                    "name": "Business Consulting",
                    "description": "Expert laundromat business consulting and guidance"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Location Analysis",
                    "description": "AI-powered demographic and market analysis"
                  }
                }
              ]
            }
          })}
        </script>
      )}
      
      {/* Alternate Language URLs */}
      {alternateUrls?.map(({ hreflang, href }) => (
        <link key={hreflang} rel="alternate" hrefLang={hreflang} href={href} />
      ))}
      
      {/* Preconnect to External Domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* DNS Prefetch for Performance */}
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />
    </Helmet>
  );
}

// Add default export
export default SEOHead;

// Default SEO configuration for the platform
export const defaultSEO: Partial<SEOMetadata> = {
  title: 'Laundry Guys - #1 Laundromat Business Platform | FREE Equipment Listings',
  description: 'The world\'s largest laundromat business platform. FREE equipment & real estate listings. Expert consulting by Nicholas Kremers. AI location analysis. 65K+ community members. Escrow protection.',
  keywords: 'laundromat business, commercial laundry equipment, laundromat for sale, Nicholas Kremers, coin laundry, commercial washing machines, laundry business opportunity, laundromat consulting, commercial real estate, business financing, equipment marketplace, escrow protection',
  ogTitle: 'Laundry Guys - World\'s #1 Laundromat Business Platform',
  ogDescription: 'FREE equipment & real estate listings. Expert consulting by Nicholas Kremers. AI location analysis. Escrow protection. Join 65K+ laundromat owners building successful businesses.',
  ogImage: '/og-laundry-guys-premium.jpg',
  twitterCard: 'summary_large_image',
  robotsDirective: 'index,follow',
  priority: 1.0,
  changeFreq: 'daily'
};

// Page-specific SEO templates
export const pageSEOTemplates = {
  homepage: {
    title: 'Laundry Guys - Complete Laundromat Business Platform | FREE Listings',
    description: 'The #1 laundromat business platform. FREE equipment & real estate listings. Expert consulting by Nicholas Kremers. AI location analysis. Success guaranteed.',
    keywords: 'laundromat business, free listings, Nicholas Kremers, laundry equipment, commercial real estate, business consulting',
    priority: 1.0,
    changeFreq: 'daily' as const
  },
  marketplace: {
    title: 'Laundromat Equipment & Real Estate Marketplace - FREE Listings',
    description: 'Browse thousands of laundromat equipment and commercial properties. FREE to list, commission only on successful sales. Premium selection nationwide.',
    keywords: 'laundromat equipment, commercial laundry, real estate, marketplace, free listings',
    priority: 0.9,
    changeFreq: 'daily' as const
  },
  consulting: {
    title: 'Expert Laundromat Business Consulting | Nicholas Kremers',
    description: 'Get expert laundromat business consulting from Nicholas Kremers. 50+ years industry experience. Location analysis, business plans, financing guidance.',
    keywords: 'laundromat consulting, Nicholas Kremers, business advice, location analysis, financing',
    priority: 0.8,
    changeFreq: 'weekly' as const
  },
  analysis: {
    title: 'AI-Powered Laundromat Location Analysis | Market Intelligence',
    description: 'Advanced AI location analysis for laundromat sites. Demographics, competition, revenue projections. Make data-driven business decisions.',
    keywords: 'location analysis, market research, demographics, AI analysis, business intelligence',
    priority: 0.7,
    changeFreq: 'weekly' as const
  }
};