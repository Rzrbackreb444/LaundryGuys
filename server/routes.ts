import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { dualAI } from "./dualAI";

const insertLeadSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  businessName: z.string().min(1),
  businessType: z.string().min(1),
  monthlyRevenue: z.number().min(0),
  creditScore: z.number().min(300).max(850),
  fundingAmount: z.number().min(1000),
  timeInBusiness: z.number().min(0),
  loanPurpose: z.string().min(1)
});

const consultationSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  businessStage: z.string().min(1),
  specificNeeds: z.string().min(1),
  timeline: z.string().min(1),
  budget: z.string().min(1)
});

const activitySchema = z.object({
  leadId: z.number(),
  type: z.string(),
  description: z.string(),
  outcome: z.string().optional()
});

const dualAIRequestSchema = z.object({
  prompt: z.string().min(1),
  context: z.string().optional(),
  taskType: z.enum(['coding', 'analysis', 'creative', 'diagnostic', 'research', 'general']).optional(),
  complexity: z.enum(['low', 'medium', 'high']).optional(),
  preferredModel: z.enum(['claude', 'openai', 'adaptive']).optional()
});

const equipmentDiagnosticSchema = z.object({
  equipmentBrand: z.string().min(1),
  model: z.string().min(1),
  errorCode: z.string().optional(),
  description: z.string().min(1)
});

const locationAnalysisSchema = z.object({
  address: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  zipCode: z.string().min(5),
  radius: z.string().optional()
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Lead management endpoints
  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getAllLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating lead:", error);
        res.status(500).json({ message: "Failed to create lead" });
      }
    }
  });

  app.get("/api/leads/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const lead = await storage.getLeadById(id);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      console.error("Error fetching lead:", error);
      res.status(500).json({ message: "Failed to fetch lead" });
    }
  });

  app.put("/api/leads/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertLeadSchema.partial().parse(req.body);
      const lead = await storage.updateLead(id, validatedData);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error updating lead:", error);
        res.status(500).json({ message: "Failed to update lead" });
      }
    }
  });

  app.delete("/api/leads/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteLead(id);
      if (!success) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ message: "Failed to delete lead" });
    }
  });

  // Activity management endpoints
  app.get("/api/activities", async (req, res) => {
    try {
      const activities = await storage.getAllActivities();
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  app.post("/api/activities", async (req, res) => {
    try {
      const validatedData = activitySchema.parse(req.body);
      const activity = await storage.createActivity(validatedData);
      res.status(201).json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating activity:", error);
        res.status(500).json({ message: "Failed to create activity" });
      }
    }
  });

  app.get("/api/activities/lead/:leadId", async (req, res) => {
    try {
      const leadId = parseInt(req.params.leadId);
      const activities = await storage.getActivitiesByLeadId(leadId);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // Consultation request endpoints
  app.post("/api/consultation-requests", async (req, res) => {
    try {
      const validatedData = consultationSchema.parse(req.body);
      const consultation = await storage.createConsultationRequest(validatedData);
      res.status(201).json(consultation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        console.error("Error creating consultation request:", error);
        res.status(500).json({ message: "Failed to create consultation request" });
      }
    }
  });

  // Dual AI endpoints
  app.post("/api/ai/process", async (req, res) => {
    try {
      const validatedData = dualAIRequestSchema.parse(req.body);
      const result = await dualAI.processRequest(validatedData);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request", errors: error.errors });
      } else {
        console.error("Error processing AI request:", error);
        res.status(500).json({ 
          message: "AI processing failed",
          content: "I apologize, but I'm experiencing technical difficulties. Please try again or contact support if the issue persists.",
          model: 'error',
          confidence: 0.0,
          processing_time: 0
        });
      }
    }
  });

  app.post("/api/ai/diagnose-equipment", async (req, res) => {
    try {
      const validatedData = equipmentDiagnosticSchema.parse(req.body);
      const result = await dualAI.diagnoseEquipment(
        validatedData.equipmentBrand,
        validatedData.model,
        validatedData.errorCode || '',
        validatedData.description
      );
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid diagnostic request", errors: error.errors });
      } else {
        console.error("Error processing equipment diagnostic:", error);
        res.status(500).json({ 
          message: "Equipment diagnostic failed",
          content: "Unable to process equipment diagnostic. Please check your input and try again.",
          model: 'error',
          confidence: 0.0,
          processing_time: 0
        });
      }
    }
  });

  app.post("/api/ai/analyze-location", async (req, res) => {
    try {
      const validatedData = locationAnalysisSchema.parse(req.body);
      const result = await dualAI.analyzeLocation(validatedData);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid location analysis request", errors: error.errors });
      } else {
        console.error("Error processing location analysis:", error);
        res.status(500).json({ 
          message: "Location analysis failed",
          content: "Unable to process location analysis. Please check your input and try again.",
          model: 'error',
          confidence: 0.0,
          processing_time: 0
        });
      }
    }
  });

  // AI health check endpoint
  app.get("/api/ai/health", async (req, res) => {
    try {
      const health = await dualAI.healthCheck();
      res.json({
        status: "ok",
        models: health,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error checking AI health:", error);
      res.status(500).json({ 
        status: "error",
        models: { openai: false, claude: false },
        timestamp: new Date().toISOString()
      });
    }
  });

  // Census API proxy endpoint for location analysis
  app.get("/api/census/:state/:county/:tract", async (req, res) => {
    try {
      const { state, county, tract } = req.params;
      // This would integrate with the existing census API functionality
      // For now, return a placeholder that matches the expected format
      res.json({
        population: Math.floor(Math.random() * 50000) + 25000,
        demographics: {
          medianIncome: Math.floor(Math.random() * 40000) + 35000,
          renterPercentage: Math.floor(Math.random() * 40) + 30,
          hispanicPercentage: Math.floor(Math.random() * 35) + 10,
          householdSize: Math.round((Math.random() * 1.5 + 2.0) * 10) / 10
        }
      });
    } catch (error) {
      console.error("Error fetching census data:", error);
      res.status(500).json({ message: "Failed to fetch census data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}