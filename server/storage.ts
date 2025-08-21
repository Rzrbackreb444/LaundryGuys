import {
  users,
  laundromatListings,
  listingInquiries,
  simpleFundingApplications,
  contactSubmissions,
  facebookAdvertisingPackages,
  type User,
  type UpsertUser,
  type LaundromatListing,
  type InsertLaundromatListing,
  type ListingInquiry,
  type InsertListingInquiry,
  type FundingApplication,
  type InsertFundingApplication,
  type ContactSubmission,
  type InsertContactSubmission,
  type FacebookPackage,
  type InsertFacebookPackage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, like, ilike, gte, lte, count } from "drizzle-orm";

// Storage interface for the laundromat marketplace
export interface IStorage {
  // **USER OPERATIONS**
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // **LAUNDROMAT LISTING OPERATIONS**
  createLaundromatListing(listing: InsertLaundromatListing): Promise<LaundromatListing>;
  getLaundromatListing(id: string): Promise<LaundromatListing | undefined>;
  getLaundromatListings(filters?: {
    state?: string;
    priceMin?: number;
    priceMax?: number;
    city?: string;
    limit?: number;
    offset?: number;
  }): Promise<LaundromatListing[]>;
  updateLaundromatListing(id: string, updates: Partial<LaundromatListing>): Promise<LaundromatListing>;
  deleteLaundromatListing(id: string): Promise<void>;
  trackListingView(listingId: string): Promise<void>;

  // **LISTING INQUIRY OPERATIONS**
  createListingInquiry(inquiry: InsertListingInquiry): Promise<ListingInquiry>;
  getListingInquiries(listingId: string): Promise<ListingInquiry[]>;
  getUserInquiries(userId: string): Promise<ListingInquiry[]>;

  // **FUNDING APPLICATION OPERATIONS**
  createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication>;
  getFundingApplications(): Promise<FundingApplication[]>;

  // **CONTACT SUBMISSION OPERATIONS**
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;

  // **FACEBOOK ADVERTISING OPERATIONS**
  getFacebookAdvertisingPackages(): Promise<FacebookPackage[]>;
  createFacebookPackage(pkg: InsertFacebookPackage): Promise<FacebookPackage>;
}

// Database implementation
export class DatabaseStorage implements IStorage {
  // **USER OPERATIONS**
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // **LAUNDROMAT LISTING OPERATIONS**
  async createLaundromatListing(listing: InsertLaundromatListing): Promise<LaundromatListing> {
    const [created] = await db
      .insert(laundromatListings)
      .values({
        ...listing,
        listedAt: new Date(),
        status: listing.status || 'active',
      })
      .returning();
    return created;
  }

  async getLaundromatListing(id: string): Promise<LaundromatListing | undefined> {
    const [listing] = await db
      .select()
      .from(laundromatListings)
      .where(eq(laundromatListings.id, id));
    return listing;
  }

  async getLaundromatListings(filters: {
    state?: string;
    priceMin?: number;
    priceMax?: number;
    city?: string;
    limit?: number;
    offset?: number;
  } = {}): Promise<LaundromatListing[]> {
    let query = db.select().from(laundromatListings);

    // Build where conditions
    const conditions = [eq(laundromatListings.status, 'active')];

    if (filters.state) {
      conditions.push(eq(laundromatListings.state, filters.state));
    }

    if (filters.city) {
      conditions.push(ilike(laundromatListings.city, `%${filters.city}%`));
    }

    if (filters.priceMin) {
      conditions.push(gte(laundromatListings.askingPrice, filters.priceMin.toString()));
    }

    if (filters.priceMax) {
      conditions.push(lte(laundromatListings.askingPrice, filters.priceMax.toString()));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply ordering, limit, and offset
    query = query.orderBy(desc(laundromatListings.listedAt));

    if (filters.limit) {
      query = query.limit(filters.limit);
    }

    if (filters.offset) {
      query = query.offset(filters.offset);
    }

    return await query;
  }

  async updateLaundromatListing(id: string, updates: Partial<LaundromatListing>): Promise<LaundromatListing> {
    const [updated] = await db
      .update(laundromatListings)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(laundromatListings.id, id))
      .returning();
    return updated;
  }

  async deleteLaundromatListing(id: string): Promise<void> {
    await db.delete(laundromatListings).where(eq(laundromatListings.id, id));
  }

  async trackListingView(listingId: string): Promise<void> {
    await db
      .update(laundromatListings)
      .set({
        views: sql`${laundromatListings.views} + 1`,
      })
      .where(eq(laundromatListings.id, listingId));
  }

  // **LISTING INQUIRY OPERATIONS**
  async createListingInquiry(inquiry: InsertListingInquiry): Promise<ListingInquiry> {
    const [created] = await db
      .insert(listingInquiries)
      .values(inquiry)
      .returning();

    // Increment inquiry count on the listing
    await db
      .update(laundromatListings)
      .set({
        inquiries: sql`${laundromatListings.inquiries} + 1`,
      })
      .where(eq(laundromatListings.id, inquiry.listingId));

    return created;
  }

  async getListingInquiries(listingId: string): Promise<ListingInquiry[]> {
    return await db
      .select()
      .from(listingInquiries)
      .where(eq(listingInquiries.listingId, listingId))
      .orderBy(desc(listingInquiries.createdAt));
  }

  async getUserInquiries(userId: string): Promise<ListingInquiry[]> {
    // Get inquiries for listings owned by the user
    return await db
      .select()
      .from(listingInquiries)
      .innerJoin(laundromatListings, eq(listingInquiries.listingId, laundromatListings.id))
      .where(eq(laundromatListings.userId, userId))
      .orderBy(desc(listingInquiries.createdAt));
  }

  // **FUNDING APPLICATION OPERATIONS**
  async createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication> {
    const [created] = await db
      .insert(simpleFundingApplications)
      .values(application)
      .returning();
    return created;
  }

  async getFundingApplications(): Promise<FundingApplication[]> {
    return await db
      .select()
      .from(simpleFundingApplications)
      .orderBy(desc(simpleFundingApplications.submittedAt));
  }

  // **CONTACT SUBMISSION OPERATIONS**
  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [created] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return created;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.submittedAt));
  }

  // **FACEBOOK ADVERTISING OPERATIONS**
  async getFacebookAdvertisingPackages(): Promise<FacebookPackage[]> {
    return await db
      .select()
      .from(facebookAdvertisingPackages)
      .where(eq(facebookAdvertisingPackages.active, true))
      .orderBy(facebookAdvertisingPackages.price);
  }

  async createFacebookPackage(pkg: InsertFacebookPackage): Promise<FacebookPackage> {
    const [created] = await db
      .insert(facebookAdvertisingPackages)
      .values(pkg)
      .returning();
    return created;
  }
}

// Create storage instance
export const storage = new DatabaseStorage();