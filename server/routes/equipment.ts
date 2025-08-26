import type { Express } from "express";
import { equipmentDatabase, equipmentReviews } from "@shared/schema";
import { db } from "../db";
import { equipmentScraper } from "../equipment-scraper";
import { seedEquipmentDatabase } from "../seed-equipment";
import { sql, desc, asc, like, eq } from "drizzle-orm";

export function registerEquipmentRoutes(app: Express) {
  // Get all equipment with filtering and search
  app.get("/api/equipment", async (req, res) => {
    try {
      const { search, category, brand, limit = 50, offset = 0 } = req.query;
      
      let whereConditions = [];
      
      // Build search query
      if (search) {
        whereConditions.push(
          sql`(${equipmentDatabase.name} ILIKE ${`%${search}%`} OR ${equipmentDatabase.brand} ILIKE ${`%${search}%`} OR ${equipmentDatabase.model} ILIKE ${`%${search}%`})`
        );
      }
      if (category) {
        whereConditions.push(eq(equipmentDatabase.category, category as string));
      }
      if (brand) {
        whereConditions.push(eq(equipmentDatabase.brand, brand as string));
      }
      
      // Execute query
      const equipment = whereConditions.length > 0 
        ? await db.select().from(equipmentDatabase)
            .where(sql.join(whereConditions, sql` AND `))
            .orderBy(asc(equipmentDatabase.name))
            .limit(Number(limit))
            .offset(Number(offset))
        : await db.select().from(equipmentDatabase)
            .orderBy(asc(equipmentDatabase.name))
            .limit(Number(limit))
            .offset(Number(offset));
      
      res.json(equipment);
    } catch (error) {
      console.error("Error fetching equipment:", error);
      res.status(500).json({ error: "Failed to fetch equipment" });
    }
  });

  // Get equipment by ID
  app.get("/api/equipment/:id", async (req, res) => {
    try {
      const [equipment] = await db
        .select()
        .from(equipmentDatabase)
        .where(eq(equipmentDatabase.id, req.params.id));
      
      if (!equipment) {
        return res.status(404).json({ error: "Equipment not found" });
      }
      
      // Get reviews for this equipment
      const reviews = await db
        .select()
        .from(equipmentReviews)
        .where(eq(equipmentReviews.equipmentId, req.params.id))
        .orderBy(desc(equipmentReviews.createdAt));
      
      res.json({ ...equipment, reviews });
    } catch (error) {
      console.error("Error fetching equipment:", error);
      res.status(500).json({ error: "Failed to fetch equipment" });
    }
  });

  // Get unique brands and categories for filtering
  app.get("/api/equipment/filters/options", async (req, res) => {
    try {
      const brands = await db
        .selectDistinct({ brand: equipmentDatabase.brand })
        .from(equipmentDatabase)
        .where(sql`${equipmentDatabase.brand} IS NOT NULL`)
        .orderBy(asc(equipmentDatabase.brand));
      
      const categories = await db
        .selectDistinct({ category: equipmentDatabase.category })
        .from(equipmentDatabase)
        .where(sql`${equipmentDatabase.category} IS NOT NULL`)
        .orderBy(asc(equipmentDatabase.category));
      
      res.json({
        brands: brands.map(b => b.brand),
        categories: categories.map(c => c.category)
      });
    } catch (error) {
      console.error("Error fetching filter options:", error);
      res.status(500).json({ error: "Failed to fetch filter options" });
    }
  });

  // Equipment comparison endpoint
  app.post("/api/equipment/compare", async (req, res) => {
    try {
      const { equipmentIds } = req.body;
      
      if (!Array.isArray(equipmentIds) || equipmentIds.length < 2 || equipmentIds.length > 5) {
        return res.status(400).json({ error: "Please provide 2-5 equipment IDs for comparison" });
      }
      
      const equipment = await db
        .select()
        .from(equipmentDatabase)
        .where(sql`${equipmentDatabase.id} = ANY(${equipmentIds})`);
      
      res.json(equipment);
    } catch (error) {
      console.error("Error comparing equipment:", error);
      res.status(500).json({ error: "Failed to compare equipment" });
    }
  });

  // Admin/internal routes for scraping
  app.post("/api/admin/equipment/scrape-all", async (req, res) => {
    try {
      // Run scraping in background
      equipmentScraper.scrapeAllManufacturers().catch(console.error);
      
      res.json({ 
        message: "Equipment scraping started in background",
        status: "initiated"
      });
    } catch (error) {
      console.error("Error starting scrape:", error);
      res.status(500).json({ error: "Failed to start scraping" });
    }
  });

  app.post("/api/admin/equipment/scrape-brand", async (req, res) => {
    try {
      const { domain } = req.body;
      
      if (!domain) {
        return res.status(400).json({ error: "Domain is required" });
      }
      
      const count = await equipmentScraper.scrapeSpecificBrand(domain);
      
      res.json({ 
        message: `Successfully scraped ${count} items from ${domain}`,
        count
      });
    } catch (error) {
      console.error("Error scraping brand:", error);
      res.status(500).json({ error: "Failed to scrape brand" });
    }
  });

  // Seed database with sample equipment
  app.post("/api/admin/equipment/seed", async (req, res) => {
    try {
      await seedEquipmentDatabase();
      res.json({ 
        message: "Equipment database seeded successfully",
        status: "completed"
      });
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ error: "Failed to seed database" });
    }
  });

  // Scrape LaundryWizard public data
  app.post("/api/admin/scrape/laundrywizard", async (req, res) => {
    try {
      const { laundryWizardScraper } = await import("../laundrywizard-scraper");
      
      // Scrape public listings
      const listings = await laundryWizardScraper.scrapePublicListings();
      await laundryWizardScraper.saveEnhancedListings(listings);
      
      // Scrape public equipment
      const equipment = await laundryWizardScraper.scrapePublicEquipment();
      await laundryWizardScraper.saveEnhancedEquipment(equipment);
      
      res.json({
        message: "LaundryWizard data scraped and enhanced successfully",
        status: "completed",
        stats: {
          listingsProcessed: listings.length,
          equipmentProcessed: equipment.length
        }
      });
    } catch (error) {
      console.error("Error scraping LaundryWizard:", error);
      res.status(500).json({ error: "Failed to scrape LaundryWizard data" });
    }
  });

  // Scrape BizBuySell laundromat listings
  app.post("/api/admin/scrape/bizbuysell", async (req, res) => {
    try {
      const { bizBuySellScraper } = await import("../bizbuysell-scraper");
      
      console.log("🚀 Starting BizBuySell scraping operation...");
      
      // Scrape BizBuySell laundromat listings
      const listings = await bizBuySellScraper.scrapeLaundromatListings();
      
      if (listings.length > 0) {
        await bizBuySellScraper.saveEnhancedListings(listings);
      }
      
      res.json({
        message: "BizBuySell laundromat data scraped and enhanced successfully",
        status: "completed",
        stats: {
          listingsProcessed: listings.length,
          enhancementsApplied: listings.length,
          estimatedMarketValue: listings.reduce((sum, l) => {
            const price = parseInt(l.askingPrice.replace(/[^\d]/g, '') || '0');
            return sum + price;
          }, 0)
        }
      });
    } catch (error) {
      console.error("Error scraping BizBuySell:", error);
      res.status(500).json({ error: "Failed to scrape BizBuySell data" });
    }
  });

  // Get scraping status/stats
  app.get("/api/admin/equipment/stats", async (req, res) => {
    try {
      const stats = await db
        .select({
          totalEquipment: sql`COUNT(*)`,
          totalBrands: sql`COUNT(DISTINCT brand)`,
          totalCategories: sql`COUNT(DISTINCT category)`,
          averageRating: sql`AVG(CAST(average_rating as DECIMAL))`,
          totalReviews: sql`SUM(total_reviews)`
        })
        .from(equipmentDatabase);
      
      const recentlyAdded = await db
        .select()
        .from(equipmentDatabase)
        .orderBy(desc(equipmentDatabase.createdAt))
        .limit(10);
      
      res.json({
        stats: stats[0],
        recentlyAdded
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });
}