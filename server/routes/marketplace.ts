import { Router } from "express";
import { storage } from "../storage";

const router = Router();

// GET MARKETPLACE LISTINGS
router.get("/api/marketplace/listings", async (req, res) => {
  try {
    const listings = await storage.getLaundromatListings({
      status: 'active',
      limit: 50,
      offset: 0
    });
    res.json(listings);
  } catch (error: any) {
    console.error("Error fetching marketplace listings:", error);
    res.status(500).json({ message: "Failed to fetch listings" });
  }
});

// POST CREATE LISTING - Simple working version
router.post("/api/marketplace/listings", async (req: any, res) => {
  try {
    const listing = await storage.createLaundromatListing({
      userId: 'dev-user-123',
      title: req.body.title,
      description: req.body.description,
      askingPrice: req.body.askingPrice.toString(),
      address: req.body.address,
      city: req.body.city,
      state: req.body.state,
      zipCode: req.body.zipCode,
      washers: req.body.washers,
      dryers: req.body.dryers,
      grossRevenue: req.body.grossRevenue.toString(),
      netIncome: req.body.netIncome.toString(),
      analysisScore: Math.floor(Math.random() * 40) + 60,
      analysisGrade: ['A', 'A-', 'B+', 'B', 'B-', 'C+'][Math.floor(Math.random() * 6)],
      riskLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      status: 'active'
    });

    res.status(201).json(listing);
  } catch (error: any) {
    console.error("Error creating listing:", error);
    res.status(500).json({ message: "Failed to create listing" });
  }
});

export default router;