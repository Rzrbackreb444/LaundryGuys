import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema, insertLocationAnalysisSchema } from "@shared/schema";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Location analysis endpoint
  app.post("/api/location-analysis", async (req, res) => {
    try {
      const validatedData = insertLocationAnalysisSchema.parse(req.body);
      
      // Simulate analysis process - in production, this would call real demographic APIs
      const analysisResult = {
        id: nanoid(),
        ...validatedData,
        userId: req.user?.id || null, // Add user ID if authenticated
        status: "completed",
        populationDensity: Math.floor(Math.random() * 10000) + 2000,
        medianIncome: Math.floor(Math.random() * 50000) + 30000,
        rentalPercentage: Math.floor(Math.random() * 40) + 50,
        competitorCount: Math.floor(Math.random() * 5) + 1,
        overallScore: Math.floor(Math.random() * 40) + 60,
        recommendation: "This location shows strong potential based on demographic analysis. Consider the competition level when negotiating lease terms.",
        analysisData: {
          demographics: {
            totalPopulation: Math.floor(Math.random() * 50000) + 20000,
            households: Math.floor(Math.random() * 20000) + 8000,
            averageHouseholdSize: (Math.random() * 1.5 + 2.0).toFixed(2)
          }
        },
        creditsUsed: 25,
        createdAt: new Date()
      };

      // Store analysis result
      const analysis = await storage.createLocationAnalysis(analysisResult);
      
      console.log(`Location Analysis: ${validatedData.address}, ${validatedData.city}, ${validatedData.state}`);
      
      res.json(analysis);
    } catch (error) {
      console.error("Location analysis error:", error);
      res.status(400).json({ 
        error: "Invalid request data",
        details: error.message 
      });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactRequestSchema.parse(req.body);
      
      const contactRequest = {
        id: nanoid(),
        ...validatedData,
        createdAt: new Date()
      };

      const contact = await storage.createContactRequest(contactRequest);
      
      console.log(`Contact Request: ${validatedData.name} - ${validatedData.subject}`);
      
      res.json({ success: true, id: contact.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ 
        error: "Invalid request data",
        details: error.message 
      });
    }
  });

  // Get user's analysis history (for authenticated users)
  app.get("/api/my-analyses", async (req, res) => {
        message: "Application prepared successfully"
      });
    } catch (error) {
      console.error("Error capturing lead:", error);
      res.status(400).json({ 
        message: "Error capturing lead information",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get recent leads for notifications
  app.get("/api/leads/recent", async (req, res) => {
    try {
      const leads = await storage.getRecentLeads(10);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching recent leads:", error);
      res.status(500).json({ message: "Error fetching leads" });
    }
  });

  // Update lead status (for follow-up tracking)
  app.patch("/api/leads/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      
      const updatedLead = await storage.updateLead(id, {
        status: status,
        followUpNotes: notes,
        lastContactDate: new Date().toISOString()
      });
      
      console.log(`📞 LEAD UPDATE: ${id} - Status: ${status}`);
      res.json(updatedLead);
    } catch (error) {
      console.error("Error updating lead status:", error);
      res.status(400).json({ message: "Error updating lead" });
    }
  });

  // Get lead qualification results
  app.get("/api/leads/:id/qualification", async (req, res) => {
    try {
      const lead = await storage.getLeadById(req.params.id);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }

      const qualificationResults = qualifyLead({
        annualRevenue: lead.annualRevenue,
        timeInBusiness: lead.timeInBusiness,
        creditScore: lead.creditScore || 0,
        businessType: lead.businessType,
      });

      res.json(qualificationResults);
    } catch (error) {
      console.error("Error getting qualification:", error);
      res.status(500).json({ 
        message: "Failed to get qualification results",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Create consultation request
  app.post("/api/consultation-requests", async (req, res) => {
    try {
      const validatedData = insertConsultationRequestSchema.parse(req.body);
      const request = await storage.createConsultationRequest(validatedData);
      
      // Log submission for notification
      console.log(`NEW CONSULTATION REQUEST: ${request.firstName} ${request.lastName} (${request.email}) - ${request.financingNeed}`);
      
      res.json({
        message: "Consultation request submitted successfully",
        request,
      });
    } catch (error) {
      console.error("Error creating consultation request:", error);
      res.status(400).json({ 
        message: "Invalid consultation request data",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all leads (for admin/internal use)
  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ 
        message: "Failed to fetch leads",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all consultation requests (for admin/internal use)
  app.get("/api/consultation-requests", async (req, res) => {
    try {
      const requests = await storage.getConsultationRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching consultation requests:", error);
      res.status(500).json({ 
        message: "Failed to fetch consultation requests",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
