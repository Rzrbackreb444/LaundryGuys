import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import marketplaceRoutes from "./routes/marketplace";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - required for user authentication
  await setupAuth(app);

  // Auth endpoints
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // **MARKETPLACE ROUTES**
  app.use('/', marketplaceRoutes);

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