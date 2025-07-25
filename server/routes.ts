import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationRequest, insertLocationAnalysis, insertCrmLead, insertCrmActivity } from "@shared/schema";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Location analysis endpoint
  app.post("/api/location-analysis", async (req, res) => {
    try {
      const validatedData = insertLocationAnalysis.parse(req.body);
      
      // Simulate professional analysis - in production, integrate with Census API
      const analysisResult = {
        id: nanoid(),
        ...validatedData,
        userId: null, // Add user authentication later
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

      const analysis = await storage.createLocationAnalysis(analysisResult);
      
      console.log(`🎯 Location Analysis: ${validatedData.address}, ${validatedData.city}, ${validatedData.state}`);
      
      res.json(analysis);
    } catch (error) {
      console.error("Location analysis error:", error);
      res.status(400).json({ 
        error: "Invalid request data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertConsultationRequest.parse(req.body);
      
      const contactRequest = {
        id: nanoid(),
        ...validatedData,
        createdAt: new Date()
      };

      const contact = await storage.createConsultationRequest(contactRequest);
      
      console.log(`📧 Consultation Request: ${validatedData.userId} - ${validatedData.consultationType}`);
      
      res.json({ success: true, id: contact.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ 
        error: "Invalid request data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get all contact requests (for admin)
  app.get("/api/contact-requests", async (req, res) => {
    try {
      const requests = await storage.getUserConsultationRequests("admin");
      res.json(requests);
    } catch (error) {
      console.error("Error fetching contact requests:", error);
      res.status(500).json({ error: "Failed to fetch contact requests" });
    }
  });

  // CRM Lead endpoints
  app.post("/api/crm/leads", async (req, res) => {
    try {
      const validatedData = insertCrmLead.parse(req.body);
      const lead = await storage.createCrmLead({
        id: nanoid(),
        ...validatedData,
      });
      
      console.log(`🎯 CRM Lead Created: ${validatedData.name} - ${validatedData.email}`);
      res.json(lead);
    } catch (error) {
      console.error("CRM lead creation error:", error);
      res.status(400).json({ 
        error: "Invalid lead data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/crm/leads", async (req, res) => {
    try {
      const leads = await storage.getCrmLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching CRM leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.patch("/api/crm/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedLead = await storage.updateCrmLead(id, updates);
      
      console.log(`🔄 CRM Lead Updated: ${id}`);
      res.json(updatedLead);
    } catch (error) {
      console.error("CRM lead update error:", error);
      res.status(400).json({ 
        error: "Failed to update lead",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // CRM Activity endpoints
  app.post("/api/crm/activities", async (req, res) => {
    try {
      const validatedData = insertCrmActivity.parse(req.body);
      const activity = await storage.createCrmActivity({
        id: nanoid(),
        ...validatedData,
      });
      
      console.log(`📝 CRM Activity Created: ${validatedData.activityType} - ${validatedData.subject}`);
      res.json(activity);
    } catch (error) {
      console.error("CRM activity creation error:", error);
      res.status(400).json({ 
        error: "Invalid activity data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/crm/activities", async (req, res) => {
    try {
      const { leadId } = req.query;
      const activities = leadId 
        ? await storage.getCrmActivitiesForLead(leadId as string)
        : await storage.getAllCrmActivities();
      res.json(activities);
    } catch (error) {
      console.error("Error fetching CRM activities:", error);
      res.status(500).json({ error: "Failed to fetch activities" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}