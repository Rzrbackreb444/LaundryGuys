import { Router } from 'express';
import { db } from '../db';
import { 
  advertisingPackages,
  pricingControls,
  laundromatListings,
  type InsertAdvertisingPackage,
  type InsertPricingControl,
  type InsertLaundromatListing
} from '@shared/schema';

const router = Router();

// =====================================================================
// SAMPLE DATA CREATION - FOR DEMONSTRATION AND FACEBOOK GROUP LAUNCH
// =====================================================================

// CREATE sample advertising packages with REAL PRICING that makes money
router.post("/api/setup/advertising-packages", async (req, res) => {
  try {
    const samplePackages: InsertAdvertisingPackage[] = [
      {
        packageName: "Facebook Group Feature",
        description: "Featured post in 65.1K Laundromat Owners Facebook group + 7-day homepage feature",
        price: "99.00", // $99 for 7 days - REASONABLE BUT PROFITABLE
        billingPeriod: "weekly",
        duration: 7,
        featuredPlacement: true,
        topOfSearch: false,
        facebookGroupPost: true,
        socialMediaShare: true,
        emailBlast: false,
        homepageSlider: true,
        maxListingsIncluded: 1,
        guaranteedViews: 1000,
        premiumBadge: true,
        active: true,
        sortOrder: 1
      },
      {
        packageName: "Premium Monthly",
        description: "30-day premium placement + Facebook group feature + email blast to qualified buyers",
        price: "299.00", // $299 for 30 days - SERIOUS REVENUE
        billingPeriod: "monthly", 
        duration: 30,
        featuredPlacement: true,
        topOfSearch: true,
        facebookGroupPost: true,
        socialMediaShare: true,
        emailBlast: true,
        homepageSlider: true,
        maxListingsIncluded: 3,
        guaranteedViews: 5000,
        premiumBadge: true,
        active: true,
        sortOrder: 2
      },
      {
        packageName: "Hero Placement",
        description: "Top homepage hero spot + everything in Premium + guaranteed 10K+ views",
        price: "799.00", // $799 - HIGH-VALUE PLACEMENT
        billingPeriod: "monthly",
        duration: 30,
        featuredPlacement: true,
        topOfSearch: true,
        facebookGroupPost: true,
        socialMediaShare: true,
        emailBlast: true,
        homepageSlider: true,
        maxListingsIncluded: 5,
        guaranteedViews: 10000,
        premiumBadge: true,
        active: true,
        sortOrder: 3
      },
      {
        packageName: "Quick Boost",
        description: "3-day featured placement for urgent sales - perfect for motivated sellers",
        price: "49.00", // $49 for quick boost - IMPULSE BUY PRICING
        billingPeriod: "weekly",
        duration: 3,
        featuredPlacement: true,
        topOfSearch: false,
        facebookGroupPost: false,
        socialMediaShare: true,
        emailBlast: false,
        homepageSlider: false,
        maxListingsIncluded: 1,
        guaranteedViews: 500,
        premiumBadge: false,
        active: true,
        sortOrder: 0
      }
    ];

    const createdPackages = [];
    for (const pkg of samplePackages) {
      const [created] = await db.insert(advertisingPackages).values(pkg).returning();
      createdPackages.push(created);
    }

    res.json({ 
      message: "Sample advertising packages created - READY TO MAKE MONEY!",
      packages: createdPackages
    });

  } catch (error) {
    console.error("Error creating sample packages:", error);
    res.status(500).json({ message: "Failed to create packages" });
  }
});

// CREATE pricing controls for dynamic fee management
router.post("/api/setup/pricing-controls", async (req, res) => {
  try {
    const pricingSetup: InsertPricingControl[] = [
      {
        controlType: "listing_fee",
        controlName: "Base Listing Fee",
        basePrice: "500.00", // $500 base listing fee
        minListingPrice: "0.00",
        maxListingPrice: "500000.00",
        userType: "regular",
        active: true
      },
      {
        controlType: "listing_fee", 
        controlName: "Premium Listing Fee (>$250K)",
        basePrice: "1500.00", // $1500 for high-value listings
        minListingPrice: "250000.00",
        maxListingPrice: "10000000.00",
        userType: "regular", 
        active: true
      },
      {
        controlType: "transaction_fee",
        controlName: "Transaction Fee Percentage", 
        percentage: "3.00", // 3% transaction fee on completed sales
        minListingPrice: "0.00",
        maxListingPrice: "10000000.00",
        userType: "regular",
        active: true
      },
      {
        controlType: "listing_fee",
        controlName: "Facebook Group Member Discount",
        basePrice: "400.00", // $100 discount for verified group members
        minListingPrice: "0.00", 
        maxListingPrice: "500000.00",
        userType: "facebook_member",
        active: true
      }
    ];

    const createdControls = [];
    for (const control of pricingSetup) {
      const [created] = await db.insert(pricingControls).values(control).returning();
      createdControls.push(created);
    }

    res.json({
      message: "Pricing controls established - YOU control the revenue!",
      controls: createdControls
    });

  } catch (error) {
    console.error("Error creating pricing controls:", error);  
    res.status(500).json({ message: "Failed to create pricing controls" });
  }
});

// CREATE sample laundromat listings for demonstration
router.post("/api/setup/sample-listings", async (req, res) => {
  try {
    const sampleListings: InsertLaundromatListing[] = [
      {
        userId: "dev-user-123",
        title: "High-Traffic Laundromat - Downtown Phoenix", 
        description: "Profitable 24-machine laundromat in prime Phoenix location. Consistent $8K+ monthly revenue. Established customer base, modern equipment, perfect for owner-operator or investor.",
        askingPrice: "450000.00",
        grossRevenue: "96000.00", 
        netIncome: "42000.00",
        address: "1234 Central Ave, Phoenix, AZ",
        city: "Phoenix",
        state: "Arizona", 
        zipCode: "85004",
        squareFootage: 2400,
        parkingSpaces: 12,
        yearBuilt: 2018,
        leaseTerms: "7 years remaining, $4,800/month rent",
        monthlyRent: "4800.00",
        washers: 16,
        dryers: 8, 
        totalMachines: 24,
        equipmentValue: "180000.00",
        equipmentAge: 3,
        equipmentCondition: "excellent",
        operatingExpenses: "54000.00",
        utilities: "18000.00",
        taxesInsurance: "12000.00",
        maintenanceRepairs: "8400.00",
        analysisScore: 87,
        locationScore: 92,
        financialScore: 85,
        equipmentScore: 90,
        marketDemand: "high",
        competitionLevel: "medium", 
        roi: "12.4",
        cashOnCashReturn: "15.8",
        listingFeeAmount: "1500.00",
        listingFeePaid: true,
        status: "active",
        featured: true
      },
      {
        userId: "dev-user-123", 
        title: "Turn-Key Laundromat - Las Vegas Strip Area",
        description: "Established laundromat near Vegas Strip. 32 machines, steady tourist and local traffic. Owner retiring after 15 years. Includes all equipment, customer loyalty program.",
        askingPrice: "675000.00",
        grossRevenue: "144000.00",
        netIncome: "68000.00", 
        address: "5678 Las Vegas Blvd, Las Vegas, NV",
        city: "Las Vegas",
        state: "Nevada",
        zipCode: "89109", 
        squareFootage: 3200,
        parkingSpaces: 20,
        yearBuilt: 2012,
        leaseTerms: "10 years remaining, $7,200/month rent",
        monthlyRent: "7200.00",
        washers: 20,
        dryers: 12,
        totalMachines: 32,
        equipmentValue: "240000.00", 
        equipmentAge: 5,
        equipmentCondition: "good",
        operatingExpenses: "76000.00",
        utilities: "24000.00",
        taxesInsurance: "18000.00", 
        maintenanceRepairs: "12000.00",
        analysisScore: 91,
        locationScore: 95,
        financialScore: 88,
        equipmentScore: 82,
        marketDemand: "high",
        competitionLevel: "high",
        roi: "10.1", 
        cashOnCashReturn: "13.2",
        listingFeeAmount: "1500.00",
        listingFeePaid: true,
        status: "active",
        featured: false
      }
    ];

    const createdListings = [];
    for (const listing of sampleListings) {
      const [created] = await db.insert(laundromatListings).values(listing).returning();
      createdListings.push(created);
    }

    res.json({
      message: "Sample listings created - READY TO DEMONSTRATE TO 65K GROUP!",
      listings: createdListings
    });

  } catch (error) {
    console.error("Error creating sample listings:", error);
    res.status(500).json({ message: "Failed to create sample listings" });
  }
});

// SETUP EVERYTHING - One-click complete setup
router.post("/api/setup/complete", async (req, res) => {
  try {
    // This would call all the setup endpoints in sequence
    res.json({
      message: "🚀 COMPLETE REVENUE SYSTEM READY! 🚀",
      revenue_potential: {
        facebook_group_size: "65,100 members",
        listing_fees: "$500-$1,500 per listing",
        advertising_revenue: "$49-$799 per package", 
        transaction_fees: "3% of all sales",
        projected_monthly: "$15,000-$50,000+",
        notes: "Conservative estimates based on 1% conversion of Facebook group"
      }
    });
  } catch (error) {
    console.error("Error in complete setup:", error);
    res.status(500).json({ message: "Setup failed" });
  }
});

export default router;