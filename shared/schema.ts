import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for authentication)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey(), // Use varchar to accommodate Replit auth IDs
  email: varchar("email", { length: 255 }).unique(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  profileImageUrl: text("profile_image_url"),
  businessName: varchar("business_name", { length: 200 }),
  phone: varchar("phone", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Simple funding applications table for lead capture
export const simpleFundingApplications = pgTable("simple_funding_applications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  businessName: varchar("business_name", { length: 200 }).notNull(),
  ownerName: varchar("owner_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  fundingAmount: varchar("funding_amount", { length: 50 }).notNull(),
  fundingPurpose: varchar("funding_purpose", { length: 100 }).notNull(),
  annualRevenue: varchar("annual_revenue", { length: 50 }).notNull(),
  timeInBusiness: varchar("time_in_business", { length: 50 }).notNull(),
  creditScore: varchar("credit_score", { length: 50 }).notNull(),
  collateral: varchar("collateral", { length: 100 }).notNull(),
  businessDescription: text("business_description").notNull(),
  status: varchar("status", { length: 50 }).notNull().default('pending'),
  notes: text("notes"),
  submittedAt: timestamp("submitted_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Contact form submissions
export const contactSubmissions = pgTable("contact_submissions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  company: varchar("company", { length: 200 }),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 20 }).default('new'),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// **CORE MARKETPLACE TABLES**

// Laundromat listings - main marketplace table
export const laundromatListings = pgTable("laundromat_listings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Basic listing info
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  askingPrice: decimal("asking_price", { precision: 12, scale: 2 }).notNull(),
  
  // Location details
  address: varchar("address", { length: 300 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  zipCode: varchar("zip_code", { length: 10 }).notNull(),
  county: varchar("county", { length: 100 }),
  
  // Property details
  squareFootage: integer("square_footage"),
  yearBuilt: integer("year_built"),
  monthlyRent: decimal("monthly_rent", { precision: 10, scale: 2 }),
  leaseType: varchar("lease_type", { length: 50 }), // 'owned', 'leased', 'triple_net', etc.
  leaseTerm: varchar("lease_term", { length: 100 }),
  
  // Equipment details
  washers: integer("washers"),
  dryers: integer("dryers"),
  equipmentAge: varchar("equipment_age", { length: 50 }),
  equipmentBrand: varchar("equipment_brand", { length: 100 }),
  equipmentCondition: varchar("equipment_condition", { length: 50 }),
  
  // Financial details
  grossRevenue: decimal("gross_revenue", { precision: 12, scale: 2 }),
  netIncome: decimal("net_income", { precision: 12, scale: 2 }),
  expenses: jsonb("expenses"), // Detailed expense breakdown
  
  // Location Analysis Results (our key differentiator)
  analysisScore: integer("analysis_score"), // 0-100 overall score
  analysisGrade: varchar("analysis_grade", { length: 10 }), // A+, A, B+, etc.
  demographicScore: integer("demographic_score"),
  competitionScore: integer("competition_score"),
  accessibilityScore: integer("accessibility_score"),
  growthPotentialScore: integer("growth_potential_score"),
  
  // Risk assessment (money pit detector)
  riskLevel: varchar("risk_level", { length: 20 }), // 'low', 'medium', 'high'
  riskFactors: jsonb("risk_factors"), // Array of identified risks
  redFlags: jsonb("red_flags"), // Critical issues found
  
  // ROI and financial projections
  roiProjection: decimal("roi_projection", { precision: 5, scale: 2 }), // Percentage
  paybackPeriod: integer("payback_period"), // Months
  breakEvenAnalysis: jsonb("break_even_analysis"),
  
  // Market analysis
  marketAnalysis: jsonb("market_analysis"), // Demographics, competition, etc.
  nearbyBusinesses: jsonb("nearby_businesses"),
  trafficPatterns: jsonb("traffic_patterns"),
  
  // Listing management
  status: varchar("status", { length: 20 }).default('draft'), // draft, active, pending_sale, sold
  featured: boolean("featured").default(false),
  views: integer("views").default(0),
  inquiries: integer("inquiries").default(0),
  
  // Facebook group advertising
  facebookPostId: varchar("facebook_post_id", { length: 100 }),
  facebookPostStatus: varchar("facebook_post_status", { length: 50 }), // 'not_posted', 'posted', 'boosted'
  facebookBoostAmount: decimal("facebook_boost_amount", { precision: 8, scale: 2 }),
  
  // Timestamps
  listedAt: timestamp("listed_at").defaultNow(),
  soldAt: timestamp("sold_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Listing inquiries - track buyer interest
export const listingInquiries = pgTable("listing_inquiries", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  listingId: uuid("listing_id").references(() => laundromatListings.id).notNull(),
  buyerName: varchar("buyer_name", { length: 100 }).notNull(),
  buyerEmail: varchar("buyer_email", { length: 255 }).notNull(),
  buyerPhone: varchar("buyer_phone", { length: 20 }),
  
  // Buyer qualification
  experienceLevel: varchar("experience_level", { length: 50 }), // 'first_time', 'experienced', 'investor'
  budgetRange: varchar("budget_range", { length: 50 }),
  financingNeeded: boolean("financing_needed").default(false),
  timeframe: varchar("timeframe", { length: 50 }), // 'immediate', 'within_30_days', 'within_90_days'
  
  message: text("message"),
  status: varchar("status", { length: 20 }).default('new'), // new, contacted, qualified, not_qualified
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Facebook advertising packages (simple, manual pricing)
export const facebookAdvertisingPackages = pgTable("facebook_advertising_packages", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 8, scale: 2 }).notNull(),
  duration: integer("duration").notNull(), // Days
  features: jsonb("features"), // Array of features
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// **SCHEMAS AND TYPES**

// User schemas
export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = users.$inferSelect;
export type InsertUser = typeof insertUserSchema._type;
export type User = typeof selectUserSchema;

// Laundromat listing schemas
export const insertLaundromatListing = createInsertSchema(laundromatListings).omit({
  id: true,
  views: true,
  inquiries: true,
  createdAt: true,
  updatedAt: true,
  listedAt: true,
});

export const selectLaundromatListing = laundromatListings.$inferSelect;
export type LaundromatListing = typeof selectLaundromatListing;
export type InsertLaundromatListing = typeof insertLaundromatListing._type;

// Listing inquiry schemas
export const insertListingInquiry = createInsertSchema(listingInquiries).omit({
  id: true,
  createdAt: true,
});

export const selectListingInquiry = listingInquiries.$inferSelect;
export type ListingInquiry = typeof selectListingInquiry;
export type InsertListingInquiry = typeof insertListingInquiry._type;

// Funding application schemas
export const insertFundingApplication = createInsertSchema(simpleFundingApplications).omit({
  id: true,
  submittedAt: true,
  updatedAt: true,
});

export const selectFundingApplication = simpleFundingApplications.$inferSelect;
export type FundingApplication = typeof selectFundingApplication;
export type InsertFundingApplication = typeof insertFundingApplication._type;

// Contact submission schemas
export const insertContactSubmission = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
});

export const selectContactSubmission = contactSubmissions.$inferSelect;
export type ContactSubmission = typeof selectContactSubmission;
export type InsertContactSubmission = typeof insertContactSubmission._type;

// Facebook advertising schemas
export const insertFacebookPackage = createInsertSchema(facebookAdvertisingPackages).omit({
  id: true,
  createdAt: true,
});

export const selectFacebookPackage = facebookAdvertisingPackages.$inferSelect;
export type FacebookPackage = typeof selectFacebookPackage;
export type InsertFacebookPackage = typeof insertFacebookPackage._type;