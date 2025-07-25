import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertConsultationRequestSchema } from "@shared/schema";
import { qualifyLead } from "../client/src/lib/qualification-logic";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create lead and check qualification
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      
      // Create the lead
      const lead = await storage.createLead(validatedData);
      
      // Check qualification using GoKapital's exact requirements
      const qualificationResults = qualifyLead({
        annualRevenue: lead.annualRevenue,
        timeInBusiness: lead.timeInBusiness,
        creditScore: lead.creditScore || 0,
        businessType: lead.businessType,
      });
      
      // Update lead with qualification results
      const updatedLead = await storage.updateLead(lead.id, {
        qualifiedPrograms: qualificationResults.programs.map(p => p.name),
        isQualified: qualificationResults.programs.length > 0,
      });
      
      // Log qualification for notification
      const qualStatus = qualificationResults.programs.length > 0 ? 'QUALIFIED' : 'REVIEW NEEDED';
      console.log(`NEW QUALIFICATION: ${lead.contactName} (${lead.email}) - ${qualStatus} - Programs: ${qualificationResults.programs.map(p => p.name).join(', ')}`);
      
      res.json({
        lead: updatedLead,
        qualification: qualificationResults,
      });
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(400).json({ 
        message: "Invalid lead data provided",
        error: error instanceof Error ? error.message : "Unknown error"
      });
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
