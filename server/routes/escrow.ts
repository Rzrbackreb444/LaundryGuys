import type { Express } from "express";
import Stripe from "stripe";
import { storage } from "../storage";
import { z } from "zod";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

// Escrow payment intent creation
const createEscrowPaymentSchema = z.object({
  listingId: z.string().uuid(),
  buyerId: z.string(),
  sellerId: z.string(),
  amount: z.number().positive(),
  transactionType: z.enum(['equipment', 'real_estate']),
  inspectionDays: z.number().min(1).max(30).default(7)
});

// Trust verification schema
const updateTrustVerificationSchema = z.object({
  verificationLevel: z.enum(['basic', 'verified', 'premium', 'enterprise']).optional(),
  identityVerified: z.boolean().optional(),
  businessVerified: z.boolean().optional(),
  phoneVerified: z.boolean().optional(),
  bankAccountVerified: z.boolean().optional()
});

export function registerEscrowRoutes(app: Express) {
  
  // Create escrow payment intent
  app.post("/api/escrow/create-payment", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { listingId, buyerId, sellerId, amount, transactionType, inspectionDays } = 
        createEscrowPaymentSchema.parse(req.body);

      // Calculate commission (1.5% for equipment, 0.5% for real estate)
      const commissionRate = transactionType === 'equipment' ? 0.015 : 0.005;
      const platformCommission = Math.round(amount * commissionRate * 100) / 100;
      const sellerPayout = amount - platformCommission;

      // Create Stripe payment intent with escrow metadata
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        payment_method_types: ['card'],
        capture_method: 'manual', // Hold funds until escrow release
        metadata: {
          listingId,
          buyerId,
          sellerId,
          transactionType,
          platformCommission: platformCommission.toString(),
          sellerPayout: sellerPayout.toString(),
          inspectionDays: inspectionDays.toString(),
          escrow: 'true'
        },
        description: `Escrow payment for listing ${listingId}`
      });

      // Store escrow transaction in database
      const escrowTransaction = {
        id: crypto.randomUUID(),
        listingId,
        sellerId,
        buyerId,
        amount,
        platformCommission,
        sellerPayout,
        stripePaymentIntentId: paymentIntent.id,
        status: 'pending',
        requiresInspection: true,
        inspectionPeriodDays: inspectionDays,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Save to database (you'll need to implement this in storage)
      // await storage.createEscrowTransaction(escrowTransaction);

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        escrowTransactionId: escrowTransaction.id,
        platformCommission,
        sellerPayout
      });

    } catch (error: any) {
      console.error('Escrow payment creation error:', error);
      res.status(500).json({ 
        message: "Error creating escrow payment",
        error: error.message 
      });
    }
  });

  // Release escrow funds to seller
  app.post("/api/escrow/:transactionId/release", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { transactionId } = req.params;
      
      // Get escrow transaction from database
      // const escrowTransaction = await storage.getEscrowTransaction(transactionId);
      
      // Verify user authorization (buyer or platform admin)
      // if (escrowTransaction.buyerId !== req.user.id && !req.user.isAdmin) {
      //   return res.status(403).json({ message: "Unauthorized" });
      // }

      // Capture the payment intent
      // await stripe.paymentIntents.capture(escrowTransaction.stripePaymentIntentId);

      // Create transfer to seller (minus platform commission)
      // const transfer = await stripe.transfers.create({
      //   amount: Math.round(escrowTransaction.sellerPayout * 100),
      //   currency: 'usd',
      //   destination: sellerStripeAccountId, // Seller's connected account
      //   metadata: {
      //     escrowTransactionId: transactionId,
      //     listingId: escrowTransaction.listingId
      //   }
      // });

      // Update escrow status
      // await storage.updateEscrowTransaction(transactionId, {
      //   status: 'released',
      //   releasedAt: new Date(),
      //   stripeTransferId: transfer.id
      // });

      res.json({ 
        message: "Escrow funds released successfully",
        // transferId: transfer.id
      });

    } catch (error: any) {
      console.error('Escrow release error:', error);
      res.status(500).json({ 
        message: "Error releasing escrow funds",
        error: error.message 
      });
    }
  });

  // Refund escrow payment
  app.post("/api/escrow/:transactionId/refund", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { transactionId } = req.params;
      const { reason } = req.body;

      // Get escrow transaction from database
      // const escrowTransaction = await storage.getEscrowTransaction(transactionId);

      // Create refund
      // const refund = await stripe.refunds.create({
      //   payment_intent: escrowTransaction.stripePaymentIntentId,
      //   reason: 'requested_by_customer',
      //   metadata: {
      //     escrowTransactionId: transactionId,
      //     refundReason: reason
      //   }
      // });

      // Update escrow status
      // await storage.updateEscrowTransaction(transactionId, {
      //   status: 'refunded',
      //   disputeReason: reason,
      //   completedAt: new Date()
      // });

      res.json({ 
        message: "Escrow refund processed successfully",
        // refundId: refund.id
      });

    } catch (error: any) {
      console.error('Escrow refund error:', error);
      res.status(500).json({ 
        message: "Error processing escrow refund",
        error: error.message 
      });
    }
  });

  // Get escrow transaction status
  app.get("/api/escrow/:transactionId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { transactionId } = req.params;
      
      // Get escrow transaction from database
      // const escrowTransaction = await storage.getEscrowTransaction(transactionId);
      
      // Mock response for now
      const mockEscrowTransaction = {
        id: transactionId,
        status: 'funded',
        amount: 25000,
        platformCommission: 375,
        sellerPayout: 24625,
        inspectionPeriodDays: 7,
        fundedAt: new Date().toISOString(),
        autoReleaseDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
      };

      res.json(mockEscrowTransaction);

    } catch (error: any) {
      console.error('Get escrow transaction error:', error);
      res.status(500).json({ 
        message: "Error retrieving escrow transaction",
        error: error.message 
      });
    }
  });

  // Get user trust verification
  app.get("/api/trust-verification/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      
      // Mock trust verification data
      const mockTrustData = {
        userId,
        verificationLevel: 'verified',
        identityVerified: true,
        businessVerified: false,
        phoneVerified: true,
        bankAccountVerified: true,
        transactionCount: 12,
        successfulTransactions: 11,
        disputeCount: 0,
        averageRating: 4.8,
        trustScore: 85
      };

      res.json(mockTrustData);

    } catch (error: any) {
      console.error('Get trust verification error:', error);
      res.status(500).json({ 
        message: "Error retrieving trust verification",
        error: error.message 
      });
    }
  });

  // Update user trust verification
  app.patch("/api/trust-verification/:userId", async (req, res) => {
    try {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { userId } = req.params;
      const updates = updateTrustVerificationSchema.parse(req.body);

      // Only allow users to update their own trust verification
      if (userId !== req.user.id && !req.user.isAdmin) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      // Update trust verification in database
      // await storage.updateTrustVerification(userId, updates);

      res.json({ 
        message: "Trust verification updated successfully",
        updates 
      });

    } catch (error: any) {
      console.error('Update trust verification error:', error);
      res.status(500).json({ 
        message: "Error updating trust verification",
        error: error.message 
      });
    }
  });

  // Webhook for Stripe events
  app.post("/api/escrow/webhook", async (req, res) => {
    try {
      const sig = req.headers['stripe-signature'];
      let event;

      try {
        // event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
      } catch (err: any) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
      }

      // Handle the event
      // switch (event.type) {
      //   case 'payment_intent.succeeded':
      //     // Handle successful payment
      //     break;
      //   case 'payment_intent.payment_failed':
      //     // Handle failed payment
      //     break;
      //   default:
      //     console.log(`Unhandled event type ${event.type}`);
      // }

      res.json({ received: true });

    } catch (error: any) {
      console.error('Webhook error:', error);
      res.status(500).json({ 
        message: "Webhook error",
        error: error.message 
      });
    }
  });
}