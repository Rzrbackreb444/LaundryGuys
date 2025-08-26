import OpenAI from "openai";
import { equipmentDatabase } from "@shared/schema";
import { db } from "./db";
import { sql } from "drizzle-orm";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ScrapedEquipment {
  name: string;
  brand: string;
  model: string;
  category: 'washer' | 'dryer' | 'ironer' | 'folder' | 'washer-extractor' | 'tunnel-washer' | 'other';
  type: 'commercial' | 'industrial' | 'coin-op' | 'card-op';
  capacity?: number;
  msrpPrice?: number;
  specifications: Record<string, any>;
  features: string[];
  applications: string[];
}

export class EquipmentScraper {
  private manufacturers = [
    'speedqueen.com',
    'cscserviceworks.com', 
    'huebschlaundry.com',
    'dexterlive.com',
    'girbau.com',
    'continentalgirbau.com',
    'electroluxprofessional.com',
    'ipso.com',
    'washmax.com',
    'milnor.com'
  ];

  async scrapeManufacturerProducts(domain: string): Promise<ScrapedEquipment[]> {
    try {
      console.log(`🔍 Scraping equipment from ${domain}...`);
      
      // Fetch the manufacturer's product pages
      const productData = await this.fetchProductData(domain);
      
      // Use AI to extract and structure equipment information
      const structuredData = await this.extractEquipmentData(productData, domain);
      
      return structuredData;
    } catch (error) {
      console.error(`❌ Error scraping ${domain}:`, error);
      return [];
    }
  }

  private async fetchProductData(domain: string): Promise<string> {
    try {
      // First, get the main products page
      const response = await fetch(`https://${domain}/products`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      if (!response.ok) {
        // Try alternative product page URLs
        const altUrls = ['/equipment', '/commercial-laundry', '/washers-dryers', '/commercial-equipment'];
        for (const alt of altUrls) {
          const altResponse = await fetch(`https://${domain}${alt}`);
          if (altResponse.ok) {
            return await altResponse.text();
          }
        }
        throw new Error(`Failed to fetch from ${domain}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error(`Failed to fetch ${domain}:`, error);
      return '';
    }
  }

  private async extractEquipmentData(htmlContent: string, domain: string): Promise<ScrapedEquipment[]> {
    if (!htmlContent) return [];

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: `You are an expert at extracting commercial laundry equipment information from websites. 
            Extract equipment data from the provided HTML content and return it as a JSON array.
            
            For each piece of equipment found, extract:
            - name: Product name
            - brand: Manufacturer brand (derive from domain: ${domain})
            - model: Model number/name
            - category: 'washer', 'dryer', 'ironer', 'folder', 'washer-extractor', 'tunnel-washer', or 'other'
            - type: 'commercial', 'industrial', 'coin-op', 'card-op'
            - capacity: Capacity in pounds (number only)
            - msrpPrice: MSRP price in dollars (number only, no currency symbols)
            - specifications: Object with technical specs (dimensions, power, etc.)
            - features: Array of key features
            - applications: Array of typical use cases
            
            Only include legitimate commercial laundry equipment. Ignore accessories, parts, or unrelated products.
            Return valid JSON only.`
          },
          {
            role: "user", 
            content: `Extract equipment data from this ${domain} webpage:\n\n${htmlContent.slice(0, 8000)}`
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 4000
      });

      const extracted = JSON.parse(response.choices[0].message.content || '{"equipment": []}');
      return extracted.equipment || [];
    } catch (error) {
      console.error('AI extraction failed:', error);
      return [];
    }
  }

  async saveEquipmentToDatabase(equipment: ScrapedEquipment[]): Promise<void> {
    for (const item of equipment) {
      try {
        // Check if equipment already exists (by brand + model)
        const existing = await db.select()
          .from(equipmentDatabase)
          .where(sql`brand = ${item.brand} AND model = ${item.model}`)
          .limit(1);

        if (existing.length === 0) {
          await db.insert(equipmentDatabase).values({
            name: item.name,
            brand: item.brand,
            model: item.model,
            category: item.category,
            type: item.type,
            capacity: item.capacity ? item.capacity.toString() : null,
            msrpPrice: item.msrpPrice ? item.msrpPrice.toString() : null,
            dimensions: item.specifications,
            financing: item.applications,
            averageRating: '0',
            totalReviews: 0,
            overallScore: 75, // Default score for new equipment
            prosConsAnalysis: {
              pros: item.features.slice(0, 5),
              cons: ["Limited user reviews available"]
            },
            dealerNetwork: { dealers: [] },
            affiliateCommission: '3.5'
          });
          
          console.log(`✅ Saved: ${item.brand} ${item.model}`);
        }
      } catch (error) {
        console.error(`❌ Failed to save ${item.brand} ${item.model}:`, error);
      }
    }
  }

  async scrapeAllManufacturers(): Promise<void> {
    console.log('🚀 Starting comprehensive equipment scraping...');
    
    for (const domain of this.manufacturers) {
      const equipment = await this.scrapeManufacturerProducts(domain);
      
      if (equipment.length > 0) {
        await this.saveEquipmentToDatabase(equipment);
        console.log(`📊 Processed ${equipment.length} items from ${domain}`);
      }
      
      // Rate limiting - wait between requests
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    console.log('🎉 Equipment scraping complete!');
  }

  async scrapeSpecificBrand(domain: string): Promise<number> {
    const equipment = await this.scrapeManufacturerProducts(domain);
    await this.saveEquipmentToDatabase(equipment);
    return equipment.length;
  }
}

// Export singleton instance
export const equipmentScraper = new EquipmentScraper();