import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User authentication and management
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  stripeCustomerId: varchar("stripe_customer_id"),
  subscriptionStatus: varchar("subscription_status").default("inactive"), // active, inactive, cancelled
  subscriptionTier: varchar("subscription_tier"), // starter, professional, enterprise
  creditsRemaining: integer("credits_remaining").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Location analysis requests
export const locationAnalyses = pgTable("location_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  status: varchar("status").default("pending"), // pending, processing, completed, failed
  
  // Analysis results
  populationDensity: integer("population_density"),
  medianIncome: integer("median_income"),
  rentalPercentage: decimal("rental_percentage", { precision: 5, scale: 2 }),
  competitorCount: integer("competitor_count"),
  overallScore: integer("overall_score"), // 0-100
  recommendation: text("recommendation"),
  analysisData: jsonb("analysis_data"), // Full demographic data
  
  creditsUsed: integer("credits_used").default(25),
  createdAt: timestamp("created_at").defaultNow(),
});

// Stripe payment tracking
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  stripePaymentId: varchar("stripe_payment_id"),
  amount: integer("amount"), // in cents
  creditsAdded: integer("credits_added"),
  status: varchar("status"), // succeeded, failed, pending
  createdAt: timestamp("created_at").defaultNow(),
});

// Simple contact form for general inquiries
export const contactRequests = pgTable("contact_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Funding applications (for multi-tier lending network integration)
export const fundingApplications = pgTable("funding_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  businessName: text("business_name").notNull(),
  requestedAmount: integer("requested_amount").notNull(),
  businessRevenue: integer("business_revenue"),
  creditScore: integer("credit_score"),
  businessType: varchar("business_type").default("laundromat"),
  timeInBusiness: integer("time_in_business"),
  status: varchar("status").default("pending"), // pending, approved, rejected, funded
  partnerRecommended: varchar("partner_recommended"), // Levr, LendingClub, Lendflow, etc
  applicationData: jsonb("application_data"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Marketplace inquiries (equipment, businesses for sale)
export const marketplaceInquiries = pgTable("marketplace_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  inquiryType: varchar("inquiry_type").notNull(), // equipment, business-for-sale, consulting
  contactName: text("contact_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone"),
  message: text("message"),
  budget: integer("budget"),
  timeline: varchar("timeline"),
  location: text("location"),
  status: varchar("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Session storage for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Schema exports
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLocationAnalysisSchema = createInsertSchema(locationAnalyses).omit({
  id: true,
  userId: true,
  status: true,
  populationDensity: true,
  medianIncome: true,
  rentalPercentage: true,
  competitorCount: true,
  overallScore: true,
  recommendation: true,
  analysisData: true,
  creditsUsed: true,
  createdAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertContactRequestSchema = createInsertSchema(contactRequests).omit({
  id: true,
  createdAt: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LocationAnalysis = typeof locationAnalyses.$inferSelect;
export type InsertLocationAnalysis = z.infer<typeof insertLocationAnalysisSchema>;
export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type ContactRequest = typeof contactRequests.$inferSelect;
export type InsertContactRequest = z.infer<typeof insertContactRequestSchema>;

export const insertFundingApplicationSchema = createInsertSchema(fundingApplications).omit({
  id: true,
  createdAt: true,
});
export type FundingApplication = typeof fundingApplications.$inferSelect;
export type InsertFundingApplication = z.infer<typeof insertFundingApplicationSchema>;

export const insertMarketplaceInquirySchema = createInsertSchema(marketplaceInquiries).omit({
  id: true,
  createdAt: true,
});
export type MarketplaceInquiry = typeof marketplaceInquiries.$inferSelect;
export type InsertMarketplaceInquiry = z.infer<typeof insertMarketplaceInquirySchema>;