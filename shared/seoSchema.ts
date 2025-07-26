import { z } from 'zod';
import { createInsertSchema } from 'drizzle-zod';

// SEO metadata schema for listings and storefronts
export const seoMetadataSchema = z.object({
  title: z.string().min(10).max(60).describe('Page title (10-60 chars for optimal SEO)'),
  description: z.string().min(50).max(160).describe('Meta description (50-160 chars)'),
  keywords: z.string().max(200).describe('Comma-separated keywords'),
  ogTitle: z.string().max(60).optional().describe('Open Graph title'),
  ogDescription: z.string().max(160).optional().describe('Open Graph description'),
  ogImage: z.string().url().optional().describe('Open Graph image URL'),
  twitterCard: z.enum(['summary', 'summary_large_image', 'app', 'player']).default('summary_large_image'),
  canonicalUrl: z.string().url().optional().describe('Canonical URL'),
  robotsDirective: z.enum(['index,follow', 'noindex,follow', 'index,nofollow', 'noindex,nofollow']).default('index,follow'),
  priority: z.number().min(0).max(1).default(0.5).describe('Sitemap priority (0.0-1.0)'),
  changeFreq: z.enum(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']).default('weekly'),
  structuredData: z.record(z.any()).optional().describe('JSON-LD structured data')
});

export type SEOMetadata = z.infer<typeof seoMetadataSchema>;

// Listing-specific SEO schema
export const listingSEOSchema = seoMetadataSchema.extend({
  category: z.string().describe('Listing category for SEO'),
  location: z.string().optional().describe('Location for local SEO'),
  price: z.number().optional().describe('Price for product schema'),
  condition: z.enum(['new', 'used', 'refurbished']).optional(),
  brand: z.string().optional().describe('Brand name for product schema'),
  model: z.string().optional().describe('Model for product schema')
});

export type ListingSEO = z.infer<typeof listingSEOSchema>;

// Storefront-specific SEO schema
export const storefrontSEOSchema = seoMetadataSchema.extend({
  businessName: z.string().describe('Business name for local SEO'),
  businessType: z.string().describe('Type of business'),
  address: z.string().optional().describe('Business address for local SEO'),
  phone: z.string().optional().describe('Business phone number'),
  email: z.string().email().optional().describe('Business email'),
  website: z.string().url().optional().describe('Business website'),
  socialProfiles: z.array(z.string().url()).optional().describe('Social media profile URLs'),
  businessHours: z.string().optional().describe('Business operating hours'),
  rating: z.number().min(0).max(5).optional().describe('Average business rating'),
  reviewCount: z.number().min(0).optional().describe('Number of reviews')
});

export type StorefrontSEO = z.infer<typeof storefrontSEOSchema>;

// SEO generation utilities
export function generateListingStructuredData(listing: any, seo: ListingSEO) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": seo.title,
    "description": seo.description,
    "image": seo.ogImage,
    "brand": seo.brand,
    "model": seo.model,
    "offers": {
      "@type": "Offer",
      "price": seo.price,
      "priceCurrency": "USD",
      "itemCondition": `https://schema.org/${seo.condition}Condition`,
      "availability": "https://schema.org/InStock"
    }
  };
}

export function generateStorefrontStructuredData(storefront: any, seo: StorefrontSEO) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": seo.businessName,
    "description": seo.description,
    "address": seo.address,
    "telephone": seo.phone,
    "email": seo.email,
    "url": seo.website,
    "sameAs": seo.socialProfiles,
    "openingHours": seo.businessHours,
    "aggregateRating": seo.rating ? {
      "@type": "AggregateRating",
      "ratingValue": seo.rating,
      "reviewCount": seo.reviewCount
    } : undefined
  };
}

// Auto-SEO optimization based on focus keyword
export function optimizeWithFocusKeyword(
  content: { title: string; description: string; },
  focusKeyword: string,
  options: { 
    location?: string; 
    price?: number; 
    category?: string;
    brandName?: string;
  } = {}
): Partial<SEOMetadata> {
  const { location, price, category, brandName = 'Laundry Guys' } = options;
  
  // Smart title optimization
  const titleVariations = [
    `${focusKeyword} | ${brandName}`,
    `${focusKeyword} ${location ? `in ${location}` : ''} | ${brandName}`,
    `Premium ${focusKeyword} ${location ? `- ${location}` : ''} | ${brandName}`,
    `${focusKeyword} Marketplace ${location ? `- ${location}` : ''} | ${brandName}`
  ];
  
  const optimizedTitle = titleVariations.find(t => t.length <= 60) || titleVariations[0].slice(0, 57) + '...';
  
  // Smart description optimization  
  let description = `Find premium ${focusKeyword.toLowerCase()} on ${brandName}. `;
  if (price) description += `Starting at $${price.toLocaleString()}. `;
  description += `FREE listings, commission only on successful sales. `;
  if (location) description += `Serving ${location} area. `;
  description += `Expert consulting and business guidance included.`;
  
  // If description is too long, trim intelligently
  if (description.length > 160) {
    description = `Premium ${focusKeyword.toLowerCase()} marketplace. FREE listings, success-based commissions. ${location ? `Serving ${location}.` : ''} Expert guidance included.`;
  }
  
  // Smart keyword extraction
  const focusKeywordWords = focusKeyword.toLowerCase().split(' ');
  const additionalKeywords = [
    ...focusKeywordWords,
    category?.toLowerCase(),
    location?.toLowerCase(),
    'marketplace',
    'free listings',
    'equipment',
    'business opportunity',
    'consulting'
  ].filter(Boolean);
  
  const keywords = Array.from(new Set(additionalKeywords))
    .slice(0, 15)
    .join(', ');
  
  return {
    title: optimizedTitle,
    description: description.slice(0, 160),
    keywords,
    ogTitle: optimizedTitle,
    ogDescription: description.slice(0, 160),
    priority: 0.8,
    changeFreq: 'weekly'
  };
}

// Industry-specific SEO templates for white-labeling
export const industrySEOTemplates = {
  laundromat: {
    focusKeywords: ['commercial laundry equipment', 'laundromat for sale', 'coin laundry business', 'laundromat location analysis'],
    brandTerms: ['laundry guys', 'laundromat business', 'commercial laundry'],
    defaultTitle: 'Laundromat Business Platform | FREE Listings',
    defaultDescription: 'Complete laundromat business platform. FREE equipment & real estate listings. Expert consulting, location analysis, financing guidance.'
  },
  automotive: {
    focusKeywords: ['auto repair equipment', 'car wash for sale', 'automotive shop equipment', 'garage equipment'],
    brandTerms: ['auto pros', 'automotive business', 'auto repair'],
    defaultTitle: 'Automotive Equipment Marketplace | FREE Listings',
    defaultDescription: 'Complete automotive business platform. FREE equipment & shop listings. Expert consulting, location analysis, business guidance.'
  },
  restaurant: {
    focusKeywords: ['commercial kitchen equipment', 'restaurant for sale', 'food service equipment', 'restaurant location'],
    brandTerms: ['restaurant pros', 'food service', 'commercial kitchen'],
    defaultTitle: 'Restaurant Equipment Marketplace | FREE Listings',
    defaultDescription: 'Complete restaurant business platform. FREE equipment & real estate listings. Expert consulting, location analysis, business guidance.'
  },
  medical: {
    focusKeywords: ['medical practice equipment', 'dental practice for sale', 'medical office equipment', 'practice valuation'],
    brandTerms: ['medical pros', 'healthcare business', 'medical practice'],
    defaultTitle: 'Medical Practice Marketplace | FREE Listings',
    defaultDescription: 'Complete medical practice platform. FREE equipment & practice listings. Expert consulting, valuation services, business guidance.'
  }
};

// Auto-generate SEO for any industry
export function generateIndustrySEO(
  industry: keyof typeof industrySEOTemplates,
  focusKeyword?: string,
  location?: string,
  options: any = {}
): Partial<SEOMetadata> {
  const template = industrySEOTemplates[industry];
  const keyword = focusKeyword || template.focusKeywords[0];
  
  return optimizeWithFocusKeyword(
    { title: template.defaultTitle, description: template.defaultDescription },
    keyword,
    { location, ...options }
  );
}

// Legacy functions for backward compatibility
export function optimizeSEOTitle(baseTitle: string, category?: string, location?: string): string {
  return optimizeWithFocusKeyword(
    { title: baseTitle, description: '' },
    category || 'business opportunity',
    { location }
  ).title || baseTitle;
}

export function generateSEODescription(content: string, category?: string, price?: number): string {
  return optimizeWithFocusKeyword(
    { title: '', description: content },
    category || 'business opportunity',
    { price }
  ).description || content.slice(0, 160);
}

export function extractSEOKeywords(title: string, description: string, category?: string): string {
  return optimizeWithFocusKeyword(
    { title, description },
    category || 'business opportunity'
  ).keywords || '';
}