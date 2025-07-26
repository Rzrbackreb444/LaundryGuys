import {
  users,
  businessProjects,
  locationAnalyses,
  equipmentConfigurations,
  fundingApplications,
  simpleFundingApplications,
  consultationRequests,
  documentAccess,
  userTokens,
  tokenTransactions,
  tokenPricing,
  type User,
  type BusinessProject,
  type LocationAnalysis,
  type EquipmentConfiguration,
  type FundingApplication,
  type SimpleFundingApplication,
  type ConsultationRequest,
  type DocumentAccess,
  type UserTokens,
  type TokenTransaction,
  type TokenPricing,
  type UpsertUser,
  type InsertBusinessProject,
  type InsertLocationAnalysis,
  type InsertEquipmentConfiguration,
  type InsertFundingApplication,
  type InsertSimpleFundingApplication,
  type InsertConsultationRequest,
  type InsertDocumentAccess,
  type InsertUserTokens,
  type InsertTokenTransaction,
  type InsertTokenPricing,
  crmLeads,
  type CrmLead,
  type InsertCrmLead,
  crmActivities,
  type CrmActivity,
  type InsertCrmActivity,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (required for authentication)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Business project operations
  getUserProjects(userId: string): Promise<BusinessProject[]>;
  createProject(project: InsertBusinessProject): Promise<BusinessProject>;
  updateProjectProgress(projectId: string, progress: number, status?: string): Promise<BusinessProject>;
  
  // Location analysis operations
  createLocationAnalysis(analysis: InsertLocationAnalysis): Promise<LocationAnalysis>;
  getLocationAnalyses(): Promise<LocationAnalysis[]>;
  
  // CRM operations
  createCrmLead(lead: InsertCrmLead): Promise<CrmLead>;
  getCrmLeads(): Promise<CrmLead[]>;
  updateCrmLead(id: string, lead: Partial<CrmLead>): Promise<CrmLead>;
  deleteCrmLead(id: string): Promise<void>;
  
  createCrmActivity(activity: InsertCrmActivity): Promise<CrmActivity>;
  getCrmActivities(): Promise<CrmActivity[]>;
  getUserLocationAnalyses(userId: string): Promise<LocationAnalysis[]>;
  
  // Equipment configuration operations
  createEquipmentConfiguration(config: InsertEquipmentConfiguration): Promise<EquipmentConfiguration>;
  getUserEquipmentConfigurations(userId: string): Promise<EquipmentConfiguration[]>;
  
  // Funding application operations
  createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication>;
  getUserFundingApplications(userId: string): Promise<FundingApplication[]>;
  updateFundingApplicationStatus(applicationId: string, status: string, responseData?: any): Promise<FundingApplication>;
  
  // Simple funding applications (for lead capture)
  createSimpleFundingApplication(application: InsertSimpleFundingApplication): Promise<SimpleFundingApplication>;
  getSimpleFundingApplications(): Promise<SimpleFundingApplication[]>;
  getSimpleFundingApplication(id: string): Promise<SimpleFundingApplication | undefined>;
  updateSimpleFundingApplication(id: string, updates: Partial<SimpleFundingApplication>): Promise<SimpleFundingApplication | undefined>;
  
  // Consultation request operations
  createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest>;
  getUserConsultationRequests(userId: string): Promise<ConsultationRequest[]>;
  
  // Document access operations
  createDocumentAccess(access: InsertDocumentAccess): Promise<DocumentAccess>;
  getUserDocumentAccess(userId: string): Promise<DocumentAccess[]>;
  
  // CRM Lead operations
  createCrmLead(lead: InsertCrmLead): Promise<CrmLead>;
  getCrmLeads(): Promise<CrmLead[]>;
  updateCrmLead(leadId: string, updates: Partial<InsertCrmLead>): Promise<CrmLead>;
  getCrmLeadById(leadId: string): Promise<CrmLead | undefined>;
  deleteCrmLead(leadId: string): Promise<void>;
  
  // CRM Activity operations
  createCrmActivity(activity: InsertCrmActivity): Promise<CrmActivity>;
  getCrmActivitiesForLead(leadId: string): Promise<CrmActivity[]>;
  getAllCrmActivities(): Promise<CrmActivity[]>;
  
  // Token operations
  getUserTokens(userId: string): Promise<UserTokens | undefined>;
  createUserTokens(tokens: InsertUserTokens): Promise<UserTokens>;
  updateTokenBalance(userId: string, amount: number): Promise<UserTokens>;
  getTokenBalance(userId: string): Promise<number>;
  spendTokens(userId: string, amount: number, description: string, category?: string): Promise<TokenTransaction>;
  addTokens(userId: string, amount: number, description: string, transactionId?: string): Promise<TokenTransaction>;
  getTokenTransactions(userId: string): Promise<TokenTransaction[]>;
  getTokenPricing(): Promise<TokenPricing[]>;
  getTokenPricingByAction(action: string): Promise<TokenPricing | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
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

  // Business project operations
  async getUserProjects(userId: string): Promise<BusinessProject[]> {
    return await db
      .select()
      .from(businessProjects)
      .where(eq(businessProjects.userId, userId))
      .orderBy(desc(businessProjects.updatedAt));
  }

  async createProject(project: InsertBusinessProject): Promise<BusinessProject> {
    const [newProject] = await db
      .insert(businessProjects)
      .values(project)
      .returning();
    return newProject;
  }

  async updateProjectProgress(projectId: string, progress: number, status?: string): Promise<BusinessProject> {
    const updateData: any = { progress, updatedAt: new Date() };
    if (status) updateData.status = status;
    
    const [project] = await db
      .update(businessProjects)
      .set(updateData)
      .where(eq(businessProjects.id, projectId))
      .returning();
    return project;
  }

  // Location analysis operations
  async createLocationAnalysis(analysis: InsertLocationAnalysis): Promise<LocationAnalysis> {
    const [newAnalysis] = await db
      .insert(locationAnalyses)
      .values(analysis)
      .returning();
    return newAnalysis;
  }

  async getLocationAnalyses(): Promise<LocationAnalysis[]> {
    return await db
      .select()
      .from(locationAnalyses)
      .orderBy(desc(locationAnalyses.createdAt));
  }

  // Equipment configuration operations
  async createEquipmentConfiguration(config: InsertEquipmentConfiguration): Promise<EquipmentConfiguration> {
    const [newConfig] = await db
      .insert(equipmentConfigurations)
      .values(config)
      .returning();
    return newConfig;
  }

  async getUserEquipmentConfigurations(userId: string): Promise<EquipmentConfiguration[]> {
    return await db
      .select()
      .from(equipmentConfigurations)
      .where(eq(equipmentConfigurations.userId, userId))
      .orderBy(desc(equipmentConfigurations.createdAt));
  }

  // Funding application operations
  async createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication> {
    const [newApplication] = await db
      .insert(fundingApplications)
      .values(application)
      .returning();
    return newApplication;
  }

  async getUserFundingApplications(userId: string): Promise<FundingApplication[]> {
    return await db
      .select()
      .from(fundingApplications)
      .where(eq(fundingApplications.userId, userId))
      .orderBy(desc(fundingApplications.createdAt));
  }

  async updateFundingApplicationStatus(applicationId: string, status: string, responseData?: any): Promise<FundingApplication> {
    const updateData: any = { status, updatedAt: new Date() };
    if (responseData) {
      updateData.responseDate = new Date();
      if (responseData.approvedAmount) updateData.approvedAmount = responseData.approvedAmount;
      if (responseData.interestRate) updateData.interestRate = responseData.interestRate;
      if (responseData.termMonths) updateData.termMonths = responseData.termMonths;
    }
    
    const [application] = await db
      .update(fundingApplications)
      .set(updateData)
      .where(eq(fundingApplications.id, applicationId))
      .returning();
    return application;
  }

  // Consultation request operations
  async createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest> {
    const [newRequest] = await db
      .insert(consultationRequests)
      .values(request)
      .returning();
    return newRequest;
  }

  async getUserConsultationRequests(userId: string): Promise<ConsultationRequest[]> {
    return await db
      .select()
      .from(consultationRequests)
      .where(eq(consultationRequests.userId, userId))
      .orderBy(desc(consultationRequests.createdAt));
  }

  // Document access operations
  async createDocumentAccess(access: InsertDocumentAccess): Promise<DocumentAccess> {
    const [newAccess] = await db
      .insert(documentAccess)
      .values(access)
      .returning();
    return newAccess;
  }

  async getUserDocumentAccess(userId: string): Promise<DocumentAccess[]> {
    return await db
      .select()
      .from(documentAccess)
      .where(eq(documentAccess.userId, userId))
      .orderBy(desc(documentAccess.createdAt));
  }

  // CRM Lead operations
  async createCrmLead(lead: InsertCrmLead): Promise<CrmLead> {
    const [newLead] = await db.insert(crmLeads).values(lead).returning();
    return newLead;
  }

  async getCrmLeads(): Promise<CrmLead[]> {
    return await db.select().from(crmLeads).orderBy(desc(crmLeads.lastContact));
  }

  async updateCrmLead(leadId: string, updates: Partial<InsertCrmLead>): Promise<CrmLead> {
    const [updatedLead] = await db
      .update(crmLeads)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(crmLeads.id, leadId))
      .returning();
    return updatedLead;
  }

  async getCrmLeadById(leadId: string): Promise<CrmLead | undefined> {
    const [lead] = await db.select().from(crmLeads).where(eq(crmLeads.id, leadId));
    return lead;
  }

  // CRM Activity operations
  async createCrmActivity(activity: InsertCrmActivity): Promise<CrmActivity> {
    const [newActivity] = await db.insert(crmActivities).values(activity).returning();
    return newActivity;
  }

  async getCrmActivitiesForLead(leadId: string): Promise<CrmActivity[]> {
    return await db
      .select()
      .from(crmActivities)
      .where(eq(crmActivities.leadId, leadId))
      .orderBy(desc(crmActivities.createdAt));
  }

  async getAllCrmActivities(): Promise<CrmActivity[]> {
    return await db
      .select()
      .from(crmActivities)
      .orderBy(desc(crmActivities.createdAt));
  }

  async getCrmActivities(): Promise<CrmActivity[]> {
    return this.getAllCrmActivities();
  }

  async deleteCrmLead(leadId: string): Promise<void> {
    await db.delete(crmLeads).where(eq(crmLeads.id, leadId));
  }

  async getUserLocationAnalyses(userId: string): Promise<LocationAnalysis[]> {
    return await db.select().from(locationAnalyses).where(eq(locationAnalyses.userId, userId));
  }

  // Token operations
  async getUserTokens(userId: string): Promise<UserTokens | undefined> {
    const [tokens] = await db.select().from(userTokens).where(eq(userTokens.userId, userId));
    return tokens;
  }

  async createUserTokens(tokens: InsertUserTokens): Promise<UserTokens> {
    const [newTokens] = await db.insert(userTokens).values(tokens).returning();
    return newTokens;
  }

  async updateTokenBalance(userId: string, amount: number): Promise<UserTokens> {
    const [updated] = await db
      .update(userTokens)
      .set({ 
        balance: amount,
        updatedAt: new Date()
      })
      .where(eq(userTokens.userId, userId))
      .returning();
    return updated;
  }

  async getTokenBalance(userId: string): Promise<number> {
    const userToken = await this.getUserTokens(userId);
    return userToken?.balance || 0;
  }

  async spendTokens(userId: string, amount: number, description: string, category?: string): Promise<TokenTransaction> {
    const currentTokens = await this.getUserTokens(userId);
    if (!currentTokens || currentTokens.balance < amount) {
      throw new Error('Insufficient token balance');
    }

    const newBalance = currentTokens.balance - amount;
    
    // Create transaction record
    const [transaction] = await db.insert(tokenTransactions).values({
      userId,
      amount: -amount,
      type: 'spend',
      description,
      category: category || 'general',
      balanceBefore: currentTokens.balance,
      balanceAfter: newBalance,
    }).returning();

    // Update user token balance
    await db
      .update(userTokens)
      .set({ 
        balance: newBalance,
        totalSpent: currentTokens.totalSpent + amount,
        updatedAt: new Date()
      })
      .where(eq(userTokens.userId, userId));

    return transaction;
  }

  async addTokens(userId: string, amount: number, description: string, transactionId?: string): Promise<TokenTransaction> {
    let currentTokens = await this.getUserTokens(userId);
    
    if (!currentTokens) {
      // Create new token record for user
      currentTokens = await this.createUserTokens({
        userId,
        balance: 0,
        totalEarned: 0,
        totalSpent: 0
      });
    }

    const newBalance = currentTokens.balance + amount;
    
    // Create transaction record
    const [transaction] = await db.insert(tokenTransactions).values({
      userId,
      amount,
      type: 'add',
      description,
      referenceId: transactionId,
      balanceBefore: currentTokens.balance,
      balanceAfter: newBalance,
    }).returning();

    // Update user token balance
    await db
      .update(userTokens)
      .set({ 
        balance: newBalance,
        totalEarned: currentTokens.totalEarned + amount,
        updatedAt: new Date()
      })
      .where(eq(userTokens.userId, userId));

    return transaction;
  }

  async getTokenTransactions(userId: string): Promise<TokenTransaction[]> {
    return await db
      .select()
      .from(tokenTransactions)
      .where(eq(tokenTransactions.userId, userId))
      .orderBy(desc(tokenTransactions.createdAt));
  }

  async getTokenPricing(): Promise<TokenPricing[]> {
    return await db
      .select()
      .from(tokenPricing)
      .where(eq(tokenPricing.active, true))
      .orderBy(tokenPricing.cost);
  }

  async getTokenPricingByAction(action: string): Promise<TokenPricing | undefined> {
    const [pricing] = await db
      .select()
      .from(tokenPricing)
      .where(and(eq(tokenPricing.action, action), eq(tokenPricing.active, true)));
    return pricing;
  }

  // Simple funding applications implementation
  async createSimpleFundingApplication(application: InsertSimpleFundingApplication): Promise<SimpleFundingApplication> {
    const [newApplication] = await db.insert(simpleFundingApplications).values(application).returning();
    return newApplication;
  }

  async getSimpleFundingApplications(): Promise<SimpleFundingApplication[]> {
    return await db.select().from(simpleFundingApplications).orderBy(desc(simpleFundingApplications.submittedAt));
  }

  async getSimpleFundingApplication(id: string): Promise<SimpleFundingApplication | undefined> {
    const [application] = await db.select().from(simpleFundingApplications).where(eq(simpleFundingApplications.id, id));
    return application;
  }

  async updateSimpleFundingApplication(id: string, updates: Partial<SimpleFundingApplication>): Promise<SimpleFundingApplication | undefined> {
    const [updated] = await db
      .update(simpleFundingApplications)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(simpleFundingApplications.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();