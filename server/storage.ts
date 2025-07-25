import { type Lead, type InsertLead, type ConsultationRequest, type InsertConsultationRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Lead management
  createLead(lead: any): Promise<any>;
  getLeadById(id: string): Promise<any | undefined>;
  getLeads(): Promise<any[]>;
  updateLead(id: string, updates: Partial<any>): Promise<any | undefined>;
  getRecentLeads(limit: number): Promise<any[]>;
  
  // Consultation requests
  createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest>;
  getConsultationRequests(): Promise<ConsultationRequest[]>;
}

export class MemStorage implements IStorage {
  private leads: Map<string, any>;
  private consultationRequests: Map<string, ConsultationRequest>;

  constructor() {
    this.leads = new Map();
    this.consultationRequests = new Map();
  }

  async createLead(leadData: any): Promise<any> {
    const lead = {
      ...leadData,
      createdAt: new Date(),
    };
    this.leads.set(lead.id, lead);
    return lead;
  }

  async getLeadById(id: string): Promise<any | undefined> {
    return this.leads.get(id);
  }

  async getLeads(): Promise<any[]> {
    return Array.from(this.leads.values());
  }

  async getRecentLeads(limit: number): Promise<any[]> {
    const allLeads = Array.from(this.leads.values());
    return allLeads
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }

  async updateLead(id: string, updates: Partial<any>): Promise<any | undefined> {
    const existingLead = this.leads.get(id);
    if (!existingLead) return undefined;
    
    const updatedLead = { ...existingLead, ...updates };
    this.leads.set(id, updatedLead);
    return updatedLead;
  }

  async createConsultationRequest(insertRequest: InsertConsultationRequest): Promise<ConsultationRequest> {
    const id = randomUUID();
    const request: ConsultationRequest = {
      ...insertRequest,
      id,
      message: insertRequest.message ?? null,
      createdAt: new Date(),
    };
    this.consultationRequests.set(id, request);
    return request;
  }

  async getConsultationRequests(): Promise<ConsultationRequest[]> {
    return Array.from(this.consultationRequests.values());
  }
}

export const storage = new MemStorage();
