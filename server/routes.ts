import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertConsultationRequestSchema } from "@shared/schema";
import { qualifyLead } from "../client/src/lib/qualification-logic";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create lead with attribution tracking
  app.post("/api/leads", async (req, res) => {
    try {
      // Generate unique tracking ID for attribution
      const trackingId = nanoid(12);
      
      const leadData = {
        ...req.body,
        id: nanoid(),
        trackingId: trackingId,
        source: req.body.source || 'website',
        timestamp: new Date().toISOString(),
        followUpScheduled: false,
        partnerNotified: false
      };

      // Store lead in our system first
      const lead = await storage.createLead(leadData);
      
      // Log lead capture for immediate notification
      console.log(`🎯 NEW LEAD CAPTURED: ${leadData.fullName || leadData.contactName} (${leadData.email})`);
      console.log(`   Tracking ID: ${trackingId}`);
      console.log(`   Partner: ${leadData.recommendedPartner || 'TBD'}`);
      console.log(`   Amount: ${leadData.loanAmount || leadData.requestedAmount}`);
      console.log(`   Phone: ${leadData.phone || leadData.contactPhone}`);
      
      res.json({
        success: true,
        trackingId: trackingId,
        message: "Lead captured successfully - we'll follow up within 24 hours"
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
