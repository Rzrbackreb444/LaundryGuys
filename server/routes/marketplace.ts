import { Router } from "express";
import { storage } from "../storage";
import { enterpriseAnalyzer } from "../enterprise-location-analyzer";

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

// POST CREATE LISTING - Premium analysis with real data
router.post("/api/marketplace/listings", async (req: any, res) => {
  try {
    console.log('Starting premium location analysis...');
    
    // Run enterprise-grade location analysis with equipment forecasting
    const analysisResult = await enterpriseAnalyzer.analyzeLocation({
      address: req.body.address,
      city: req.body.city,
      state: req.body.state,
      zipCode: req.body.zipCode,
      askingPrice: req.body.askingPrice,
      grossRevenue: req.body.grossRevenue,
      netIncome: req.body.netIncome,
      // Equipment data for revenue forecasting
      washers: req.body.washers,
      dryers: req.body.dryers,
      equipmentAge: req.body.equipmentAge || 'unknown',
      equipmentBrand: req.body.equipmentBrand || 'unknown', 
      equipmentCondition: req.body.equipmentCondition || 'good',
      hasCardSystem: req.body.hasCardSystem || false,
      hasMobilePayment: req.body.hasMobilePayment || false,
      hasHighEfficiency: req.body.hasHighEfficiency || false,
      hasLargeCapacity: req.body.hasLargeCapacity || false
    });
    
    console.log(`Analysis complete - Grade: ${analysisResult.grade}, Risk: ${analysisResult.riskLevel}`);
    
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
      // REAL ANALYSIS DATA
      analysisScore: analysisResult.score.overall,
      analysisGrade: analysisResult.grade,
      riskLevel: analysisResult.riskLevel,
      demographicScore: analysisResult.score.demographic,
      competitionScore: analysisResult.score.competition,
      accessibilityScore: analysisResult.score.accessibility,
      growthPotentialScore: analysisResult.score.economic,
      riskFactors: JSON.stringify(analysisResult.moneyPitFactors),
      marketAnalysis: JSON.stringify({
        strengths: analysisResult.analysis.strengths,
        concerns: analysisResult.analysis.concerns,
        recommendations: analysisResult.analysis.recommendations,
        demographics: analysisResult.demographics,
        competition: analysisResult.competition,
        outlook: analysisResult.investmentOutlook
      }),
      status: 'active'
    });

    res.status(201).json({
      listing,
      analysis: analysisResult
    });
  } catch (error: any) {
    console.error("Error creating listing:", error);
    res.status(500).json({ message: "Failed to create listing: " + error.message });
  }
});

export default router;