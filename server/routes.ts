import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

// Initialize OpenAI if API key is available
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Simple auth endpoint - return mock user for now
  app.get('/api/auth/user', async (req: any, res) => {
    // Return a mock authenticated user for development
    const mockUser = {
      id: "dev-user-123",
      email: "dev@laundryguys.net",
      firstName: "Development",
      lastName: "User",
      profileImageUrl: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    res.json(mockUser);
  });

  // CRM Routes
  app.post("/api/crm/leads", async (req, res) => {
    try {
      const lead = await storage.createCrmLead(req.body);
      res.json(lead);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/crm/leads", async (req, res) => {
    try {
      const leads = await storage.getCrmLeads();
      res.json(leads);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/crm/leads/:id", async (req, res) => {
    try {
      const lead = await storage.updateCrmLead(req.params.id, req.body);
      res.json(lead);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/crm/leads/:id", async (req, res) => {
    try {
      await storage.deleteCrmLead(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/crm/activities", async (req, res) => {
    try {
      const activity = await storage.createCrmActivity(req.body);
      res.json(activity);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/crm/activities", async (req, res) => {
    try {
      const activities = await storage.getCrmActivities();
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Location Analysis Routes
  app.post("/api/location-analysis", async (req, res) => {
    try {
      const analysis = await storage.createLocationAnalysis(req.body);
      res.json(analysis);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/location-analysis", async (req, res) => {
    try {
      const analyses = await storage.getLocationAnalyses();
      res.json(analyses);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Equipment Configuration Routes
  app.post("/api/equipment-configurations", async (req, res) => {
    try {
      const config = await storage.createEquipmentConfiguration(req.body);
      res.json(config);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Funding Application Routes
  app.post("/api/funding-applications", async (req, res) => {
    try {
      const application = await storage.createFundingApplication(req.body);
      res.json(application);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Consultation Request Routes
  app.post("/api/consultation-requests", async (req, res) => {
    try {
      const request = await storage.createConsultationRequest(req.body);
      res.json(request);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Token Management Routes
  app.get("/api/tokens/balance", async (req, res) => {
    try {
      const userId = "dev-user-123"; // Mock user ID
      const balance = await storage.getTokenBalance(userId);
      res.json({ balance });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/tokens/spend", async (req, res) => {
    try {
      const userId = "dev-user-123"; // Mock user ID
      const { amount, description, category } = req.body;
      
      const transaction = await storage.spendTokens(userId, amount, description, category);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/tokens/add", async (req, res) => {
    try {
      const userId = "dev-user-123"; // Mock user ID
      const { amount, description, transactionId } = req.body;
      
      const transaction = await storage.addTokens(userId, amount, description, transactionId);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/tokens/transactions", async (req, res) => {
    try {
      const userId = "dev-user-123"; // Mock user ID
      const transactions = await storage.getTokenTransactions(userId);
      res.json(transactions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Business Project Routes
  app.get("/api/projects", async (req, res) => {
    try {
      const userId = "dev-user-123"; // Mock user ID
      const projects = await storage.getUserProjects(userId);
      res.json(projects);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const project = await storage.createProject(req.body);
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/projects/:id/progress", async (req, res) => {
    try {
      const { progress, status } = req.body;
      const project = await storage.updateProjectProgress(req.params.id, progress, status);
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // AI Analysis Routes
  app.post("/api/ai/sentiment-analysis", async (req, res) => {
    if (!openai) {
      return res.status(500).json({ message: "OpenAI API not configured" });
    }

    try {
      const { text } = req.body;
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // Latest OpenAI model
        messages: [
          {
            role: "system",
            content: "Analyze sentiment and provide rating (1-5) and confidence (0-1). Respond with JSON: { 'rating': number, 'confidence': number }"
          },
          {
            role: "user",
            content: text
          }
        ],
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      res.json({
        rating: Math.max(1, Math.min(5, Math.round(result.rating || 3))),
        confidence: Math.max(0, Math.min(1, result.confidence || 0.5))
      });
    } catch (error: any) {
      res.status(500).json({ message: "AI analysis failed: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}