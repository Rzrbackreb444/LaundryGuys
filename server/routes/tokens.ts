import { Router } from "express";
import { storage } from "../storage";
import { z } from "zod";

const router = Router();

// Get user token balance
router.get("/balance", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    let tokens = await storage.getUserTokens(req.session.userId);
    
    if (!tokens) {
      // Create initial token balance for new users (100 tokens)
      tokens = await storage.createUserTokens({
        userId: req.session.userId,
        balance: 100,
        totalEarned: 100,
        totalSpent: 0
      });
    }

    res.json(tokens);
  } catch (error) {
    console.error("Error fetching token balance:", error);
    res.status(500).json({ error: "Failed to fetch token balance" });
  }
});

// Get token transactions
router.get("/transactions", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const transactions = await storage.getTokenTransactions(req.session.userId);
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching token transactions:", error);
    res.status(500).json({ error: "Failed to fetch token transactions" });
  }
});

// Get token pricing
router.get("/pricing", async (req, res) => {
  try {
    const pricing = await storage.getTokenPricing();
    res.json(pricing);
  } catch (error) {
    console.error("Error fetching token pricing:", error);
    res.status(500).json({ error: "Failed to fetch token pricing" });
  }
});

// Spend tokens
const spendTokensSchema = z.object({
  amount: z.number().positive(),
  source: z.string(),
  description: z.string(),
  referenceId: z.string().optional(),
});

router.post("/spend", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { amount, source, description, referenceId } = spendTokensSchema.parse(req.body);
    
    const success = await storage.spendTokens(req.session.userId, amount, source, description, referenceId);
    
    if (!success) {
      return res.status(400).json({ error: "Insufficient tokens" });
    }

    const updatedTokens = await storage.getUserTokens(req.session.userId);
    res.json({ success: true, tokens: updatedTokens });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid request data", details: error.errors });
    }
    console.error("Error spending tokens:", error);
    res.status(500).json({ error: "Failed to spend tokens" });
  }
});

// Add tokens (purchase)
const addTokensSchema = z.object({
  amount: z.number().positive(),
  source: z.string().default("purchase"),
  description: z.string().default("Token purchase"),
});

router.post("/add", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { amount, source, description } = addTokensSchema.parse(req.body);
    
    const updatedTokens = await storage.addTokens(req.session.userId, amount, source, description);
    res.json({ success: true, tokens: updatedTokens });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid request data", details: error.errors });
    }
    console.error("Error adding tokens:", error);
    res.status(500).json({ error: "Failed to add tokens" });
  }
});

export default router;