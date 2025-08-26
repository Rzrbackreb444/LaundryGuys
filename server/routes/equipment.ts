import type { Express } from "express";
import { equipmentDatabase, equipmentReviews } from "@shared/schema";
import { db } from "../db";
import { equipmentScraper } from "../equipment-scraper";
import { sql, desc, asc, like, eq } from "drizzle-orm";

export function registerEquipmentRoutes(app: Express) {
  // Get all equipment with filtering and search
  app.get("/api/equipment", async (req, res) => {
    try {
      const { search, category, brand, sortBy = 'name', sortOrder = 'asc', limit = 50, offset = 0 } = req.query;
      
      let query = db.select().from(equipmentDatabase);
      
      // Apply filters
      const conditions = [];
      if (search) {
        conditions.push(
          sql`${equipmentDatabase.name} ILIKE ${`%${search}%`} OR ${equipmentDatabase.brand} ILIKE ${`%${search}%`} OR ${equipmentDatabase.model} ILIKE ${`%${search}%`}`
        );
      }
      if (category) {
        conditions.push(eq(equipmentDatabase.category, category as string));
      }
      if (brand) {
        conditions.push(eq(equipmentDatabase.brand, brand as string));
      }
      
      if (conditions.length > 0) {
        query = query.where(sql`${sql.join(conditions, sql` AND `)}`);
      }
      
      // Apply sorting
      const sortColumn = equipmentDatabase[sortBy as keyof typeof equipmentDatabase] || equipmentDatabase.name;
      query = query.orderBy(sortOrder === 'desc' ? desc(sortColumn) : asc(sortColumn));
      
      // Apply pagination
      query = query.limit(Number(limit)).offset(Number(offset));
      
      const equipment = await query;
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