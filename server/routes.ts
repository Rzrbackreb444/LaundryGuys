import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import Stripe from "stripe";
import OpenAI from "openai";

// Initialize Stripe
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

// Initialize OpenAI if API key is available
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // CRM Routes
  app.post("/api/crm/leads", isAuthenticated, async (req, res) => {
    try {
      const lead = await storage.createCrmLead(req.body);
      res.json(lead);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/crm/leads", isAuthenticated, async (req, res) => {
    try {
      const leads = await storage.getCrmLeads();
      res.json(leads);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.put("/api/crm/leads/:id", isAuthenticated, async (req, res) => {
    try {
      const lead = await storage.updateCrmLead(req.params.id, req.body);
      res.json(lead);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/crm/leads/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteCrmLead(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/crm/activities", isAuthenticated, async (req, res) => {
    try {
      const activity = await storage.createCrmActivity(req.body);
      res.json(activity);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/crm/activities", isAuthenticated, async (req, res) => {
    try {
      const activities = await storage.getCrmActivities();
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Location Analysis Routes (Token-gated)
  app.post("/api/location-analysis", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const tokenCost = 75; // Location analysis costs 75 tokens
      
      // Check token balance and spend tokens
      await storage.spendTokens(userId, tokenCost, "Location Analysis", "analysis");
      
      const analysis = await storage.createLocationAnalysis({
        ...req.body,
        userId
      });
      
      res.json(analysis);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/location-analysis", isAuthenticated, async (req, res) => {
    try {
      const analyses = await storage.getLocationAnalyses();
      res.json(analyses);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Equipment Configuration Routes
  app.post("/api/equipment-configurations", isAuthenticated, async (req, res) => {
    try {
      const config = await storage.createEquipmentConfiguration(req.body);
      res.json(config);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Funding Application Routes
  app.post("/api/funding-applications", isAuthenticated, async (req, res) => {
    try {
      const application = await storage.createFundingApplication(req.body);
      res.json(application);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Consultation Request Routes
  app.post("/api/consultation-requests", isAuthenticated, async (req, res) => {
    try {
      const request = await storage.createConsultationRequest(req.body);
      res.json(request);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // AI Consultation Routes (Premium)
  app.post("/api/ai/consultation", isAuthenticated, async (req: any, res) => {
    if (!openai) {
      return res.status(500).json({ message: "AI consultation not available" });
    }

    try {
      const userId = (req.user as any)?.claims?.sub;
      const tokenCost = 100; // AI consultation costs 100 tokens
      const { question, context } = req.body;
      
      // Check token balance and spend tokens
      await storage.spendTokens(userId, tokenCost, "AI Consultation", "consultation");
      
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // Latest OpenAI model
        messages: [
          {
            role: "system",
            content: "You are Nicholas Kremers, an expert laundromat business consultant with 25+ years experience. Provide practical, actionable advice based on real industry knowledge."
          },
          {
            role: "user",
            content: `Context: ${context || 'General laundromat business question'}\n\nQuestion: ${question}`
          }
        ],
        max_tokens: 1000
      });

      res.json({
        response: response.choices[0].message.content,
        tokensSpent: tokenCost
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Stripe payment routes for token purchases
  app.post("/api/create-payment-intent", isAuthenticated, async (req, res) => {
    try {
      const { amount, description } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          description: description || "Token purchase"
        }
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Token purchase completion
  app.post("/api/tokens/purchase", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const { amount, tokenAmount, paymentIntentId } = req.body;
      
      // Verify payment with Stripe
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({ message: "Payment not completed" });
      }
      
      // Add tokens to user account
      const transaction = await storage.addTokens(
        userId, 
        tokenAmount, 
        `Token purchase - $${amount}`, 
        paymentIntentId
      );
      
      res.json({ transaction });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Token Management Routes
  app.get("/api/tokens/balance", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const balance = await storage.getTokenBalance(userId);
      res.json({ balance });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/tokens/spend", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const { amount, description, category } = req.body;
      
      const transaction = await storage.spendTokens(userId, amount, description, category);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/tokens/transactions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const transactions = await storage.getTokenTransactions(userId);
      res.json(transactions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Revenue tracking endpoint
  app.get("/api/revenue/dashboard", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      
      // Get user's token transactions for revenue calculation
      const transactions = await storage.getTokenTransactions(userId);
      const tokenPurchases = transactions.filter(t => t.type === 'add');
      const tokenSpending = transactions.filter(t => t.type === 'spend');
      
      const totalRevenue = tokenPurchases.reduce((sum, t) => sum + (t.amount * 0.01), 0); // $0.01 per token
      const totalTokensSpent = Math.abs(tokenSpending.reduce((sum, t) => sum + t.amount, 0));
      
      res.json({
        totalRevenue,
        totalTokensSpent,
        transactionCount: transactions.length,
        averageTransactionValue: totalRevenue / (tokenPurchases.length || 1)
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Business Project Routes
  app.get("/api/projects", isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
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