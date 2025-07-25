import { 
  users,
  locationAnalyses,
  payments,
  contactRequests,
  type User, 
  type InsertUser,
  type LocationAnalysis, 
  type InsertLocationAnalysis,
  type Payment,
  type InsertPayment,
  type ContactRequest,
  type InsertContactRequest
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  createUser(user: InsertUser): Promise<User>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  updateUserCredits(id: string, credits: number): Promise<User>;
  
  // Location analysis
  createLocationAnalysis(analysis: any): Promise<LocationAnalysis>;
  getLocationAnalysesByUser(userId: string): Promise<LocationAnalysis[]>;
  getLocationAnalysisById(id: string): Promise<LocationAnalysis | undefined>;
  
  // Payment tracking
  createPayment(payment: InsertPayment): Promise<Payment>;
  getPaymentsByUser(userId: string): Promise<Payment[]>;
  
  // Contact requests
  createContactRequest(request: any): Promise<ContactRequest>;
  getContactRequests(): Promise<ContactRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private locationAnalyses: Map<string, LocationAnalysis>;
  private payments: Map<string, Payment>;
  private contactRequests: Map<string, ContactRequest>;

  constructor() {
    this.users = new Map();
    this.locationAnalyses = new Map();
    this.payments = new Map();
    this.contactRequests = new Map();
  }

  // User management
  async createUser(userData: InsertUser): Promise<User> {
    const user: User = {
      id: randomUUID(),
      ...userData,
      stripeCustomerId: null,
      subscriptionStatus: "inactive",
      subscriptionTier: null,
      creditsRemaining: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async updateUserCredits(id: string, credits: number): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    
    const updatedUser = { ...user, creditsRemaining: credits, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Location analysis
  async createLocationAnalysis(analysisData: any): Promise<LocationAnalysis> {
    const analysis: LocationAnalysis = {
      id: analysisData.id || randomUUID(),
      userId: analysisData.userId,
      address: analysisData.address,
      city: analysisData.city,
      state: analysisData.state,
      zipCode: analysisData.zipCode,
      status: analysisData.status || "pending",
      populationDensity: analysisData.populationDensity,
      medianIncome: analysisData.medianIncome,
      rentalPercentage: analysisData.rentalPercentage?.toString(),
      competitorCount: analysisData.competitorCount,
      overallScore: analysisData.overallScore,
      recommendation: analysisData.recommendation,
      analysisData: analysisData.analysisData,
      creditsUsed: analysisData.creditsUsed || 25,
      createdAt: analysisData.createdAt || new Date(),
    };
    this.locationAnalyses.set(analysis.id, analysis);
    return analysis;
  }

  async getLocationAnalysesByUser(userId: string): Promise<LocationAnalysis[]> {
    return Array.from(this.locationAnalyses.values())
      .filter(analysis => analysis.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getLocationAnalysisById(id: string): Promise<LocationAnalysis | undefined> {
    return this.locationAnalyses.get(id);
  }

  // Payment tracking
  async createPayment(paymentData: InsertPayment): Promise<Payment> {
    const payment: Payment = {
      id: randomUUID(),
      ...paymentData,
      createdAt: new Date(),
    };
    this.payments.set(payment.id, payment);
    return payment;
  }

  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return Array.from(this.payments.values())
      .filter(payment => payment.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Contact requests
  async createContactRequest(requestData: any): Promise<ContactRequest> {
    const request: ContactRequest = {
      id: requestData.id || randomUUID(),
      name: requestData.name,
      email: requestData.email,
      subject: requestData.subject,
      message: requestData.message,
      createdAt: requestData.createdAt || new Date(),
    };
    this.contactRequests.set(request.id, request);
    return request;
  }

  async getContactRequests(): Promise<ContactRequest[]> {
    return Array.from(this.contactRequests.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export const storage = new MemStorage();