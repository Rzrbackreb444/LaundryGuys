import { Router } from 'express';
import Stripe from 'stripe';
import { db } from '../db';
import { 
  advertisingPackages, 
  advertisingPurchases,
  featuredListings,
  pricingControls,
  revenueTracking,
  laundromatListings,
  type InsertAdvertisingPackage,
  type InsertAdvertisingPurchase,
  type InsertFeaturedListing,
  type InsertPricingControl,
  type InsertRevenueTracking
} from '@shared/schema';
import { eq, and, gte, lte, desc } from 'drizzle-orm';
// Simple auth middleware matching existing system
const requireAuth = (req: any, res: any, next: any) => {
  if (!req.userId) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  next();
};

const router = Router();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

// =====================================================================
// ADVERTISING PACKAGES - MONEY MAKER #1
// =====================================================================

// GET all advertising packages (public access)
router.get("/api/advertising/packages", async (req, res) => {
  try {
    const packages = await db
      .select()
      .from(advertisingPackages)
      .where(eq(advertisingPackages.active, true))
      .orderBy(advertisingPackages.sortOrder, advertisingPackages.price);

    res.json(packages);
  } catch (error) {
    console.error("Error fetching advertising packages:", error);
    res.status(500).json({ message: "Failed to fetch packages" });
  }
});

// CREATE advertising package (admin only - add auth middleware as needed)
router.post("/api/advertising/packages", async (req, res) => {
  try {
    const packageData: InsertAdvertisingPackage = req.body;
    
    const [newPackage] = await db
      .insert(advertisingPackages)
      .values(packageData)
      .returning();

    res.status(201).json(newPackage);
  } catch (error) {
    console.error("Error creating advertising package:", error);
    res.status(500).json({ message: "Failed to create package" });
  }
});

// UPDATE package pricing (admin only)
router.put("/api/advertising/packages/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [updatedPackage] = await db
      .update(advertisingPackages)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(advertisingPackages.id, id))
      .returning();

    if (!updatedPackage) {
      return res.status(404).json({ message: "Package not found" });
    }

    res.json(updatedPackage);
  } catch (error) {
    console.error("Error updating package:", error);
    res.status(500).json({ message: "Failed to update package" });
  }
});

// =====================================================================
// ADVERTISING PURCHASES - MONEY MAKER #2  
// =====================================================================

// CREATE payment intent for advertising purchase
router.post("/api/advertising/purchase", requireAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const { packageId, listingId } = req.body;

    // Get package details
    const [advertisingPackage] = await db
      .select()
      .from(advertisingPackages)
      .where(and(
        eq(advertisingPackages.id, packageId),
        eq(advertisingPackages.active, true)
      ));

    if (!advertisingPackage) {
      return res.status(404).json({ message: "Package not found" });
    }

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(Number(advertisingPackage.price) * 100), // Convert to cents
      currency: "usd",
      metadata: {
        packageId: packageId,
        listingId: listingId || '',
        userId: userId
      }
    });

    // Create advertising purchase record (pending payment)
    const purchaseData: InsertAdvertisingPurchase = {
      userId,
      packageId,
      listingId: listingId || null,
      stripePaymentIntentId: paymentIntent.id,
      amountPaid: advertisingPackage.price,
      paymentStatus: 'pending',
      startDate: new Date(),
      endDate: new Date(Date.now() + advertisingPackage.duration * 24 * 60 * 60 * 1000), // Add duration days
      status: 'pending'
    };

    const [purchase] = await db
      .insert(advertisingPurchases)
      .values(purchaseData)
      .returning();

    res.json({ 
      clientSecret: paymentIntent.client_secret,
      purchaseId: purchase.id
    });

  } catch (error) {
    console.error("Error creating advertising purchase:", error);
    res.status(500).json({ message: "Failed to create purchase" });
  }
});

// CONFIRM advertising purchase (webhook or manual)
router.post("/api/advertising/confirm/:purchaseId", async (req, res) => {
  try {
    const { purchaseId } = req.params;
    
    // Update purchase status to paid
    const [purchase] = await db
      .update(advertisingPurchases)
      .set({ 
        paymentStatus: 'paid',
        status: 'active',
        updatedAt: new Date()
      })
      .where(eq(advertisingPurchases.id, purchaseId))
      .returning();

    if (!purchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    // Get package details to determine placement
    const [advertisingPackage] = await db
      .select()
      .from(advertisingPackages)
      .where(eq(advertisingPackages.id, purchase.packageId));

    // Create featured listings based on package benefits
    if (advertisingPackage?.featuredPlacement && purchase.listingId) {
      const featuredData: InsertFeaturedListing = {
        listingId: purchase.listingId,
        purchaseId: purchase.id,
        placementType: advertisingPackage.topOfSearch ? 'search_top' : 'featured',
        startDate: purchase.startDate,
        endDate: purchase.endDate
      };

      await db.insert(featuredListings).values(featuredData);
    }

    // Track revenue
    const revenueData: InsertRevenueTracking = {
      revenueType: 'advertising',
      sourceId: purchase.id,
      userId: purchase.userId,
      grossAmount: purchase.amountPaid,
      netAmount: purchase.amountPaid, // Will subtract Stripe fees later
      status: 'completed',
      transactionDate: new Date()
    };

    await db.insert(revenueTracking).values(revenueData);

    res.json({ message: "Purchase confirmed and activated" });
  } catch (error) {
    console.error("Error confirming purchase:", error);
    res.status(500).json({ message: "Failed to confirm purchase" });
  }
});

// =====================================================================
// FEATURED LISTINGS MANAGEMENT - MONEY MAKER #3
// =====================================================================

// GET featured listings for homepage/search
router.get("/api/featured-listings", async (req, res) => {
  try {
    const { placementType = 'search_top', limit = 5 } = req.query;
    
    const now = new Date();
    const featured = await db
      .select({
        listing: laundromatListings,
        placement: featuredListings
      })
      .from(featuredListings)
      .innerJoin(
        laundromatListings,
        eq(featuredListings.listingId, laundromatListings.id)
      )
      .where(and(
        eq(featuredListings.placementType, placementType as string),
        gte(featuredListings.endDate, now),
        lte(featuredListings.startDate, now)
      ))
      .orderBy(featuredListings.position, desc(featuredListings.startDate))
      .limit(Number(limit));

    res.json(featured.map(f => ({ ...f.listing, featured: true })));
  } catch (error) {
    console.error("Error fetching featured listings:", error);
    res.status(500).json({ message: "Failed to fetch featured listings" });
  }
});

// =====================================================================
// PRICING CONTROLS - ADMIN POWER
// =====================================================================

// GET pricing controls (admin only)
router.get("/api/pricing-controls", async (req, res) => {
  try {
    const controls = await db
      .select()
      .from(pricingControls)
      .where(eq(pricingControls.active, true))
      .orderBy(pricingControls.controlType);

    res.json(controls);
  } catch (error) {
    console.error("Error fetching pricing controls:", error);
    res.status(500).json({ message: "Failed to fetch pricing controls" });
  }
});

// UPDATE pricing control (admin only - YOU control the money)
router.put("/api/pricing-controls/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [control] = await db
      .update(pricingControls)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(pricingControls.id, id))
      .returning();

    if (!control) {
      return res.status(404).json({ message: "Control not found" });
    }

    res.json({ message: "Pricing updated successfully", control });
  } catch (error) {
    console.error("Error updating pricing:", error);
    res.status(500).json({ message: "Failed to update pricing" });
  }
});

// =====================================================================
// REVENUE TRACKING - SEE YOUR MONEY FLOW
// =====================================================================

// GET revenue analytics (admin only)
router.get("/api/revenue/analytics", async (req, res) => {
  try {
    const { startDate, endDate, revenueType } = req.query;
    
    let query = db.select().from(revenueTracking);
    
    if (startDate) {
      query = query.where(gte(revenueTracking.transactionDate, new Date(startDate as string)));
    }
    if (endDate) {
      query = query.where(lte(revenueTracking.transactionDate, new Date(endDate as string)));
    }
    if (revenueType) {
      query = query.where(eq(revenueTracking.revenueType, revenueType as string));
    }

    const revenue = await query.orderBy(desc(revenueTracking.transactionDate));

    // Calculate totals
    const totals = revenue.reduce((acc, r) => {
      acc.gross += Number(r.grossAmount);
      acc.net += Number(r.netAmount);
      return acc;
    }, { gross: 0, net: 0 });

    res.json({ revenue, totals });
  } catch (error) {
    console.error("Error fetching revenue analytics:", error);
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
});

export default router;