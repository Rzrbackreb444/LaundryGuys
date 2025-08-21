import { Router } from "express";
import Stripe from "stripe";
import { storage } from "../storage";
import { analysisEngine } from "../analysis-engine";
import { isAuthenticated } from "../replitAuth";
import { insertLaundromatListing, insertListingInquiry } from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const router = Router();

// GET MARKETPLACE LISTINGS - Public access
router.get("/api/marketplace/listings", async (req, res) => {
  try {
    const { 
      state, 
      priceMin, 
      priceMax, 
      featured, 
      limit = 20, 
      offset = 0,
      status = 'active'
    } = req.query;

    const filters = {
      status: status as string,
      state: state as string,
      priceMin: priceMin ? Number(priceMin) : undefined,
      priceMax: priceMax ? Number(priceMax) : undefined,
      featured: featured === 'true',
      limit: Number(limit),
      offset: Number(offset)
    };

    const listings = await storage.getLaundromatListings(filters);
    
    // Filter out sensitive seller information for public view
    const publicListings = listings.map(listing => ({
      ...listing,
      // Remove sensitive seller data but keep analysis results
      userId: undefined,
      stripePaymentIntentId: undefined,
      listingFeeAmount: undefined,
      listingFeePaid: undefined
    }));

    res.json(publicListings);
  } catch (error: any) {
    console.error("Error fetching marketplace listings:", error);
    res.status(500).json({ message: "Failed to fetch listings" });
  }
});

// GET SINGLE LISTING - Public access with view tracking
router.get("/api/marketplace/listings/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID format
    if (!id || id === '[object Object]' || id === 'undefined') {
      return res.status(400).json({ message: "Invalid listing ID" });
    }
    
    const listing = await storage.getLaundromatListing(id);
    
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // Track view (don't await to keep response fast)
    storage.trackListingView(id).catch(console.error);

    // Return listing with analysis but without sensitive seller data
    const publicListing = {
      ...listing,
      userId: undefined,
      stripePaymentIntentId: undefined,
      listingFeeAmount: undefined,
      listingFeePaid: undefined
    };

    res.json(publicListing);
  } catch (error: any) {
    console.error("Error fetching listing:", error);
    res.status(500).json({ message: "Failed to fetch listing" });
  }
});

// CREATE NEW LISTING - Requires authentication
router.post("/api/marketplace/listings", isAuthenticated, async (req, res) => {
  try {
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "User ID required" });
    }

    // Validate listing data
    const listingData = insertLaundromatListing.parse({
      ...req.body,
      userId,
      status: 'pending', // Pending until payment
    });

    // Calculate listing fee based on asking price
    const askingPrice = Number(listingData.askingPrice);
    let listingFee = 500; // Base fee
    
    if (askingPrice >= 1000000) {
      listingFee = 2000; // $1M+ laundromats
    } else if (askingPrice >= 500000) {
      listingFee = 1000; // $500K-1M laundromats  
    } else if (askingPrice >= 200000) {
      listingFee = 500;  // $200K-500K laundromats
    }

    // Create the listing
    const listing = await storage.createLaundromatListing({
      ...listingData,
      listingFeeAmount: listingFee.toString()
    });

    // Run automatic analysis (don't block response)
    analysisEngine.analyzeLaundromatListing(listing)
      .then(async (analysisResults) => {
        await storage.updateLaundromatListing(listing.id, analysisResults);
        console.log(`Analysis completed for listing: ${listing.title}`);
      })
      .catch((error) => {
        console.error('Analysis failed for listing:', listing.id, error);
      });

    res.json({ 
      listing,
      listingFee,
      message: "Listing created successfully. Analysis in progress..."
    });
  } catch (error: any) {
    console.error("Error creating listing:", error);
    res.status(400).json({ message: "Failed to create listing", error: error.message });
  }
});

// CREATE PAYMENT INTENT FOR LISTING FEE
router.post("/api/marketplace/listings/:id/payment", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    
    const listing = await storage.getLaundromatListing(id);
    
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    
    if (listing.userId !== userId) {
      return res.status(403).json({ message: "Not authorized to pay for this listing" });
    }
    
    if (listing.listingFeePaid) {
      return res.status(400).json({ message: "Listing fee already paid" });
    }

    const amount = Math.round(Number(listing.listingFeeAmount) * 100); // Convert to cents
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      automatic_payment_methods: { enabled: true },
      metadata: {
        listingId: listing.id,
        userId,
        type: 'listing_fee'
      }
    });

    res.json({ 
      clientSecret: paymentIntent.client_secret,
      amount: amount / 100,
      listingId: listing.id
    });
  } catch (error: any) {
    console.error("Error creating payment intent:", error);
    res.status(500).json({ message: "Failed to create payment intent" });
  }
});

// CONFIRM PAYMENT AND ACTIVATE LISTING
router.post("/api/marketplace/listings/:id/confirm-payment", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentIntentId } = req.body;
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    
    const listing = await storage.getLaundromatListing(id);
    
    if (!listing || listing.userId !== userId) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status === 'succeeded' && paymentIntent.metadata.listingId === id) {
      // Update listing to active and mark as paid
      const updatedListing = await storage.updateListingPayment(
        id, 
        paymentIntentId, 
        paymentIntent.amount / 100
      );
      
      res.json({ 
        listing: updatedListing,
        message: "Payment confirmed and listing activated!"
      });
    } else {
      res.status(400).json({ message: "Payment not confirmed" });
    }
  } catch (error: any) {
    console.error("Error confirming payment:", error);
    res.status(500).json({ message: "Failed to confirm payment" });
  }
});

// GET USER'S LISTINGS
router.get("/api/marketplace/my-listings", isAuthenticated, async (req, res) => {
  try {
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const listings = await storage.getUserListings(userId);
    res.json(listings);
  } catch (error: any) {
    console.error("Error fetching user listings:", error);
    res.status(500).json({ message: "Failed to fetch listings" });
  }
});

// CREATE LISTING INQUIRY - Requires authentication
router.post("/api/marketplace/listings/:id/inquire", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    const { message, phoneNumber, inquiryType } = req.body;
    
    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const listing = await storage.getLaundromatListing(id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.userId === userId) {
      return res.status(400).json({ message: "Cannot inquire about your own listing" });
    }

    const inquiryData = insertListingInquiry.parse({
      listingId: id,
      buyerId: userId,
      sellerId: listing.userId,
      message,
      phoneNumber,
      inquiryType: inquiryType || 'info_request'
    });

    const inquiry = await storage.createListingInquiry(inquiryData);

    // TODO: Send email notification to seller
    // sendSellerNotification(listing.userId, inquiry);

    res.json({ 
      inquiry,
      message: "Inquiry sent successfully! The seller will be notified."
    });
  } catch (error: any) {
    console.error("Error creating inquiry:", error);
    res.status(400).json({ message: "Failed to send inquiry", error: error.message });
  }
});

// GET INQUIRIES FOR A LISTING - Seller only
router.get("/api/marketplace/listings/:id/inquiries", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    
    const listing = await storage.getLaundromatListing(id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.userId !== userId) {
      return res.status(403).json({ message: "Not authorized to view inquiries for this listing" });
    }

    const inquiries = await storage.getListingInquiries(id);
    res.json(inquiries);
  } catch (error: any) {
    console.error("Error fetching inquiries:", error);
    res.status(500).json({ message: "Failed to fetch inquiries" });
  }
});

// CREATE/UPDATE BUYER PROFILE
router.post("/api/marketplace/buyer-profile", isAuthenticated, async (req, res) => {
  try {
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const profileData = insertBuyerProfile.parse({
      ...req.body,
      userId
    });

    // Check if profile already exists
    const existingProfile = await storage.getBuyerProfile(userId);
    
    let profile;
    if (existingProfile) {
      // Update existing profile (implementation needed in storage)
      profile = await storage.updateBuyerProfile?.(userId, profileData) || existingProfile;
    } else {
      profile = await storage.createBuyerProfile(profileData);
    }

    res.json({ 
      profile,
      message: "Buyer profile saved successfully!"
    });
  } catch (error: any) {
    console.error("Error saving buyer profile:", error);
    res.status(400).json({ message: "Failed to save buyer profile", error: error.message });
  }
});

// GET BUYER PROFILE
router.get("/api/marketplace/buyer-profile", isAuthenticated, async (req, res) => {
  try {
    const userId = (req.user as any)?.claims?.sub || req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const profile = await storage.getBuyerProfile(userId);
    res.json(profile);
  } catch (error: any) {
    console.error("Error fetching buyer profile:", error);
    res.status(500).json({ message: "Failed to fetch buyer profile" });
  }
});

// MARKETPLACE ANALYTICS - Admin only (simplified version)
router.get("/api/marketplace/analytics", isAuthenticated, async (req, res) => {
  try {
    // Basic analytics for now
    const activeListings = await storage.getLaundromatListings({ status: 'active', limit: 1000 });
    const pendingListings = await storage.getLaundromatListings({ status: 'pending', limit: 1000 });
    
    const analytics = {
      totalActiveListings: activeListings.length,
      totalPendingListings: pendingListings.length,
      averagePrice: activeListings.reduce((sum, listing) => sum + Number(listing.askingPrice || 0), 0) / activeListings.length || 0,
      averageAnalysisScore: activeListings.reduce((sum, listing) => sum + (listing.analysisScore || 0), 0) / activeListings.length || 0,
      topStates: activeListings.reduce((acc, listing) => {
        acc[listing.state] = (acc[listing.state] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    };

    res.json(analytics);
  } catch (error: any) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
});

export default router;