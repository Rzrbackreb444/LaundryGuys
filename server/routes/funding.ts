import type { Express } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { createInsertSchema } from "drizzle-zod";
import { simpleFundingApplications } from "../../shared/schema";

const fundingApplicationSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  ownerName: z.string().min(1, "Owner name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  fundingAmount: z.string().min(1, "Funding amount is required"),
  fundingPurpose: z.string().min(1, "Please select funding purpose"),
  annualRevenue: z.string().min(1, "Annual revenue is required"),
  timeInBusiness: z.string().min(1, "Time in business is required"),
  creditScore: z.string().min(1, "Credit score range is required"),
  collateral: z.string().min(1, "Collateral information is required"),
  businessDescription: z.string().min(50, "Please provide detailed business description (minimum 50 characters)"),
});

export function registerFundingRoutes(app: Express) {
  // Submit funding application
  app.post("/api/funding/applications", async (req, res) => {
    try {
      const validatedData = fundingApplicationSchema.parse(req.body);
      
      // Store the application
      const application = await storage.createSimpleFundingApplication({
        ...validatedData,
        status: "pending",
        submittedAt: new Date(),
      });

      // In a real implementation, this would trigger:
      // - Email notification to Nicholas Kremers
      // - Integration with lender APIs
      // - CRM system updates
      
      res.json({ 
        success: true, 
        applicationId: application.id,
        message: "Application submitted successfully. Nicholas Kremers will contact you within 24 hours."
      });
    } catch (error) {
      console.error("Error submitting funding application:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: "Failed to submit application" 
        });
      }
    }
  });

  // Get funding applications (admin only)
  app.get("/api/funding/applications", async (req, res) => {
    try {
      const applications = await storage.getSimpleFundingApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching funding applications:", error);
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  // Get funding application by ID
  app.get("/api/funding/applications/:id", async (req, res) => {
    try {
      const application = await storage.getSimpleFundingApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      console.error("Error fetching funding application:", error);
      res.status(500).json({ error: "Failed to fetch application" });
    }
  });

  // Update funding application status
  app.patch("/api/funding/applications/:id", async (req, res) => {
    try {
      const { status, notes } = req.body;
      const application = await storage.updateSimpleFundingApplication(req.params.id, {
        status,
        notes,
        updatedAt: new Date(),
      });
      
      if (!application) {
        return res.status(404).json({ error: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      console.error("Error updating funding application:", error);
      res.status(500).json({ error: "Failed to update application" });
    }
  });
}