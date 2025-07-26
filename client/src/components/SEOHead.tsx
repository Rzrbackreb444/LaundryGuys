import { Helmet } from 'react-helmet-async';
import { SEOMetadata } from '@shared/seoSchema';

interface SEOHeadProps {
  seo: Partial<SEOMetadata>;
  structuredData?: object;
  alternateUrls?: { hreflang: string; href: string }[];
}

export function SEOHead({ seo, structuredData, alternateUrls }: SEOHeadProps) {
  const {
    title = 'Laundry Guys - Premium Laundromat Business Platform',
    description = 'The complete laundromat business platform. FREE listings, expert consulting, location analysis, and equipment marketplace. Build your laundry business success.',
    keywords = 'laundromat, commercial laundry, laundry business, equipment, consulting, location analysis',
    ogTitle,
    ogDescription,
    ogImage = '/default-og-image.jpg',
    twitterCard = 'summary_large_image',
    canonicalUrl,
    robotsDirective = 'index,follow'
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
      <meta property="og:url" content={canonicalUrl || window.location.href} />
      <meta property="og:site_name" content="Laundry Guys" />
      
      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@LaundryGuys" />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="Laundry Guys" />
      <meta name="theme-color" content="#14b8a6" />
      <meta name="msapplication-TileColor" content="#14b8a6" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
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

// Default SEO configuration for the platform
export const defaultSEO: Partial<SEOMetadata> = {
  title: 'Laundry Guys - Premium Laundromat Business Platform',
  description: 'The complete laundromat business platform. FREE listings, expert consulting, location analysis, and equipment marketplace. Build your laundry business success.',
  keywords: 'laundromat, commercial laundry, laundry business, equipment, consulting, location analysis, business opportunity, Nicholas Kremers',
  ogTitle: 'Laundry Guys - Your Complete Laundromat Business Partner',
  ogDescription: 'FREE equipment & real estate listings. Expert consulting. AI-powered location analysis. Build your laundromat business with confidence.',
  ogImage: '/og-image-laundry-guys.jpg',
  twitterCard: 'summary_large_image',
  robotsDirective: 'index,follow',
  priority: 1.0,
  changeFreq: 'weekly'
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