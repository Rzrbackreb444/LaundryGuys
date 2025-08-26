import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import marketplaceRoutes from "./routes/marketplace";
import { registerEquipmentRoutes } from "./routes/equipment";
import { registerAffiliateRoutes } from "./routes/affiliates";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth endpoints - DEV MODE AUTO-LOGIN (BEFORE MIDDLEWARE)
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Auto-login for development
      let user = await storage.getUser('dev-user-123');
      if (!user) {
        user = await storage.upsertUser({
          id: 'dev-user-123',
          email: 'dev@laundryguys.net',
          firstName: 'Development',
          lastName: 'User'
        });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // **MARKETPLACE ROUTES** (BEFORE AUTH MIDDLEWARE)
  app.use('/', marketplaceRoutes);

  // **EQUIPMENT INTELLIGENCE ROUTES**
  registerEquipmentRoutes(app);

  // Auth middleware - setup after marketplace routes
  await setupAuth(app);

  // **AFFILIATE PARTNERSHIP ROUTES** (after auth setup)
  registerAffiliateRoutes(app);

  // **CONTACT FORM ENDPOINT**
  app.post('/api/contact', async (req, res) => {
    try {
      const submission = await storage.createContactSubmission(req.body);
      res.json({ message: 'Contact submission received', id: submission.id });
    } catch (error: any) {
      console.error('Error submitting contact form:', error);
      res.status(500).json({ message: 'Failed to submit contact form' });
    }
  });

  // **FUNDING APPLICATION ENDPOINT**
  app.post('/api/funding/apply', async (req, res) => {
    try {
      const application = await storage.createFundingApplication(req.body);
      res.json({ 
        message: 'Funding application submitted successfully', 
        id: application.id 
      });
    } catch (error: any) {
      console.error('Error submitting funding application:', error);
      res.status(500).json({ message: 'Failed to submit funding application' });
    }
  });

  // **FACEBOOK ADVERTISING PACKAGES**
  app.get('/api/advertising/packages', async (req, res) => {
    try {
      const packages = await storage.getFacebookAdvertisingPackages();
      res.json(packages);
    } catch (error: any) {
      console.error('Error fetching advertising packages:', error);
      res.status(500).json({ message: 'Failed to fetch advertising packages' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}