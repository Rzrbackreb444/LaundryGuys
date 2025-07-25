import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessName: text("business_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  businessType: text("business_type").notNull(),
  fundingPurpose: text("funding_purpose").notNull(),
  annualRevenue: integer("annual_revenue").notNull(),
  timeInBusiness: integer("time_in_business").notNull(), // in months
  creditScore: integer("credit_score"),
  desiredAmount: text("desired_amount").notNull(),
  qualifiedPrograms: text("qualified_programs").array().default([]),
  isQualified: boolean("is_qualified").default(false),
  consultationRequested: boolean("consultation_requested").default(false),
  routedPartners: jsonb("routed_partners").default([]),
  primaryTier: text("primary_tier"),
  partnerStatuses: jsonb("partner_statuses").default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  qualifiedPrograms: true,
  isQualified: true,
  createdAt: true,
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;

export const consultationRequests = pgTable("consultation_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  financingNeed: text("financing_need").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertConsultationRequestSchema = createInsertSchema(consultationRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertConsultationRequest = z.infer<typeof insertConsultationRequestSchema>;
export type ConsultationRequest = typeof consultationRequests.$inferSelect;

// Multi-tier partner management tables
export const partners = pgTable("partners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'bank', 'alternative', 'mca', 'factoring', 'abl'
  tier: integer("tier").notNull(), // 1, 2, or 3
  apiEndpoint: text("api_endpoint"),
  apiKey: text("api_key"),
  webhookUrl: text("webhook_url"),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 4 }),
  commissionType: text("commission_type").notNull(), // 'percentage', 'fixed', 'revenue_share'
  retentionRate: decimal("retention_rate", { precision: 5, scale: 4 }).default("1.0000"), // For Levr.ai 100% retention
  minCreditScore: integer("min_credit_score"),
  minRevenue: integer("min_revenue"),
  minTimeInBusiness: integer("min_time_in_business"),
  maxDealSize: integer("max_deal_size"),
  specializations: text("specializations").array().default([]),
  isActive: boolean("is_active").default(true),
  setupComplete: boolean("setup_complete").default(false),
  lastSyncAt: timestamp("last_sync_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const partnerSubmissions = pgTable("partner_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: varchar("lead_id").references(() => leads.id).notNull(),
  partnerId: varchar("partner_id").references(() => partners.id).notNull(),
  tier: integer("tier").notNull(),
  status: text("status").notNull(), // 'submitted', 'approved', 'declined', 'funded', 'pending'
  externalId: text("external_id"), // Partner's internal ID for the application
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  responseAt: timestamp("response_at"),
  fundedAt: timestamp("funded_at"),
  fundedAmount: integer("funded_amount"),
  commissionAmount: decimal("commission_amount", { precision: 10, scale: 2 }),
  commissionStatus: text("commission_status").default("pending"), // 'pending', 'earned', 'paid'
  partnerResponse: jsonb("partner_response"),
  notes: text("notes"),
});

export const commissionTracking = pgTable("commission_tracking", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: varchar("partner_id").references(() => partners.id).notNull(),
  leadId: varchar("lead_id").references(() => leads.id).notNull(),
  submissionId: varchar("submission_id").references(() => partnerSubmissions.id).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  retentionAmount: decimal("retention_amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull(), // 'pending', 'earned', 'paid', 'disputed'
  monthEarned: text("month_earned").notNull(), // 'YYYY-MM' format for reporting
  expectedPayDate: timestamp("expected_pay_date"),
  paidAt: timestamp("paid_at"),
  paymentMethod: text("payment_method"), // 'direct_deposit', 'check', 'wire'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema exports for the new tables
export const insertPartnerSchema = createInsertSchema(partners).omit({
  id: true,
  createdAt: true,
  lastSyncAt: true,
});

export const insertPartnerSubmissionSchema = createInsertSchema(partnerSubmissions).omit({
  id: true,
  submittedAt: true,
});

export const insertCommissionTrackingSchema = createInsertSchema(commissionTracking).omit({
  id: true,
  createdAt: true,
});

export type Partner = typeof partners.$inferSelect;
export type InsertPartner = z.infer<typeof insertPartnerSchema>;
export type PartnerSubmission = typeof partnerSubmissions.$inferSelect;
export type InsertPartnerSubmission = z.infer<typeof insertPartnerSubmissionSchema>;
export type CommissionTracking = typeof commissionTracking.$inferSelect;
export type InsertCommissionTracking = z.infer<typeof insertCommissionTrackingSchema>;
