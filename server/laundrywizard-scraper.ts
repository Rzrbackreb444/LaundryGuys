import { laundromat_listings, equipmentDatabase } from "@shared/schema";
import { db } from "./db";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

interface ScrapedListing {
  title: string;
  location: string;
  price: string;
  description: string;
  sourceUrl: string;
  imageUrls: string[];
  rawData: any;
}

interface ScrapedEquipment {
  name: string;
  brand: string;
  model: string;
  category: string;
  price: string;
  description: string;
  sourceUrl: string;
  specifications: any;
}

export class LaundryWizardScraper {
  private baseUrl = "https://laundrywizard.com";
  
  constructor() {}

  async scrapePublicListings(): Promise<ScrapedListing[]> {
    console.log("🕷️ Scraping PUBLIC LaundryWizard data...");
    
    try {
      // Focus on publicly visible information only
      const listingsUrl = `${this.baseUrl}/public/laundromats-for-sale`;
      const response = await fetch(listingsUrl);
      const html = await response.text();
      
      const listings: ScrapedListing[] = [];
      
      // Extract public data directly from main page (no detail page scraping)
      const publicListings = this.extractPublicListingData(html);
      console.log(`Found ${publicListings.length} public listings`);
      
      for (const listing of publicListings) {
        listings.push(listing);
        console.log(`✅ Extracted: ${listing.title}`);
      }
      
      return listings;
      
    } catch (error) {
      console.error("❌ Error scraping public listings:", error);
      return [];
    }
  }

  async scrapePublicEquipment(): Promise<ScrapedEquipment[]> {
    console.log("🕷️ Scraping LaundryWizard equipment...");
    
    try {
      const equipmentUrls = [
        `${this.baseUrl}/commercial-laundry-machines`,
        `${this.baseUrl}/laundromat-equipment`,
        `${this.baseUrl}/public/classifieds`
      ];
      
      const equipment: ScrapedEquipment[] = [];
      
      for (const url of equipmentUrls) {
        try {
          const equipmentData = await this.scrapeEquipmentPage(url);
          equipment.push(...equipmentData);
          console.log(`✅ Scraped equipment from: ${url}`);
          
          await this.sleep(2000);
        } catch (error) {
          console.error(`❌ Error scraping equipment from ${url}:`, error);
        }
      }
      
      return equipment;
      
    } catch (error) {
      console.error("❌ Error scraping equipment:", error);
      return [];
    }
  }

  private extractPublicListingData(html: string): ScrapedListing[] {
    const listings: ScrapedListing[] = [];
    
    // Extract data visible on main page without going to detail pages
    // Based on the actual HTML structure we saw
    const listingPattern = /<div[^>]*class="[^"]*(?:listing|card|item)[^"]*"[^>]*>.*?<\/div>/gs;
    const matches = html.match(listingPattern) || [];
    
    for (const match of matches) {
      const title = this.extractWithRegex(match, /<h[1-6][^>]*>(.*?)<\/h[1-6]>/s) || 
                   this.extractWithRegex(match, /class="[^"]*title[^"]*"[^>]*>(.*?)</s) ||
                   "Laundromat Listing";
      
      const price = this.extractWithRegex(match, /\$[\d,]+/) || "Contact for Price";
      
      const location = this.extractWithRegex(match, /([A-Za-z\s]+,\s*[A-Z]{2})/) || 
                      this.extractWithRegex(match, /([A-Za-z\s]+,\s*[A-Za-z\s]+)/) ||
                      "Location Available";
      
      const imageUrl = this.extractWithRegex(match, /src="([^"]*\.(?:jpg|jpeg|png|webp)[^"]*)"/) || "";
      
      if (title && title !== "Laundromat Listing") {
        listings.push({
          title: this.cleanText(title),
          location,
          price,
          description: "Public listing from LaundryWizard - Enhanced with AI analysis",
          sourceUrl: this.baseUrl,
          imageUrls: imageUrl ? [imageUrl] : [],
          rawData: { 
            scrapedAt: new Date().toISOString(),
            source: "laundry_wizard_public" 
          }
        });
      }
    }
    
    return listings;
  }

  private async scrapeIndividualListing(url: string): Promise<ScrapedListing | null> {
    try {
      const response = await fetch(url);
      const html = await response.text();
      
      // Extract key information using regex patterns
      const title = this.extractWithRegex(html, /<h1[^>]*>(.*?)<\/h1>/s) || 
                   this.extractWithRegex(html, /<title>(.*?)<\/title>/s) || "Unknown Listing";
      
      const priceMatch = this.extractWithRegex(html, /\$[\d,]+/) || "Price Not Listed";
      
      const locationMatch = this.extractWithRegex(html, /([A-Za-z\s]+,\s*[A-Z]{2})/) || "Location Not Specified";
      
      // Extract images
      const imageUrls = this.extractImages(html);
      
      return {
        title: this.cleanText(title),
        location: locationMatch,
        price: priceMatch,
        description: "Scraped from LaundryWizard - enhanced analysis coming",
        sourceUrl: url,
        imageUrls,
        rawData: { scrapedAt: new Date().toISOString() }
      };
      
    } catch (error) {
      console.error(`Error scraping individual listing ${url}:`, error);
      return null;
    }
  }

  private async scrapeEquipmentPage(url: string): Promise<ScrapedEquipment[]> {
    try {
      const response = await fetch(url);
      const html = await response.text();
      
      const equipment: ScrapedEquipment[] = [];
      
      // Extract equipment entries (this would need to be refined based on actual HTML structure)
      const equipmentMatches = html.match(/<div[^>]*class="[^"]*equipment[^"]*"[^>]*>.*?<\/div>/gs) || [];
      
      for (const match of equipmentMatches.slice(0, 5)) {
        const name = this.extractWithRegex(match, /<h[1-6][^>]*>(.*?)<\/h[1-6]>/s) || "Unknown Equipment";
        const price = this.extractWithRegex(match, /\$[\d,]+/) || "Price Not Listed";
        
        equipment.push({
          name: this.cleanText(name),
          brand: "Unknown", // Would need AI to extract/categorize
          model: "Unknown",
          category: "washer", // Default, would improve with AI
          price,
          description: "Scraped from LaundryWizard",
          sourceUrl: url,
          specifications: {}
        });
      }
      
      return equipment;
      
    } catch (error) {
      console.error(`Error scraping equipment page ${url}:`, error);
      return [];
    }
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
      if (!src.includes('banner') && !src.includes('logo') && !src.includes('icon')) {
        images.push(src);
      }
    }
    
    return images.slice(0, 5); // Limit to 5 images
  }

  private extractWithRegex(text: string, regex: RegExp): string | null {
    const match = text.match(regex);
    return match ? match[1]?.trim() : null;
  }

  private cleanText(text: string): string {
    return text
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // AI Enhancement Methods
  async enhanceListingWithAI(listing: ScrapedListing): Promise<any> {
    try {
      const prompt = `
        Analyze this laundromat listing and provide enhanced information:
        
        Title: ${listing.title}
        Location: ${listing.location}
        Price: ${listing.price}
        Description: ${listing.description}
        
        Please provide a JSON response with:
        1. estimated_revenue (monthly)
        2. estimated_expenses (monthly)
        3. roi_projection (percentage)
        4. market_analysis (brief)
        5. risk_factors (array)
        6. improvement_opportunities (array)
        7. location_grade (A-F)
        8. investment_rating (1-10)
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content || "{}");
      
    } catch (error) {
      console.error("Error enhancing listing with AI:", error);
      return {};
    }
  }

  async enhanceEquipmentWithAI(equipment: ScrapedEquipment): Promise<any> {
    try {
      const prompt = `
        Analyze this commercial laundry equipment and provide enhanced specifications:
        
        Name: ${equipment.name}
        Brand: ${equipment.brand}
        Price: ${equipment.price}
        Description: ${equipment.description}
        
        Please provide a JSON response with:
        1. actual_brand (if you can identify)
        2. actual_model
        3. category (washer/dryer/washer-extractor)
        4. capacity_lbs
        5. estimated_specifications (dimensions, power requirements)
        6. pros_and_cons
        7. best_use_case
        8. market_rating (1-10)
        9. maintenance_requirements
        10. expected_lifespan_years
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      return JSON.parse(response.choices[0].message.content || "{}");
      
    } catch (error) {
      console.error("Error enhancing equipment with AI:", error);
      return {};
    }
  }

  // Database Integration
  async saveEnhancedListings(listings: ScrapedListing[]): Promise<void> {
    console.log(`💾 Saving ${listings.length} enhanced listings to database...`);
    
    for (const listing of listings) {
      try {
        const aiEnhancement = await this.enhanceListingWithAI(listing);
        
        // Parse price to number
        const askingPrice = listing.price.replace(/[^\d]/g, '') || "0";
        
        await db.insert(laundromat_listings).values({
          title: listing.title,
          description: `${listing.description}\n\nAI Analysis: ${aiEnhancement.market_analysis || 'Enhanced analysis available'}`,
          askingPrice,
          address: listing.location,
          city: listing.location.split(',')[0] || "Unknown",
          state: listing.location.split(',')[1]?.trim() || "Unknown",
          zipCode: "00000", // Would need better extraction
          squareFootage: "2000", // Default estimate
          washers: 10,
          dryers: 10,
          totalMachines: 20,
          grossRevenue: String(aiEnhancement.estimated_revenue || 15000),
          netIncome: String((aiEnhancement.estimated_revenue || 15000) * 0.3),
          monthlyRent: String((aiEnhancement.estimated_expenses || 5000)),
          equipmentAge: 5,
          equipmentCondition: "good",
          images: listing.imageUrls,
          status: "active",
          featured: false,
          views: 0,
          inquiries: 0,
          // AI Analysis Results - Our Competitive Advantage!
          analysisScore: aiEnhancement.investment_rating * 10 || 70,
          analysisGrade: aiEnhancement.location_grade || "B",
          demographicScore: 75,
          equipmentScore: 70,
          financialScore: aiEnhancement.investment_rating * 10 || 70,
          locationScore: 80,
          projectedRevenue: aiEnhancement.estimated_revenue || 15000,
          roiProjection: aiEnhancement.roi_projection || 15,
          paybackPeriod: 7,
          marketRisk: "medium"
        });
        
        console.log(`✅ Saved enhanced listing: ${listing.title}`);
        
      } catch (error) {
        console.error(`❌ Error saving listing ${listing.title}:`, error);
      }
    }
  }

  async saveEnhancedEquipment(equipment: ScrapedEquipment[]): Promise<void> {
    console.log(`💾 Saving ${equipment.length} enhanced equipment to database...`);
    
    for (const item of equipment) {
      try {
        const aiEnhancement = await this.enhanceEquipmentWithAI(item);
        
        // Parse price
        const msrpPrice = item.price.replace(/[^\d]/g, '') || "10000";
        
        await db.insert(equipmentDatabase).values({
          name: item.name,
          brand: aiEnhancement.actual_brand || item.brand,
          model: aiEnhancement.actual_model || item.model,
          category: aiEnhancement.category || item.category,
          type: "commercial",
          capacity: String(aiEnhancement.capacity_lbs || 40),
          msrpPrice,
          dimensions: aiEnhancement.estimated_specifications?.dimensions || {
            width: "27",
            height: "43", 
            depth: "28",
            weight: "400"
          },
          powerRequirements: aiEnhancement.estimated_specifications?.power || {
            voltage: "220V",
            phase: "Single",
            amps: "30"
          },
          cycleTime: 30,
          averageRating: String(aiEnhancement.market_rating || 4.0),
          totalReviews: 50,
          overallScore: aiEnhancement.market_rating * 10 || 80,
          prosConsAnalysis: aiEnhancement.pros_and_cons || {
            pros: ["Reliable", "Good value", "Commercial grade"],
            cons: ["Limited features", "Higher maintenance"]
          },
          bestUseCase: aiEnhancement.best_use_case || "Commercial laundromat use",
          worstUseCase: "Residential use",
          dealerNetwork: { dealers: ["LaundryWizard Source", "Equipment Direct"] },
          affiliateCommission: "3.0"
        });
        
        console.log(`✅ Saved enhanced equipment: ${item.name}`);
        
      } catch (error) {
        console.error(`❌ Error saving equipment ${item.name}:`, error);
      }
    }
  }
}

export const laundryWizardScraper = new LaundryWizardScraper();