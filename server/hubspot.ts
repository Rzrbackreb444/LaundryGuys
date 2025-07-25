import { Client } from "@hubspot/api-client";

// HubSpot integration for comprehensive CRM functionality
export class HubSpotService {
  private hubspotClient: Client;

  constructor() {
    if (!process.env.HUBSPOT_ACCESS_TOKEN) {
      throw new Error("HUBSPOT_ACCESS_TOKEN environment variable is required");
    }
    
    this.hubspotClient = new Client({ accessToken: process.env.HUBSPOT_ACCESS_TOKEN });
  }

  // Create or update contact in HubSpot
  async createOrUpdateContact(contactData: {
    email: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    company?: string;
    industry?: string;
    leadSource?: string;
    dealValue?: number;
    stage?: string;
  }) {
    try {
      const properties = {
        email: contactData.email,
        firstname: contactData.firstName || "",
        lastname: contactData.lastName || "",
        phone: contactData.phone || "",
        company: contactData.company || "",
        industry: contactData.industry || "Laundromat",
        hs_lead_status: contactData.stage || "NEW",
        lifecyclestage: "lead",
        // Custom properties for laundromat business
        laundromat_interest_level: contactData.dealValue ? "HIGH" : "MEDIUM",
        lead_source: contactData.leadSource || "Website",
        estimated_investment: contactData.dealValue?.toString() || "",
      };

      const response = await this.hubspotClient.crm.contacts.basicApi.create({
        properties,
        associations: []
      });

      console.log(`✅ HubSpot Contact Created: ${contactData.email} (ID: ${response.id})`);
      return response;
    } catch (error: any) {
      if (error.code === 409) {
        // Contact exists, update instead
        return await this.updateExistingContact(contactData);
      }
      console.error("HubSpot contact creation error:", error);
      throw error;
    }
  }

  // Update existing contact
  private async updateExistingContact(contactData: any) {
    try {
      // Find contact by email
      const searchResponse = await this.hubspotClient.crm.contacts.searchApi.doSearch({
        filterGroups: [{
          filters: [{
            propertyName: "email",
            operator: "EQ",
            value: contactData.email
          }]
        }],
        properties: ["email", "firstname", "lastname", "hs_object_id"]
      });

      if (searchResponse.results.length > 0) {
        const contactId = searchResponse.results[0].id;
        const updateResponse = await this.hubspotClient.crm.contacts.basicApi.update(contactId, {
          properties: {
            firstname: contactData.firstName || "",
            lastname: contactData.lastName || "",
            phone: contactData.phone || "",
            company: contactData.company || "",
            laundromat_interest_level: contactData.dealValue ? "HIGH" : "MEDIUM",
            estimated_investment: contactData.dealValue?.toString() || "",
          }
        });

        console.log(`🔄 HubSpot Contact Updated: ${contactData.email}`);
        return updateResponse;
      }
    } catch (error) {
      console.error("HubSpot contact update error:", error);
      throw error;
    }
  }

  // Create deal in HubSpot
  async createDeal(dealData: {
    dealName: string;
    amount: number;
    contactEmail: string;
    dealStage?: string;
    closeDate?: Date;
    dealType?: string;
  }) {
    try {
      const properties = {
        dealname: dealData.dealName,
        amount: dealData.amount.toString(),
        dealstage: dealData.dealStage || "appointmentscheduled",
        pipeline: "default",
        closedate: dealData.closeDate?.toISOString() || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        deal_type: dealData.dealType || "newbusiness",
        // Custom properties for laundromat deals
        laundromat_location_type: "TBD",
        financing_needed: "YES",
        equipment_package: "Standard"
      };

      const response = await this.hubspotClient.crm.deals.basicApi.create({
        properties,
        associations: []
      });

      console.log(`💰 HubSpot Deal Created: ${dealData.dealName} - $${dealData.amount}`);
      
      // Associate deal with contact
      if (dealData.contactEmail) {
        await this.associateDealWithContact(response.id, dealData.contactEmail);
      }

      return response;
    } catch (error) {
      console.error("HubSpot deal creation error:", error);
      throw error;
    }
  }

  // Associate deal with contact
  private async associateDealWithContact(dealId: string, contactEmail: string) {
    try {
      // Find contact first
      const searchResponse = await this.hubspotClient.crm.contacts.searchApi.doSearch({
        filterGroups: [{
          filters: [{
            propertyName: "email",
            operator: "EQ", 
            value: contactEmail
          }]
        }]
      });

      if (searchResponse.results.length > 0) {
        const contactId = searchResponse.results[0].id;
        
        await this.hubspotClient.crm.deals.associationsApi.create(
          dealId,
          "contacts", 
          contactId,
          "deal_to_contact"
        );

        console.log(`🔗 Associated Deal ${dealId} with Contact ${contactId}`);
      }
    } catch (error) {
      console.error("Deal-Contact association error:", error);
    }
  }

  // Track engagement/activity
  async trackEngagement(engagementData: {
    contactEmail: string;
    engagementType: "EMAIL" | "CALL" | "MEETING" | "NOTE";
    subject: string;
    body: string;
    timestamp?: Date;
  }) {
    try {
      const properties = {
        hs_engagement_type: engagementData.engagementType,
        hs_engagement_subject: engagementData.subject,
        hs_engagement_body: engagementData.body,
        hs_timestamp: (engagementData.timestamp || new Date()).toISOString(),
      };

      const response = await this.hubspotClient.crm.objects.basicApi.create("engagements", {
        properties
      });

      console.log(`📊 HubSpot Engagement Tracked: ${engagementData.engagementType} - ${engagementData.subject}`);
      return response;
    } catch (error) {
      console.error("HubSpot engagement tracking error:", error);
      throw error;
    }
  }

  // Get pipeline data for dashboard
  async getPipelineData() {
    try {
      const deals = await this.hubspotClient.crm.deals.basicApi.getPage(
        100,
        undefined,
        ["dealname", "amount", "dealstage", "closedate", "createdate"]
      );

      const contacts = await this.hubspotClient.crm.contacts.basicApi.getPage(
        100,
        undefined,
        ["email", "firstname", "lastname", "hs_lead_status", "createdate"]
      );

      return {
        totalDeals: deals.results.length,
        totalContacts: contacts.results.length,
        pipelineValue: deals.results.reduce((sum, deal) => {
          return sum + (parseFloat(deal.properties.amount) || 0);
        }, 0),
        recentDeals: deals.results.slice(0, 10),
        recentContacts: contacts.results.slice(0, 10)
      };
    } catch (error) {
      console.error("HubSpot pipeline data error:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const hubSpotService = new HubSpotService();