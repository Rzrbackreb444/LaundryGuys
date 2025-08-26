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

// **EQUIPMENT DATABASE TABLES**

// Comprehensive equipment database - all commercial laundry equipment
export const equipmentDatabase = pgTable("equipment_database", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  
  // Basic equipment info
  name: varchar("name", { length: 200 }).notNull(),
  brand: varchar("brand", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // 'washer', 'dryer', 'folding', 'pressing', etc.
  type: varchar("type", { length: 50 }).notNull(), // 'commercial', 'industrial', 'coin-op', 'card-op'
  
  // Technical specifications
  capacity: decimal("capacity", { precision: 5, scale: 2 }), // in pounds
  dimensions: jsonb("dimensions"), // width, height, depth
  weight: integer("weight"), // in pounds
  powerRequirements: jsonb("power_requirements"), // voltage, phase, amps
  waterConsumption: decimal("water_consumption", { precision: 5, scale: 2 }), // gallons per cycle
  energyRating: varchar("energy_rating", { length: 10 }), // ENERGY STAR rating
  
  // Pricing and availability
  msrpPrice: decimal("msrp_price", { precision: 10, scale: 2 }),
  averageUsedPrice: decimal("average_used_price", { precision: 10, scale: 2 }),
  financing: jsonb("financing"), // financing options available
  leadTime: integer("lead_time"), // delivery time in days
  warranty: jsonb("warranty"), // warranty details
  
  // Performance metrics
  cycleTime: integer("cycle_time"), // minutes
  durability: varchar("durability", { length: 50 }), // expected lifespan
  maintenanceFrequency: varchar("maintenance_frequency", { length: 50 }),
  commonIssues: jsonb("common_issues"), // known problems
  
  // Reviews and ratings (from your 65K community)
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }),
  totalReviews: integer("total_reviews").default(0),
  overallScore: integer("overall_score"), // 0-100 composite score
  
  // Pros and cons analysis
  prosConsAnalysis: jsonb("pros_cons_analysis"),
  bestUseCase: text("best_use_case"),
  worstUseCase: text("worst_use_case"),
  
  // Affiliate and sourcing
  dealerNetwork: jsonb("dealer_network"), // authorized dealers
  affiliateCommission: decimal("affiliate_commission", { precision: 5, scale: 2 }),
  
  status: varchar("status", { length: 20 }).default('active'),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Equipment reviews from community members
export const equipmentReviews = pgTable("equipment_reviews", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  equipmentId: uuid("equipment_id").references(() => equipmentDatabase.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Review details
  rating: integer("rating").notNull(), // 1-5 stars
  title: varchar("title", { length: 200 }).notNull(),
  review: text("review").notNull(),
  
  // Experience context
  yearsOwned: integer("years_owned"),
  businessType: varchar("business_type", { length: 50 }), // self-service, drop-off, etc.
  volumeLevel: varchar("volume_level", { length: 50 }), // low, medium, high
  
  // Specific ratings
  reliability: integer("reliability"), // 1-5
  performance: integer("performance"), // 1-5
  valueForMoney: integer("value_for_money"), // 1-5
  easeOfMaintenance: integer("ease_of_maintenance"), // 1-5
  
  // Community engagement
  helpfulVotes: integer("helpful_votes").default(0),
  verified: boolean("verified").default(false), // verified purchase/owner
  
  createdAt: timestamp("created_at").defaultNow(),
});

// **DESIGN STUDIO TABLES**

// 3D laundromat designs and layouts
export const laundromatDesigns = pgTable("laundromat_designs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // Design metadata
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  squareFootage: integer("square_footage").notNull(),
  
  // Layout data
  layout: jsonb("layout").notNull(), // 3D layout JSON
  equipmentList: jsonb("equipment_list").notNull(), // selected equipment
  floorPlan: jsonb("floor_plan").notNull(), // floor plan coordinates
  
  // Financial projections
  totalEquipmentCost: decimal("total_equipment_cost", { precision: 12, scale: 2 }),
  projectedRevenue: decimal("projected_revenue", { precision: 12, scale: 2 }),
  estimatedRoi: decimal("estimated_roi", { precision: 5, scale: 2 }),
  
  // Compliance and codes
  adaCompliant: boolean("ada_compliant").default(false),
  localCodeCompliant: boolean("local_code_compliant").default(false),
  complianceNotes: text("compliance_notes"),
  
  // Sharing and templates
  isTemplate: boolean("is_template").default(false),
  isPublic: boolean("is_public").default(false),
  templateCategory: varchar("template_category", { length: 50 }),
  
  status: varchar("status", { length: 20 }).default('draft'), // draft, final, template
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// **OPERATIONS CENTER TABLES**

// POS system integrations and data
export const posIntegrations = pgTable("pos_integrations", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // POS system details
  posProvider: varchar("pos_provider", { length: 100 }).notNull(), // 'SpeedQueen', 'CSC', 'FasCard', etc.
  locationName: varchar("location_name", { length: 200 }).notNull(),
  apiKey: varchar("api_key", { length: 500 }), // encrypted
  
  // Connection status
  connectionStatus: varchar("connection_status", { length: 20 }).default('disconnected'),
  lastSync: timestamp("last_sync"),
  syncFrequency: integer("sync_frequency").default(60), // minutes
  
  // Data sync settings
  syncTransactions: boolean("sync_transactions").default(true),
  syncMachineStatus: boolean("sync_machine_status").default(true),
  syncCustomerData: boolean("sync_customer_data").default(false),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Real-time operational data
export const operationalData = pgTable("operational_data", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  posIntegrationId: uuid("pos_integration_id").references(() => posIntegrations.id),
  
  // Date and time tracking
  date: timestamp("date").notNull(),
  hourOfDay: integer("hour_of_day").notNull(), // 0-23
  dayOfWeek: integer("day_of_week").notNull(), // 0-6
  
  // Revenue metrics
  grossRevenue: decimal("gross_revenue", { precision: 10, scale: 2 }).notNull(),
  transactions: integer("transactions").notNull(),
  averageTicket: decimal("average_ticket", { precision: 8, scale: 2 }),
  
  // Machine utilization
  machineUtilization: jsonb("machine_utilization"), // per-machine usage
  peakHours: jsonb("peak_hours"), // busiest times
  
  // Customer analytics
  uniqueCustomers: integer("unique_customers"),
  repeatCustomers: integer("repeat_customers"),
  customerSegments: jsonb("customer_segments"),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// **MAINTENANCE & REPAIR TABLES**

// Maintenance scheduling and tracking
export const maintenanceSchedule = pgTable("maintenance_schedule", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  equipmentId: uuid("equipment_id").references(() => equipmentDatabase.id),
  
  // Schedule details
  taskName: varchar("task_name", { length: 200 }).notNull(),
  description: text("description"),
  frequency: varchar("frequency", { length: 50 }).notNull(), // 'weekly', 'monthly', 'quarterly'
  estimatedDuration: integer("estimated_duration"), // minutes
  
  // Scheduling
  nextDue: timestamp("next_due").notNull(),
  lastCompleted: timestamp("last_completed"),
  priority: varchar("priority", { length: 20 }).default('medium'), // low, medium, high, critical
  
  // Assignment
  assignedTo: varchar("assigned_to", { length: 100 }), // technician name
  technicianId: uuid("technician_id"), // reference to experts table
  
  status: varchar("status", { length: 20 }).default('scheduled'), // scheduled, in_progress, completed, overdue
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Repair tickets and diagnostic system
export const repairTickets = pgTable("repair_tickets", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  equipmentId: uuid("equipment_id").references(() => equipmentDatabase.id),
  
  // Problem details
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  symptoms: jsonb("symptoms"), // array of symptoms
  errorCodes: jsonb("error_codes"), // machine error codes
  
  // Diagnostic analysis (AI-powered)
  aiDiagnosis: jsonb("ai_diagnosis"), // AI-suggested causes
  probableCauses: jsonb("probable_causes"), // ranked list
  suggestedSolutions: jsonb("suggested_solutions"),
  
  // Status and assignment
  status: varchar("status", { length: 20 }).default('open'), // open, assigned, in_progress, resolved, closed
  priority: varchar("priority", { length: 20 }).default('medium'),
  assignedTechnicianId: uuid("assigned_technician_id"),
  
  // Resolution
  resolution: text("resolution"),
  partsUsed: jsonb("parts_used"), // parts and costs
  laborHours: decimal("labor_hours", { precision: 5, scale: 2 }),
  totalCost: decimal("total_cost", { precision: 10, scale: 2 }),
  
  // Timeline
  reportedAt: timestamp("reported_at").defaultNow(),
  assignedAt: timestamp("assigned_at"),
  resolvedAt: timestamp("resolved_at"),
  closedAt: timestamp("closed_at"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// **EXPERT NETWORK TABLES**

// Directory of contractors, technicians, consultants
export const expertsDirectory = pgTable("experts_directory", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // optional - for registered experts
  
  // Basic info
  name: varchar("name", { length: 100 }).notNull(),
  businessName: varchar("business_name", { length: 200 }),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  
  // Location and service area
  address: varchar("address", { length: 300 }),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  serviceRadius: integer("service_radius"), // miles
  
  // Expertise and specializations
  expertiseType: varchar("expertise_type", { length: 50 }).notNull(), // 'contractor', 'technician', 'consultant', 'designer'
  specializations: jsonb("specializations"), // array of specialties
  certifications: jsonb("certifications"), // licenses and certs
  yearsExperience: integer("years_experience"),
  
  // Ratings and reviews
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }),
  totalReviews: integer("total_reviews").default(0),
  completedJobs: integer("completed_jobs").default(0),
  
  // Pricing
  hourlyRate: decimal("hourly_rate", { precision: 8, scale: 2 }),
  minimumJob: decimal("minimum_job", { precision: 8, scale: 2 }),
  travelFee: decimal("travel_fee", { precision: 8, scale: 2 }),
  
  // Availability
  availability: jsonb("availability"), // schedule and availability
  responseTime: varchar("response_time", { length: 50 }), // typical response time
  
  // Verification and trust
  verified: boolean("verified").default(false),
  backgroundChecked: boolean("background_checked").default(false),
  insured: boolean("insured").default(false),
  bonded: boolean("bonded").default(false),
  
  // Affiliate program
  affiliateCommission: decimal("affiliate_commission", { precision: 5, scale: 2 }),
  
  status: varchar("status", { length: 20 }).default('active'), // active, inactive, suspended
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Expert reviews and ratings
export const expertReviews = pgTable("expert_reviews", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  expertId: uuid("expert_id").references(() => expertsDirectory.id).notNull(),
  reviewerId: varchar("reviewer_id").references(() => users.id).notNull(),
  
  // Review details
  rating: integer("rating").notNull(), // 1-5 stars
  title: varchar("title", { length: 200 }),
  review: text("review").notNull(),
  
  // Job context
  jobType: varchar("job_type", { length: 100 }),
  jobValue: decimal("job_value", { precision: 10, scale: 2 }),
  completedOnTime: boolean("completed_on_time"),
  
  // Specific ratings
  quality: integer("quality"), // 1-5
  communication: integer("communication"), // 1-5
  professionalism: integer("professionalism"), // 1-5
  valueForMoney: integer("value_for_money"), // 1-5
  
  // Verification
  verified: boolean("verified").default(false), // verified project completion
  
  createdAt: timestamp("created_at").defaultNow(),
});

// **AFFILIATE SYSTEM TABLES**

// Partner and affiliate tracking
export const affiliatePartners = pgTable("affiliate_partners", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  
  // Partner details
  companyName: varchar("company_name", { length: 200 }).notNull(),
  contactName: varchar("contact_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  
  // Partnership type
  partnershipType: varchar("partnership_type", { length: 50 }).notNull(), // 'equipment_dealer', 'distributor', 'manufacturer', 'service_provider'
  commissionStructure: jsonb("commission_structure"), // tiered commission rates
  
  // Performance tracking
  totalReferrals: integer("total_referrals").default(0),
  completedSales: integer("completed_sales").default(0),
  totalCommissions: decimal("total_commissions", { precision: 12, scale: 2 }).default('0'),
  conversionRate: decimal("conversion_rate", { precision: 5, scale: 2 }).default('0'),
  
  // Status and terms
  status: varchar("status", { length: 20 }).default('pending'), // pending, active, suspended, terminated
  contractStartDate: timestamp("contract_start_date"),
  contractEndDate: timestamp("contract_end_date"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Affiliate transactions and commissions
export const affiliateTransactions = pgTable("affiliate_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  affiliateId: uuid("affiliate_id").references(() => affiliatePartners.id).notNull(),
  
  // Transaction details
  referenceId: varchar("reference_id", { length: 100 }), // order/sale ID
  transactionType: varchar("transaction_type", { length: 50 }).notNull(), // 'equipment_sale', 'service_referral', 'subscription'
  saleAmount: decimal("sale_amount", { precision: 12, scale: 2 }).notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).notNull(),
  commissionAmount: decimal("commission_amount", { precision: 10, scale: 2 }).notNull(),
  
  // Customer info
  customerId: varchar("customer_id").references(() => users.id),
  customerEmail: varchar("customer_email", { length: 255 }),
  
  // Status and payment
  status: varchar("status", { length: 20 }).default('pending'), // pending, confirmed, paid, disputed
  paidAt: timestamp("paid_at"),
  paymentMethod: varchar("payment_method", { length: 50 }),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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