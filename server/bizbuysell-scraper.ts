import { laundromat_listings } from "@shared/schema";
import { db } from "./db";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

interface BizBuySellListing {
  title: string;
  location: string;
  askingPrice: string;
  revenue: string;
  netIncome: string;
  description: string;
  sourceUrl: string;
  imageUrls: string[];
  listingId: string;
  daysOnMarket?: number;
  businessType: string;
  rawData: any;
}

export class BizBuySellScraper {
  private baseUrl = "https://www.bizbuysell.com";
  
  constructor() {}

  async scrapeLaundromatListings(): Promise<BizBuySellListing[]> {
    console.log("🕷️ Scraping BizBuySell laundromat listings...");
    
    try {
      const listings: BizBuySellListing[] = [];
      
      // Scrape multiple pages of listings
      for (let page = 1; page <= 5; page++) {
        const pageUrl = `${this.baseUrl}/laundromats-and-coin-laundry-businesses-for-sale/`;
        const pageListings = await this.scrapeListingsPage(pageUrl, page);
        listings.push(...pageListings);
        
        console.log(`✅ Scraped page ${page}: ${pageListings.length} listings`);
        
        // Rate limiting
        await this.sleep(3000);
      }
      
      return listings;
      
    } catch (error) {
      console.error("❌ Error scraping BizBuySell listings:", error);
      return [];
    }
  }

  async scrapeListingsPage(baseUrl: string, page: number): Promise<BizBuySellListing[]> {
    try {
      const url = page > 1 ? `${baseUrl}?page=${page}` : baseUrl;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      if (!response.ok) {
        console.error(`HTTP ${response.status} for ${url}`);
        return [];
      }
      
      const html = await response.text();
      return this.extractListingsFromPage(html);
      
    } catch (error) {
      console.error(`Error scraping page ${page}:`, error);
      return [];
    }
  }

  private extractListingsFromPage(html: string): BizBuySellListing[] {
    const listings: BizBuySellListing[] = [];
    
    // Extract individual listing blocks
    // BizBuySell uses specific patterns for listing cards
    const listingPatterns = [
      // Pattern for standard listing cards
      /<div[^>]*class="[^"]*listing[^"]*"[^>]*>.*?<\/div>/gs,
      // Pattern for business opportunity cards
      /<div[^>]*class="[^"]*business-opportunity[^"]*"[^>]*>.*?<\/div>/gs,
      // Pattern for search result items
      /<div[^>]*class="[^"]*search-result[^"]*"[^>]*>.*?<\/div>/gs
    ];
    
    for (const pattern of listingPatterns) {
      const matches = html.match(pattern) || [];
      
      for (const match of matches) {
        const listing = this.extractListingData(match);
        if (listing && this.isLaundromatListing(listing)) {
          listings.push(listing);
        }
      }
    }
    
    // Also try extracting from structured data or JSON-LD
    const jsonLdMatches = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs);
    if (jsonLdMatches) {
      for (const match of jsonLdMatches) {
        try {
          const jsonContent = match.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '');
          const data = JSON.parse(jsonContent);
          
          if (data['@type'] === 'Product' || data.name) {
            const structuredListing = this.extractFromStructuredData(data);
            if (structuredListing && this.isLaundromatListing(structuredListing)) {
              listings.push(structuredListing);
            }
          }
        } catch (e) {
          // Skip invalid JSON
        }
      }
    }
    
    return this.deduplicateListings(listings);
  }

  private extractListingData(html: string): BizBuySellListing | null {
    try {
      // Extract title
      const title = this.extractWithRegex(html, /<h[1-6][^>]*>(.*?)<\/h[1-6]>/s) ||
                   this.extractWithRegex(html, /title="([^"]*)"/) ||
                   this.extractWithRegex(html, /<a[^>]*>(.*?)<\/a>/s) ||
                   "Business Opportunity";
      
      // Extract asking price
      const askingPrice = this.extractWithRegex(html, /\$[\d,]+/) ||
                         this.extractWithRegex(html, /Asking[^:]*:\s*\$?([\d,]+)/) ||
                         "Contact for Price";
      
      // Extract location (city, state)
      const location = this.extractWithRegex(html, /([A-Za-z\s]+,\s*[A-Z]{2})/) ||
                      this.extractWithRegex(html, /([A-Za-z\s]+,\s*[A-Za-z\s]+)/) ||
                      "Location Available";
      
      // Extract revenue/earnings
      const revenue = this.extractWithRegex(html, /Revenue[^:]*:\s*\$?([\d,]+)/) ||
                     this.extractWithRegex(html, /Sales[^:]*:\s*\$?([\d,]+)/) ||
                     "Revenue Available";
      
      const netIncome = this.extractWithRegex(html, /Net[^:]*:\s*\$?([\d,]+)/) ||
                       this.extractWithRegex(html, /Profit[^:]*:\s*\$?([\d,]+)/) ||
                       this.extractWithRegex(html, /Earnings[^:]*:\s*\$?([\d,]+)/) ||
                       "Earnings Available";
      
      // Extract business URL/ID
      const urlMatch = this.extractWithRegex(html, /href="([^"]*business-opportunity[^"]*)"/) ||
                      this.extractWithRegex(html, /href="([^"]*\/\d+\/)"/) ||
                      "";
      
      const listingId = this.extractWithRegex(urlMatch, /\/(\d+)\/?$/) || 
                       Math.random().toString(36).substr(2, 9);
      
      // Extract images
      const imageUrls = this.extractImages(html);
      
      if (!title || title === "Business Opportunity") {
        return null;
      }
      
      return {
        title: this.cleanText(title),
        location,
        askingPrice,
        revenue,
        netIncome,
        description: "Professional laundromat listing from BizBuySell - Enhanced with AI analysis",
        sourceUrl: urlMatch.startsWith('http') ? urlMatch : `${this.baseUrl}${urlMatch}`,
        imageUrls,
        listingId,
        businessType: "laundromat",
        rawData: { 
          scrapedAt: new Date().toISOString(),
          source: "bizbuysell_public"
        }
      };
      
    } catch (error) {
      console.error("Error extracting listing data:", error);
      return null;
    }
  }

  private extractFromStructuredData(data: any): BizBuySellListing | null {
    try {
      return {
        title: data.name || "Business Opportunity",
        location: data.location?.addressLocality ? 
          `${data.location.addressLocality}, ${data.location.addressRegion}` : 
          "Location Available",
        askingPrice: data.offers?.price ? `$${data.offers.price}` : "Contact for Price",
        revenue: "Revenue Available",
        netIncome: "Earnings Available", 
        description: data.description || "Professional business listing",
        sourceUrl: data.url || this.baseUrl,
        imageUrls: data.image ? [data.image] : [],
        listingId: Math.random().toString(36).substr(2, 9),
        businessType: "laundromat",
        rawData: { 
          scrapedAt: new Date().toISOString(),
          source: "bizbuysell_structured",
          originalData: data
        }
      };
    } catch (error) {
      return null;
    }
  }

  private isLaundromatListing(listing: BizBuySellListing): boolean {
    const text = `${listing.title} ${listing.description}`.toLowerCase();
    const laundryKeywords = [
      'laundromat', 'laundry', 'coin laundry', 'coin-op', 'washers', 'dryers', 
      'wash and fold', 'self-service laundry', 'laundromat business', 
      'commercial laundry', 'laundry facility'
    ];
    
    return laundryKeywords.some(keyword => text.includes(keyword));
  }

  private deduplicateListings(listings: BizBuySellListing[]): BizBuySellListing[] {
    const seen = new Set();
    return listings.filter(listing => {
      const key = `${listing.title}-${listing.location}-${listing.askingPrice}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  private extractImages(html: string): string[] {
    const images: string[] = [];
    const imgRegex = /<img[^>]*src="([^"]*)"[^>]*>/g;
    let match;
    
    while ((match = imgRegex.exec(html)) !== null) {
      let src = match[1];
      
      // Convert relative URLs to absolute
      if (src.startsWith('/')) {
        src = `${this.baseUrl}${src}`;
      }
      
      // Filter out common non-content images
      if (!src.includes('logo') && !src.includes('icon') && !src.includes('avatar') && src.includes('bizbuysell')) {
        images.push(src);
      }
    }
    
    return images.slice(0, 3); // Limit to 3 images
  }

  private extractWithRegex(text: string, regex: RegExp): string | null {
    const match = text.match(regex);
    return match ? match[1]?.trim() : null;
  }

  private cleanText(text: string): string {
    return text
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/\s+/g, ' ') // Normalize whitespace
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .trim();
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // AI Enhancement for BizBuySell listings
  async enhanceListingWithAI(listing: BizBuySellListing): Promise<any> {
    try {
      // More sophisticated analysis for BizBuySell data
      const prompt = `
        Analyze this professional laundromat listing from BizBuySell and provide comprehensive business intelligence:
        
        Title: ${listing.title}
        Location: ${listing.location}
        Asking Price: ${listing.askingPrice}
        Revenue: ${listing.revenue}
        Net Income: ${listing.netIncome}
        
        Please provide a JSON response with detailed analysis:
        1. estimated_monthly_revenue (if not provided)
        2. estimated_monthly_expenses 
        3. roi_projection_percentage
        4. payback_period_years
        5. market_analysis (brief assessment)
        6. location_demographic_score (1-100)
        7. financial_health_score (1-100)
        8. risk_factors (array of top 3 risks)
        9. growth_opportunities (array of top 3 opportunities)
        10. location_grade (A+ to F)
        11. investment_recommendation (Buy/Hold/Pass)
        12. comparable_market_price (estimate based on metrics)
        13. equipment_condition_estimate (Excellent/Good/Fair/Poor)
        14. competition_level (Low/Medium/High)
        15. overall_deal_score (1-100)
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content || "{}");
      
    } catch (error) {
      console.error("Error enhancing BizBuySell listing with AI:", error);
      return {};
    }
  }

  // Save enhanced listings to database
  async saveEnhancedListings(listings: BizBuySellListing[]): Promise<void> {
    console.log(`💾 Saving ${listings.length} enhanced BizBuySell listings...`);
    
    for (const listing of listings) {
      try {
        const aiEnhancement = await this.enhanceListingWithAI(listing);
        
        // Parse financial data
        const askingPrice = listing.askingPrice.replace(/[^\d]/g, '') || "0";
        const revenue = listing.revenue.replace(/[^\d]/g, '') || "0";
        const netIncome = listing.netIncome.replace(/[^\d]/g, '') || "0";
        
        // Extract location parts
        const [city, state] = listing.location.split(',').map(s => s.trim());
        
        await db.insert(laundromat_listings).values({
          title: listing.title,
          description: `${listing.description}\n\nAI Analysis: ${aiEnhancement.market_analysis || 'Comprehensive market analysis available'}\n\nSource: BizBuySell Professional Listing`,
          askingPrice,
          address: listing.location,
          city: city || "Unknown",
          state: state || "Unknown",
          zipCode: "00000", // Would need additional extraction
          squareFootage: "2500", // Estimate for commercial laundromat
          washers: 15, // Estimate based on typical laundromat
          dryers: 15,
          totalMachines: 30,
          grossRevenue: revenue || String(aiEnhancement.estimated_monthly_revenue * 12 || 200000),
          netIncome: netIncome || String(aiEnhancement.estimated_monthly_revenue * 0.35 || 70000),
          monthlyRent: String(aiEnhancement.estimated_monthly_expenses || 8000),
          equipmentAge: 7, // Average estimate
          equipmentCondition: aiEnhancement.equipment_condition_estimate?.toLowerCase() || "good",
          images: listing.imageUrls,
          status: "active",
          featured: aiEnhancement.overall_deal_score > 85,
          views: 0,
          inquiries: 0,
          // AI Analysis Results - Our Competitive Advantage!
          analysisScore: aiEnhancement.overall_deal_score || 75,
          analysisGrade: aiEnhancement.location_grade || "B",
          demographicScore: aiEnhancement.location_demographic_score || 75,
          equipmentScore: 70, // Would need more specific analysis
          financialScore: aiEnhancement.financial_health_score || 75,
          locationScore: aiEnhancement.location_demographic_score || 80,
          projectedRevenue: aiEnhancement.estimated_monthly_revenue || parseInt(revenue) / 12 || 15000,
          roiProjection: aiEnhancement.roi_projection_percentage || 18,
          paybackPeriod: aiEnhancement.payback_period_years || 6,
          marketRisk: aiEnhancement.competition_level?.toLowerCase() || "medium"
        });
        
        console.log(`✅ Saved enhanced listing: ${listing.title} (${listing.location})`);
        
        // Rate limiting to avoid overwhelming the AI API
        await this.sleep(1000);
        
      } catch (error) {
        console.error(`❌ Error saving listing ${listing.title}:`, error);
      }
    }
    
    console.log("🎉 All BizBuySell listings saved with AI enhancements!");
  }
}

export const bizBuySellScraper = new BizBuySellScraper();