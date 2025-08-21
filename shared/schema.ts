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
  seoMetadata: jsonb("seo_metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Business projects table - central to the platform
export const businessProjects = pgTable("business_projects", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'location_analysis', 'funding', 'equipment', etc.
  status: varchar("status", { length: 50 }).notNull().default('in_progress'), // 'in_progress', 'completed', 'on_hold'
  progress: integer("progress").default(0), // 0-100
  priority: varchar("priority", { length: 20 }).default('medium'), // 'low', 'medium', 'high'
  dueDate: timestamp("due_date"),
  data: jsonb("data"), // Flexible storage for project-specific data
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Equipment database - comprehensive equipment specifications
export const equipmentDatabase = pgTable("equipment_database", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  brand: varchar("brand", { length: 100 }).notNull(),
  model: varchar("model", { length: 150 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // 'washer', 'dryer', 'card_system', etc.
  subcategory: varchar("subcategory", { length: 50 }), // 'front_load', 'top_load', 'stack', etc.
  serialNumberPattern: text("serial_number_pattern"), // Regex pattern for valid serial numbers
  manufacturingYears: text("manufacturing_years"), // "2010-2024" or specific years
  specifications: jsonb("specifications"), // Technical specs, dimensions, capacity, etc.
  commonIssues: jsonb("common_issues"), // Known problems and solutions
  partsCompatibility: jsonb("parts_compatibility"), // Compatible parts and part numbers
  manualUrl: text("manual_url"), // Link to official manual/brochure
  brochureData: jsonb("brochure_data"), // Digital brochure content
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

// Equipment database insert and select schemas
export const insertEquipmentSchema = createInsertSchema(equipmentDatabase);
export const selectEquipmentSchema = equipmentDatabase.$inferSelect;
export type InsertEquipment = typeof insertEquipmentSchema._type;
export type Equipment = typeof selectEquipmentSchema;

// Diagnostic sessions - track user diagnostics
export const diagnosticSessions = pgTable("diagnostic_sessions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  equipmentId: uuid("equipment_id").references(() => equipmentDatabase.id),
  brand: varchar("brand", { length: 100 }).notNull(),
  model: varchar("model", { length: 150 }).notNull(),
  serialNumber: varchar("serial_number", { length: 100 }),
  age: integer("age"), // Age in years
  issueDescription: text("issue_description").notNull(),
  symptoms: jsonb("symptoms"), // Array of symptoms
  diagnosis: jsonb("diagnosis"), // AI diagnosis results
  repairSteps: jsonb("repair_steps"), // Step-by-step repair instructions
  partsNeeded: jsonb("parts_needed"), // Required parts with ordering info
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  difficulty: varchar("difficulty", { length: 20 }), // 'easy', 'medium', 'hard', 'professional'
  estimatedTime: integer("estimated_time"), // Estimated repair time in minutes
  status: varchar("status", { length: 20 }).default('pending'), // 'pending', 'diagnosed', 'in_repair', 'completed'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Parts database - comprehensive parts catalog
export const partsDatabase = pgTable("parts_database", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partNumber: varchar("part_number", { length: 100 }).notNull(),
  brand: varchar("brand", { length: 100 }).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(),
  compatibleModels: jsonb("compatible_models"), // Array of compatible equipment models
  specifications: jsonb("specifications"),
  price: decimal("price", { precision: 10, scale: 2 }),
  availability: varchar("availability", { length: 20 }).default('in_stock'),
  supplierInfo: jsonb("supplier_info"), // Supplier contact and ordering info
  imageUrl: text("image_url"),
  installationDifficulty: varchar("installation_difficulty", { length: 20 }),
  warrantyInfo: text("warranty_info"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Location analysis table - Real demographic analysis results
export const locationAnalyses = pgTable("location_analyses", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  address: text("address").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  zipCode: varchar("zip_code", { length: 10 }),
  
  // Real demographic data from Census/ACS API
  population: integer("population"),
  populationDensity: integer("population_density"),
  medianIncome: integer("median_income"),
  renterPercentage: decimal("renter_percentage", { precision: 5, scale: 2 }),
  hispanicPercentage: decimal("hispanic_percentage", { precision: 5, scale: 2 }),
  neighborhoodAge: integer("neighborhood_age"),
  blueCollarPercentage: decimal("blue_collar_percentage", { precision: 5, scale: 2 }),
  householdSize: decimal("household_size", { precision: 3, scale: 1 }),
  apartmentComplexes: integer("apartment_complexes"),
  
  // Elite PEP Intelligence scoring
  score: integer("score"),
  grade: varchar("grade", { length: 2 }),
  recommendations: text("recommendations").array(),
  warnings: text("warnings").array(),
  
  // Analysis metadata
  status: varchar("status", { length: 20 }).default('completed'),
  creditsUsed: integer("credits_used").default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

// Equipment configurations
export const equipmentConfigurations = pgTable("equipment_configurations", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  projectId: uuid("project_id").references(() => businessProjects.id),
  
  // Configuration details
  storeSize: integer("store_size").notNull(),
  washerCount: integer("washer_count").notNull(),
  dryerCount: integer("dryer_count").notNull(),
  equipmentTier: varchar("equipment_tier", { length: 20 }).notNull(), // 'standard', 'premium'
  
  // Calculated costs
  washerCost: decimal("washer_cost", { precision: 10, scale: 2 }),
  dryerCost: decimal("dryer_cost", { precision: 10, scale: 2 }),
  installationCost: decimal("installation_cost", { precision: 10, scale: 2 }),
  utilityCost: decimal("utility_cost", { precision: 10, scale: 2 }),
  totalCost: decimal("total_cost", { precision: 10, scale: 2 }),
  
  // ROI calculations
  monthlyRevenue: decimal("monthly_revenue", { precision: 10, scale: 2 }),
  annualRevenue: decimal("annual_revenue", { precision: 10, scale: 2 }),
  netIncome: decimal("net_income", { precision: 10, scale: 2 }),
  roi: decimal("roi", { precision: 5, scale: 2 }),
  paybackMonths: decimal("payback_months", { precision: 5, scale: 1 }),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Funding applications
export const fundingApplications = pgTable("funding_applications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  projectId: uuid("project_id").references(() => businessProjects.id),
  
  // Application details
  lenderType: varchar("lender_type", { length: 50 }).notNull(), // 'levr', 'lendingclub', 'lendflow', etc.
  loanAmount: decimal("loan_amount", { precision: 12, scale: 2 }).notNull(),
  loanPurpose: varchar("loan_purpose", { length: 100 }).notNull(),
  businessRevenue: decimal("business_revenue", { precision: 12, scale: 2 }),
  creditScore: integer("credit_score"),
  
  // Application status
  status: varchar("status", { length: 50 }).default('draft'), // 'draft', 'submitted', 'approved', 'denied'
  submittedAt: timestamp("submitted_at"),
  responseDate: timestamp("response_date"),
  
  // Terms if approved
  approvedAmount: decimal("approved_amount", { precision: 12, scale: 2 }),
  interestRate: decimal("interest_rate", { precision: 5, scale: 3 }),
  termMonths: integer("term_months"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Consultation requests
export const consultationRequests = pgTable("consultation_requests", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Request details
  consultationType: varchar("consultation_type", { length: 50 }).notNull(), // 'business_plan', 'site_selection', 'operations', etc.
  urgency: varchar("urgency", { length: 20 }).default('medium'), // 'low', 'medium', 'high'
  budget: varchar("budget", { length: 50 }), // '$2500-5000', '$5000-10000', etc.
  
  // Contact preferences
  preferredContact: varchar("preferred_contact", { length: 20 }).default('email'), // 'email', 'phone', 'video'
  availableHours: varchar("available_hours", { length: 100 }),
  
  // Request details
  description: text("description"),
  specificQuestions: text("specific_questions"),
  
  // Status
  status: varchar("status", { length: 50 }).default('pending'), // 'pending', 'scheduled', 'completed'
  scheduledDate: timestamp("scheduled_date"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Document library access
export const documentAccess = pgTable("document_access", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  documentId: varchar("document_id", { length: 100 }).notNull(), // Internal document identifier
  accessType: varchar("access_type", { length: 20 }).notNull(), // 'purchased', 'included', 'preview'
  purchasePrice: decimal("purchase_price", { precision: 8, scale: 2 }),
  accessedAt: timestamp("accessed_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Token system for platform economy
export const userTokens = pgTable("user_tokens", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  balance: integer("balance").notNull().default(0),
  totalEarned: integer("total_earned").notNull().default(0),
  totalSpent: integer("total_spent").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Token transactions for tracking all token activity
export const tokenTransactions = pgTable("token_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  amount: integer("amount").notNull(), // Positive for adding, negative for spending
  type: varchar("type", { length: 20 }).notNull(), // 'purchase', 'earn', 'spend', 'refund', 'bonus'
  source: varchar("source", { length: 50 }), // 'equipment_listing', 'location_analysis', 'consultation', etc.
  description: text("description"),
  referenceId: varchar("reference_id", { length: 100 }), // ID of related entity (listing, analysis, etc.)
  balanceBefore: integer("balance_before").notNull(),
  balanceAfter: integer("balance_after").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Token pricing for different platform actions
export const tokenPricing = pgTable("token_pricing", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  action: varchar("action", { length: 50 }).notNull().unique(), // 'equipment_listing', 'location_analysis', etc.
  cost: integer("cost").notNull(), // Cost in tokens
  description: text("description"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Escrow transactions for trust-based payments
export const escrowTransactions = pgTable("escrow_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  listingId: varchar("listing_id").notNull(),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  buyerId: varchar("buyer_id").references(() => users.id).notNull(),
  
  // Financial details
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  platformCommission: decimal("platform_commission", { precision: 12, scale: 2 }).notNull(),
  sellerPayout: decimal("seller_payout", { precision: 12, scale: 2 }).notNull(),
  
  // Stripe integration
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 100 }),
  stripeTransferId: varchar("stripe_transfer_id", { length: 100 }),
  
  // Status tracking
  status: varchar("status", { length: 20 }).notNull().default('pending'),
  
  // Timeline
  fundedAt: timestamp("funded_at"),
  releasedAt: timestamp("released_at"),
  completedAt: timestamp("completed_at"),
  
  // Dispute handling
  disputeReason: text("dispute_reason"),
  disputeNotes: text("dispute_notes"),
  
  // Verification settings
  requiresInspection: boolean("requires_inspection").notNull().default(false),
  inspectionPeriodDays: integer("inspection_period_days").notNull().default(7),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Trust verification for users
export const trustVerifications = pgTable("trust_verifications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull().unique(),
  verificationLevel: varchar("verification_level", { length: 20 }).notNull().default('basic'),
  
  // Identity verification flags
  identityVerified: boolean("identity_verified").notNull().default(false),
  businessVerified: boolean("business_verified").notNull().default(false),
  addressVerified: boolean("address_verified").notNull().default(false),
  phoneVerified: boolean("phone_verified").notNull().default(false),
  bankAccountVerified: boolean("bank_account_verified").notNull().default(false),
  creditCheckCompleted: boolean("credit_check_completed").notNull().default(false),
  
  // Platform history
  transactionCount: integer("transaction_count").notNull().default(0),
  successfulTransactions: integer("successful_transactions").notNull().default(0),
  disputeCount: integer("dispute_count").notNull().default(0),
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }).default('0'),
  trustScore: integer("trust_score").notNull().default(50),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Escrow milestones for complex transactions
export const escrowMilestones = pgTable("escrow_milestones", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  escrowTransactionId: uuid("escrow_transaction_id").references(() => escrowTransactions.id).notNull(),
  description: text("description").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default('pending'),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUser = createInsertSchema(users);
export const insertBusinessProject = createInsertSchema(businessProjects);
export const insertLocationAnalysis = createInsertSchema(locationAnalyses);
export const insertEquipmentConfiguration = createInsertSchema(equipmentConfigurations);
export const insertSimpleFundingApplication = createInsertSchema(simpleFundingApplications);
export const insertFundingApplication = createInsertSchema(fundingApplications);
export const insertConsultationRequest = createInsertSchema(consultationRequests);
export const insertDocumentAccess = createInsertSchema(documentAccess);
export const insertUserTokens = createInsertSchema(userTokens);
export const insertTokenTransaction = createInsertSchema(tokenTransactions);
export const insertTokenPricing = createInsertSchema(tokenPricing);

// Select types
export type User = typeof users.$inferSelect;

// CRM Lead Management
export const crmLeads = pgTable("crm_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  company: varchar("company"),
  location: varchar("location"),
  stage: varchar("stage").notNull().default("initial_contact"),
  status: varchar("status").notNull().default("cold"), // hot, warm, cold
  value: varchar("value"), // estimated deal value
  probability: integer("probability").default(25), // percentage
  source: varchar("source"), // location_analysis, website, referral, etc
  lastContact: timestamp("last_contact").defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCrmLead = createInsertSchema(crmLeads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CrmLead = typeof crmLeads.$inferSelect;
export type InsertCrmLead = z.infer<typeof insertCrmLead>;

// CRM Activities
export const crmActivities = pgTable("crm_activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  leadId: varchar("lead_id").references(() => crmLeads.id),
  activityType: varchar("activity_type").notNull(), // call, email, meeting, note
  subject: varchar("subject").notNull(),
  description: text("description"),
  completed: boolean("completed").default(false),
  scheduledFor: timestamp("scheduled_for"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCrmActivity = createInsertSchema(crmActivities).omit({
  id: true,
  createdAt: true,
});

export type CrmActivity = typeof crmActivities.$inferSelect;
export type InsertCrmActivity = z.infer<typeof insertCrmActivity>;
export type BusinessProject = typeof businessProjects.$inferSelect;
export type LocationAnalysis = typeof locationAnalyses.$inferSelect;
export type EquipmentConfiguration = typeof equipmentConfigurations.$inferSelect;
export type FundingApplication = typeof fundingApplications.$inferSelect;
export type ConsultationRequest = typeof consultationRequests.$inferSelect;
export type DocumentAccess = typeof documentAccess.$inferSelect;
export type UserTokens = typeof userTokens.$inferSelect;
export type TokenTransaction = typeof tokenTransactions.$inferSelect;
export type TokenPricing = typeof tokenPricing.$inferSelect;

// Insert types
export type InsertUser = z.infer<typeof insertUser>;
export type InsertBusinessProject = z.infer<typeof insertBusinessProject>;
export type InsertLocationAnalysis = z.infer<typeof insertLocationAnalysis>;
export type InsertEquipmentConfiguration = z.infer<typeof insertEquipmentConfiguration>;
export type InsertSimpleFundingApplication = z.infer<typeof insertSimpleFundingApplication>;
export type SimpleFundingApplication = typeof simpleFundingApplications.$inferSelect;
export type InsertFundingApplication = z.infer<typeof insertFundingApplication>;

// MARKETPLACE CORE SYSTEM - Laundromat listings with automatic analysis

// Laundromat listings - the core of the marketplace
export const laundromatListings = pgTable("laundromat_listings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Basic listing info
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  askingPrice: decimal("asking_price", { precision: 12, scale: 2 }).notNull(),
  grossRevenue: decimal("gross_revenue", { precision: 12, scale: 2 }),
  netIncome: decimal("net_income", { precision: 12, scale: 2 }),
  
  // Location details
  address: text("address").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  zipCode: varchar("zip_code", { length: 10 }),
  
  // Property details
  squareFootage: integer("square_footage"),
  parkingSpaces: integer("parking_spaces"),
  yearBuilt: integer("year_built"),
  leaseTerms: text("lease_terms"),
  monthlyRent: decimal("monthly_rent", { precision: 10, scale: 2 }),
  
  // Equipment details
  washers: integer("washers").notNull(),
  dryers: integer("dryers").notNull(),
  totalMachines: integer("total_machines").notNull(),
  equipmentValue: decimal("equipment_value", { precision: 10, scale: 2 }),
  equipmentAge: integer("equipment_age"), // Average age in years
  equipmentCondition: varchar("equipment_condition", { length: 20 }), // 'excellent', 'good', 'fair', 'poor'
  equipmentList: jsonb("equipment_list"), // Detailed equipment inventory
  
  // Financial details
  operatingExpenses: decimal("operating_expenses", { precision: 10, scale: 2 }),
  utilities: decimal("utilities", { precision: 10, scale: 2 }),
  taxesInsurance: decimal("taxes_insurance", { precision: 10, scale: 2 }),
  maintenanceRepairs: decimal("maintenance_repairs", { precision: 10, scale: 2 }),
  
  // Automatic analysis results (AI + Census data)
  analysisScore: integer("analysis_score"), // 0-100 overall score
  analysisGrade: varchar("analysis_grade", { length: 2 }), // A+, A, B+, etc.
  analysisData: jsonb("analysis_data"), // Detailed analysis results
  competitionAnalysis: jsonb("competition_analysis"),
  demographicScore: integer("demographic_score"),
  equipmentScore: integer("equipment_score"),
  financialScore: integer("financial_score"),
  locationScore: integer("location_score"),
  
  // Revenue forecasting (AI powered)
  projectedRevenue: decimal("projected_revenue", { precision: 12, scale: 2 }),
  roiProjection: decimal("roi_projection", { precision: 5, scale: 2 }),
  paybackPeriod: integer("payback_period"), // Months
  marketRisk: varchar("market_risk", { length: 20 }), // 'low', 'medium', 'high'
  
  // Listing management
  status: varchar("status", { length: 20 }).default('pending'), // 'pending', 'active', 'sold', 'withdrawn'
  featured: boolean("featured").default(false),
  views: integer("views").default(0),
  inquiries: integer("inquiries").default(0),
  
  // Images and media
  images: text("images").array(),
  virtualTourUrl: text("virtual_tour_url"),
  floorPlanUrl: text("floor_plan_url"),
  
  // Seller info
  sellerType: varchar("seller_type", { length: 30 }), // 'owner', 'broker', 'agent'
  reasonForSale: text("reason_for_sale"),
  idealBuyer: text("ideal_buyer"),
  
  // Marketplace features
  listingFeeAmount: decimal("listing_fee_amount", { precision: 8, scale: 2 }),
  listingFeePaid: boolean("listing_fee_paid").default(false),
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }),
  
  // 🔮 MUTATION-GRADE INTELLIGENCE FIELDS - Premium tier features
  businessName: varchar("business_name", { length: 200 }),
  businessOnlyOrRealEstate: varchar("business_only_or_real_estate", { length: 30 }),
  yearsInOperation: integer("years_in_operation"),
  openHours: varchar("open_hours", { length: 100 }),
  paymentSystem: varchar("payment_system", { length: 50 }), // coin, card, app, mixed
  selfServiceOnly: boolean("self_service_only"),
  washDryFold: boolean("wash_dry_fold"),
  attendantOnSite: boolean("attendant_on_site"),
  monthlyRevenue: decimal("monthly_revenue", { precision: 12, scale: 2 }),
  monthlyExpenses: decimal("monthly_expenses", { precision: 12, scale: 2 }),
  netProfit: decimal("net_profit", { precision: 12, scale: 2 }),
  rentAmount: decimal("rent_amount", { precision: 10, scale: 2 }),
  parkingAvailability: varchar("parking_availability", { length: 20 }),
  zoningPermits: text("zoning_permits"),
  brokerContactInfo: text("broker_contact_info"),
  
  // ⚙️ STRATEGIC FIELDS - Enhanced listing intelligence
  ownershipType: varchar("ownership_type", { length: 30 }),
  equipmentBrands: text("equipment_brands"),
  waterHeaterHvacDetails: text("water_heater_hvac_details"),
  utilityCosts: decimal("utility_costs", { precision: 10, scale: 2 }),
  pickupDelivery: boolean("pickup_delivery"),
  commercialAccounts: boolean("commercial_accounts"),
  realEstateOwnershipDetails: text("real_estate_ownership_details"),
  camChargesPropertyTaxes: decimal("cam_charges_property_taxes", { precision: 10, scale: 2 }),
  streetVisibilitySignage: varchar("street_visibility_signage", { length: 20 }),
  footTrafficEstimate: varchar("foot_traffic_estimate", { length: 20 }),
  nearbyHousingDensity: varchar("nearby_housing_density", { length: 20 }),
  competitorProximity: text("competitor_proximity"),
  escrowOptionAvailable: boolean("escrow_option_available"),
  fundingOptionsAvailable: text("funding_options_available"),
  floorPlanLayoutSketch: text("floor_plan_layout_sketch"),
  
  // 🧬 MUTATION FUEL - Premium intelligence & insights
  maintenanceHistoryServiceContracts: text("maintenance_history_service_contracts"),
  dropOffLockersSmartTech: text("drop_off_lockers_smart_tech"),
  demographicSnapshot: jsonb("demographic_snapshot"),
  uniqueLocationTraits: text("unique_location_traits"),
  survivalHistorySetbacks: text("survival_history_setbacks"),
  contradictionsFaced: text("contradictions_faced"),
  idealBuyerProfile: text("ideal_buyer_profile"),
  ritualsSystemsInPlace: text("rituals_systems_in_place"),
  doctrineEmbedPotential: text("doctrine_embed_potential"),
  ownerVoiceover: text("owner_voiceover"),
  listingFeaturedInFbGroup: boolean("listing_featured_in_fb_group"),
  
  // 🎯 CUSTOMER INTELLIGENCE - Advanced market understanding
  peakHoursAnalysis: text("peak_hours_analysis"),
  customerDemographics: text("customer_demographics"),
  averageCustomerSpend: decimal("average_customer_spend", { precision: 8, scale: 2 }),
  customerRetentionPatterns: text("customer_retention_patterns"),
  
  // 📈 GROWTH & COMPETITION INTEL - Strategic market positioning
  untappedRevenueStreams: text("untapped_revenue_streams"),
  expansionPotential: text("expansion_potential"),
  competitiveAdvantages: text("competitive_advantages"),
  marketShareEstimate: decimal("market_share_estimate", { precision: 5, scale: 2 }),
  
  // 🔧 TECHNOLOGY & MODERNIZATION - Future-proofing insights
  currentTechStack: text("current_tech_stack"),
  upgradePotential: text("upgrade_potential"),
  energyEfficiencyRating: varchar("energy_efficiency_rating", { length: 10 }),
  smartFeatures: text("smart_features"),
  
  // ⚖️ RISK & REGULATORY - Compliance and risk assessment
  adaComplianceStatus: varchar("ada_compliance_status", { length: 20 }),
  environmentalPermits: text("environmental_permits"),
  insuranceCoverageDetails: text("insurance_coverage_details"),
  marketRiskAssessment: text("market_risk_assessment"),
  
  // 🎯 EXIT STRATEGY INTELLIGENCE - Seamless transition planning
  ownerTrainingPeriod: varchar("owner_training_period", { length: 50 }),
  transitionTimeline: text("transition_timeline"),
  keyRelationshipTransfers: text("key_relationship_transfers"),
  successProbability: integer("success_probability"), // 0-100
  
  // MUTATION SCORING SYSTEM - AI-powered intelligence metrics
  mutationGrade: varchar("mutation_grade", { length: 5 }), // A+, A, B+, B, C+, C, D
  survivabilityScore: integer("survivability_score"), // 0-100
  doctrineEmbedScore: integer("doctrine_embed_score"), // 0-100
  contradictionSaturation: integer("contradiction_saturation"), // 0-100
  mutationRoiForecast: decimal("mutation_roi_forecast", { precision: 5, scale: 2 }),
  
  // TIERED PRICING SYSTEM
  listingTier: varchar("listing_tier", { length: 20 }).default("basic"), // basic, strategic, mutation_grade

  // Timestamps
  listedAt: timestamp("listed_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  expiresAt: timestamp("expires_at"), // 90 days default
  soldAt: timestamp("sold_at"),
});

// Buyer profiles and matching system
export const buyerProfiles = pgTable("buyer_profiles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Buyer criteria
  budgetMin: decimal("budget_min", { precision: 12, scale: 2 }),
  budgetMax: decimal("budget_max", { precision: 12, scale: 2 }),
  preferredStates: text("preferred_states").array(),
  minRevenue: decimal("min_revenue", { precision: 12, scale: 2 }),
  maxPrice: decimal("max_price", { precision: 12, scale: 2 }),
  
  // Experience and qualifications
  experience: varchar("experience", { length: 30 }), // 'first_time', 'some', 'experienced'
  netWorth: decimal("net_worth", { precision: 12, scale: 2 }),
  liquidCapital: decimal("liquid_capital", { precision: 12, scale: 2 }),
  creditScore: varchar("credit_score", { length: 20 }),
  
  // Preferences
  operatorType: varchar("operator_type", { length: 20 }), // 'hands_on', 'absentee', 'either'
  growthGoals: text("growth_goals"),
  timeframe: varchar("timeframe", { length: 20 }), // 'immediate', '3_months', '6_months', '1_year'
  
  // Matching settings
  alertsEnabled: boolean("alerts_enabled").default(true),
  matchingScore: integer("matching_score"), // Algorithm score for matching quality
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Listing inquiries and lead tracking
export const listingInquiries = pgTable("listing_inquiries", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  listingId: uuid("listing_id").references(() => laundromatListings.id).notNull(),
  buyerId: varchar("buyer_id").references(() => users.id).notNull(),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  
  // Inquiry details
  message: text("message").notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }),
  inquiryType: varchar("inquiry_type", { length: 30 }), // 'info_request', 'showing_request', 'offer'
  
  // Qualification info
  qualificationStatus: varchar("qualification_status", { length: 20 }), // 'unqualified', 'qualified', 'pre_approved'
  fundingPreApproval: boolean("funding_pre_approval"),
  cashBuyer: boolean("cash_buyer"),
  
  // Response tracking
  sellerResponded: boolean("seller_responded").default(false),
  responseTime: integer("response_time"), // Hours
  status: varchar("status", { length: 20 }).default('new'), // 'new', 'responded', 'meeting_scheduled', 'closed'
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Virtual tours and communication
export const chatSessions = pgTable("chat_sessions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  listingId: uuid("listing_id").references(() => laundromatListings.id).notNull(),
  buyerId: varchar("buyer_id").references(() => users.id).notNull(),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  
  sessionType: varchar("session_type", { length: 20 }), // 'chat', 'virtual_tour', 'video_call'
  status: varchar("status", { length: 20 }).default('active'), // 'active', 'ended', 'scheduled'
  
  // Virtual tour specific
  tourScheduledAt: timestamp("tour_scheduled_at"),
  tourCompletedAt: timestamp("tour_completed_at"),
  tourRating: integer("tour_rating"), // 1-5 rating
  tourNotes: text("tour_notes"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Messages within chat sessions
export const chatMessages = pgTable("chat_messages", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: uuid("session_id").references(() => chatSessions.id).notNull(),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  
  message: text("message").notNull(),
  messageType: varchar("message_type", { length: 20 }).default('text'), // 'text', 'image', 'document', 'tour_invite'
  attachmentUrl: text("attachment_url"),
  
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Marketplace analytics and performance tracking
export const listingAnalytics = pgTable("listing_analytics", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  listingId: uuid("listing_id").references(() => laundromatListings.id).notNull(),
  
  // Daily metrics
  date: timestamp("date").notNull(),
  views: integer("views").default(0),
  uniqueViews: integer("unique_views").default(0),
  inquiries: integer("inquiries").default(0),
  phoneClicks: integer("phone_clicks").default(0),
  emailClicks: integer("email_clicks").default(0),
  virtualTourRequests: integer("virtual_tour_requests").default(0),
  
  // Traffic sources
  organicViews: integer("organic_views").default(0),
  facebookViews: integer("facebook_views").default(0),
  directViews: integer("direct_views").default(0),
  referralViews: integer("referral_views").default(0),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// =====================================================================
// ADVERTISING REVENUE SYSTEM - THE MONEY MAKER 
// =====================================================================

// Customizable advertising packages - YOU control the pricing
export const advertisingPackages = pgTable("advertising_packages", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()::text`),
  
  // Package details
  packageName: varchar("package_name", { length: 100 }).notNull(), // "Featured Weekly", "Premium Monthly", "Hero Placement" 
  description: text("description").notNull(),
  
  // Pricing - YOU set these
  price: decimal("price", { precision: 10, scale: 2 }).notNull(), // $99.00, $299.00, $999.00
  billingPeriod: varchar("billing_period", { length: 20 }).notNull(), // 'weekly', 'monthly', 'quarterly'
  duration: integer("duration").notNull(), // Days the ad runs
  
  // Benefits included
  featuredPlacement: boolean("featured_placement").default(false),
  topOfSearch: boolean("top_of_search").default(false),
  facebookGroupPost: boolean("facebook_group_post").default(false), // YOUR 65K GROUP!
  socialMediaShare: boolean("social_media_share").default(false),
  emailBlast: boolean("email_blast").default(false),
  homepageSlider: boolean("homepage_slider").default(false),
  
  // Limits and restrictions
  maxListingsIncluded: integer("max_listings_included").default(1),
  guaranteedViews: integer("guaranteed_views"), // Optional view guarantee
  premiumBadge: boolean("premium_badge").default(false),
  
  // Admin controls
  active: boolean("active").default(true),
  sortOrder: integer("sort_order").default(0),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Advertising purchases - Track all revenue
export const advertisingPurchases = pgTable("advertising_purchases", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()::text`),
  
  // Customer and package
  userId: varchar("user_id").references(() => users.id).notNull(),
  packageId: varchar("package_id").references(() => advertisingPackages.id).notNull(),
  listingId: uuid("listing_id").references(() => laundromatListings.id), // Can promote multiple listings
  
  // Payment details
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }),
  amountPaid: decimal("amount_paid", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default('USD'),
  paymentStatus: varchar("payment_status", { length: 30 }).default('pending'), // 'pending', 'paid', 'failed', 'refunded'
  
  // Active period
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  status: varchar("status", { length: 20 }).default('active'), // 'active', 'expired', 'cancelled', 'paused'
  
  // Performance tracking
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  inquiries: integer("inquiries").default(0),
  
  // Admin notes
  adminNotes: text("admin_notes"),
  autoRenewal: boolean("auto_renewal").default(false),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Featured listings queue - Manage what shows where
export const featuredListings = pgTable("featured_listings", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()::text`),
  
  listingId: uuid("listing_id").references(() => laundromatListings.id).notNull(),
  purchaseId: varchar("purchase_id").references(() => advertisingPurchases.id).notNull(),
  
  // Placement details
  placementType: varchar("placement_type", { length: 30 }).notNull(), // 'homepage_hero', 'search_top', 'sidebar', 'facebook_post'
  position: integer("position").default(1), // Order in placement
  
  // Active period
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  
  // Performance
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin pricing controls - Change prices anytime
export const pricingControls = pgTable("pricing_controls", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()::text`),
  
  // Control type
  controlType: varchar("control_type", { length: 50 }).notNull(), // 'listing_fee', 'transaction_fee', 'advertising_multiplier'
  controlName: varchar("control_name", { length: 100 }).notNull(), // "Base Listing Fee", "Transaction Fee %"
  
  // Pricing values
  basePrice: decimal("base_price", { precision: 10, scale: 2 }),
  percentage: decimal("percentage", { precision: 5, scale: 2 }), // For percentage-based fees
  multiplier: decimal("multiplier", { precision: 5, scale: 2 }), // Price multipliers
  
  // Conditions - when this pricing applies
  minListingPrice: decimal("min_listing_price", { precision: 12, scale: 2 }),
  maxListingPrice: decimal("max_listing_price", { precision: 12, scale: 2 }),
  userType: varchar("user_type", { length: 30 }), // 'regular', 'premium', 'facebook_member'
  
  // Admin control
  active: boolean("active").default(true),
  effectiveDate: timestamp("effective_date").defaultNow(),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Revenue tracking - See your money flow
export const revenueTracking = pgTable("revenue_tracking", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()::text`),
  
  // Revenue source
  revenueType: varchar("revenue_type", { length: 30 }).notNull(), // 'listing_fee', 'advertising', 'transaction_fee', 'subscription'
  sourceId: varchar("source_id", { length: 255 }).notNull(), // ID of the purchase/transaction
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Revenue details
  grossAmount: decimal("gross_amount", { precision: 12, scale: 2 }).notNull(),
  stripeFeesAmount: decimal("stripe_fees_amount", { precision: 12, scale: 2 }),
  netAmount: decimal("net_amount", { precision: 12, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default('USD'),
  
  // Transaction details
  stripeTransactionId: varchar("stripe_transaction_id", { length: 255 }),
  status: varchar("status", { length: 20 }).default('pending'), // 'pending', 'completed', 'refunded'
  
  // Attribution
  referralSource: varchar("referral_source", { length: 50 }), // 'facebook_group', 'organic', 'direct'
  
  // Dates
  transactionDate: timestamp("transaction_date").defaultNow(),
  settledDate: timestamp("settled_date"),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas and types for marketplace
export const insertLaundromatListing = createInsertSchema(laundromatListings);
export const insertBuyerProfile = createInsertSchema(buyerProfiles);
export const insertListingInquiry = createInsertSchema(listingInquiries);
export const insertChatSession = createInsertSchema(chatSessions);
export const insertChatMessage = createInsertSchema(chatMessages);

// Advertising system schemas
export const insertAdvertisingPackage = createInsertSchema(advertisingPackages);
export const insertAdvertisingPurchase = createInsertSchema(advertisingPurchases);
export const insertFeaturedListing = createInsertSchema(featuredListings);
export const insertPricingControl = createInsertSchema(pricingControls);
export const insertRevenueTracking = createInsertSchema(revenueTracking);

// Marketplace types
export type LaundromatListing = typeof laundromatListings.$inferSelect;
export type BuyerProfile = typeof buyerProfiles.$inferSelect;
export type ListingInquiry = typeof listingInquiries.$inferSelect;
export type ChatSession = typeof chatSessions.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;

// Advertising types - YOUR MONEY MAKERS
export type AdvertisingPackage = typeof advertisingPackages.$inferSelect;
export type AdvertisingPurchase = typeof advertisingPurchases.$inferSelect;
export type FeaturedListing = typeof featuredListings.$inferSelect;
export type PricingControl = typeof pricingControls.$inferSelect;
export type RevenueTracking = typeof revenueTracking.$inferSelect;

// Insert types
export type InsertLaundromatListing = z.infer<typeof insertLaundromatListing>;
export type InsertBuyerProfile = z.infer<typeof insertBuyerProfile>;
export type InsertListingInquiry = z.infer<typeof insertListingInquiry>;
export type InsertChatSession = z.infer<typeof insertChatSession>;
export type InsertChatMessage = z.infer<typeof insertChatMessage>;

// Advertising insert types
export type InsertAdvertisingPackage = z.infer<typeof insertAdvertisingPackage>;
export type InsertAdvertisingPurchase = z.infer<typeof insertAdvertisingPurchase>;
export type InsertFeaturedListing = z.infer<typeof insertFeaturedListing>;
export type InsertPricingControl = z.infer<typeof insertPricingControl>;
export type InsertRevenueTracking = z.infer<typeof insertRevenueTracking>;
export type InsertConsultationRequest = z.infer<typeof insertConsultationRequest>;
export type InsertDocumentAccess = z.infer<typeof insertDocumentAccess>;
export type InsertUserTokens = z.infer<typeof insertUserTokens>;
export type InsertTokenTransaction = z.infer<typeof insertTokenTransaction>;
export type InsertTokenPricing = z.infer<typeof insertTokenPricing>;

// Upsert User type for authentication
export type UpsertUser = {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
};

// Authentication User Interface
export interface AuthenticatedUser {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  businessName?: string;
  phone?: string;
  createdAt?: Date;
  updatedAt?: Date;
}