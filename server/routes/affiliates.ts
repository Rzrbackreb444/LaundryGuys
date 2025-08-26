import type { Express } from "express";
import { affiliatePartners, affiliateTransactions, users } from "@shared/schema";
import { db } from "../db";
import { eq, sql, desc, sum, count, avg, gte, lte, and } from "drizzle-orm";
// import { isAuthenticated } from "../replitAuth";

// Development bypass for auth - remove in production
const devAuth = (req: any, res: any, next: any) => {
  // Simulate authenticated user for development
  req.user = {
    claims: {
      sub: 'dev-user-123'
    }
  };
  req.isAuthenticated = () => true;
  next();
};

export function registerAffiliateRoutes(app: Express) {
  
  // **AFFILIATE PARTNER MANAGEMENT**
  
  // Get all affiliate partners with performance metrics
  app.get("/api/affiliates/partners", devAuth, async (req, res) => {
    try {
      const partners = await db
        .select({
          id: affiliatePartners.id,
          companyName: affiliatePartners.companyName,
          contactName: affiliatePartners.contactName,
          email: affiliatePartners.email,
          phone: affiliatePartners.phone,
          partnershipType: affiliatePartners.partnershipType,
          commissionStructure: affiliatePartners.commissionStructure,
          totalReferrals: affiliatePartners.totalReferrals,
          completedSales: affiliatePartners.completedSales,
          totalCommissions: affiliatePartners.totalCommissions,
          conversionRate: affiliatePartners.conversionRate,
          status: affiliatePartners.status,
          contractStartDate: affiliatePartners.contractStartDate,
          contractEndDate: affiliatePartners.contractEndDate,
          createdAt: affiliatePartners.createdAt,
        })
        .from(affiliatePartners)
        .orderBy(desc(affiliatePartners.totalCommissions));

      res.json(partners);
    } catch (error) {
      console.error("Error fetching affiliate partners:", error);
      res.status(500).json({ error: "Failed to fetch affiliate partners" });
    }
  });

  // Get single affiliate partner details
  app.get("/api/affiliates/partners/:id", devAuth, async (req, res) => {
    try {
      const partnerId = req.params.id;
      
      const [partner] = await db
        .select()
        .from(affiliatePartners)
        .where(eq(affiliatePartners.id, partnerId));

      if (!partner) {
        return res.status(404).json({ error: "Affiliate partner not found" });
      }

      res.json(partner);
    } catch (error) {
      console.error("Error fetching affiliate partner:", error);
      res.status(500).json({ error: "Failed to fetch affiliate partner" });
    }
  });

  // Create new affiliate partner
  app.post("/api/affiliates/partners", devAuth, async (req, res) => {
    try {
      const {
        companyName,
        contactName,
        email,
        phone,
        partnershipType,
        commissionStructure,
        contractStartDate,
        contractEndDate
      } = req.body;

      const [newPartner] = await db
        .insert(affiliatePartners)
        .values({
          companyName,
          contactName,
          email,
          phone,
          partnershipType,
          commissionStructure,
          contractStartDate: contractStartDate ? new Date(contractStartDate) : null,
          contractEndDate: contractEndDate ? new Date(contractEndDate) : null,
          status: 'active'
        })
        .returning();

      res.status(201).json(newPartner);
    } catch (error) {
      console.error("Error creating affiliate partner:", error);
      res.status(500).json({ error: "Failed to create affiliate partner" });
    }
  });

  // Update affiliate partner
  app.put("/api/affiliates/partners/:id", devAuth, async (req, res) => {
    try {
      const partnerId = req.params.id;
      const updateData = req.body;

      const [updatedPartner] = await db
        .update(affiliatePartners)
        .set({
          ...updateData,
          updatedAt: new Date()
        })
        .where(eq(affiliatePartners.id, partnerId))
        .returning();

      if (!updatedPartner) {
        return res.status(404).json({ error: "Affiliate partner not found" });
      }

      res.json(updatedPartner);
    } catch (error) {
      console.error("Error updating affiliate partner:", error);
      res.status(500).json({ error: "Failed to update affiliate partner" });
    }
  });

  // **TRANSACTION MANAGEMENT**

  // Get affiliate transactions with filters
  app.get("/api/affiliates/transactions", devAuth, async (req, res) => {
    try {
      const { 
        affiliateId, 
        status, 
        transactionType,
        startDate,
        endDate,
        limit = 50,
        offset = 0
      } = req.query;

      let query = db
        .select({
          id: affiliateTransactions.id,
          affiliateId: affiliateTransactions.affiliateId,
          companyName: affiliatePartners.companyName,
          referenceId: affiliateTransactions.referenceId,
          transactionType: affiliateTransactions.transactionType,
          saleAmount: affiliateTransactions.saleAmount,
          commissionRate: affiliateTransactions.commissionRate,
          commissionAmount: affiliateTransactions.commissionAmount,
          customerEmail: affiliateTransactions.customerEmail,
          status: affiliateTransactions.status,
          paidAt: affiliateTransactions.paidAt,
          createdAt: affiliateTransactions.createdAt,
        })
        .from(affiliateTransactions)
        .leftJoin(affiliatePartners, eq(affiliateTransactions.affiliateId, affiliatePartners.id));

      // Apply filters
      const conditions = [];
      if (affiliateId) conditions.push(eq(affiliateTransactions.affiliateId, affiliateId as string));
      if (status) conditions.push(eq(affiliateTransactions.status, status as string));
      if (transactionType) conditions.push(eq(affiliateTransactions.transactionType, transactionType as string));
      if (startDate) conditions.push(gte(affiliateTransactions.createdAt, new Date(startDate as string)));
      if (endDate) conditions.push(lte(affiliateTransactions.createdAt, new Date(endDate as string)));

      if (conditions.length > 0) {
        query = query.where(and(...conditions));
      }

      const transactions = await query
        .orderBy(desc(affiliateTransactions.createdAt))
        .limit(parseInt(limit as string))
        .offset(parseInt(offset as string));

      res.json(transactions);
    } catch (error) {
      console.error("Error fetching affiliate transactions:", error);
      res.status(500).json({ error: "Failed to fetch affiliate transactions" });
    }
  });

  // Create new affiliate transaction (for manual entry or API integration)
  app.post("/api/affiliates/transactions", devAuth, async (req, res) => {
    try {
      const {
        affiliateId,
        referenceId,
        transactionType,
        saleAmount,
        commissionRate,
        customerEmail
      } = req.body;

      // Calculate commission amount
      const commissionAmount = (parseFloat(saleAmount) * parseFloat(commissionRate)) / 100;

      const [newTransaction] = await db
        .insert(affiliateTransactions)
        .values({
          affiliateId,
          referenceId,
          transactionType,
          saleAmount,
          commissionRate,
          commissionAmount: commissionAmount.toString(),
          customerEmail,
          status: 'confirmed'
        })
        .returning();

      // Update affiliate partner totals
      await db
        .update(affiliatePartners)
        .set({
          totalReferrals: sql`${affiliatePartners.totalReferrals} + 1`,
          completedSales: sql`${affiliatePartners.completedSales} + 1`,
          totalCommissions: sql`${affiliatePartners.totalCommissions} + ${commissionAmount}`,
          updatedAt: new Date()
        })
        .where(eq(affiliatePartners.id, affiliateId));

      res.status(201).json(newTransaction);
    } catch (error) {
      console.error("Error creating affiliate transaction:", error);
      res.status(500).json({ error: "Failed to create affiliate transaction" });
    }
  });

  // **ANALYTICS AND REPORTING**

  // Get affiliate performance dashboard data
  app.get("/api/affiliates/dashboard", devAuth, async (req, res) => {
    try {
      const { period = '30' } = req.query; // days
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - parseInt(period as string));

      // Overall metrics
      const [overallStats] = await db
        .select({
          totalPartners: count(affiliatePartners.id),
          activePartners: sum(sql`CASE WHEN ${affiliatePartners.status} = 'active' THEN 1 ELSE 0 END`),
          totalCommissions: sum(affiliatePartners.totalCommissions),
          totalSales: sum(affiliatePartners.completedSales),
          avgConversionRate: avg(affiliatePartners.conversionRate)
        })
        .from(affiliatePartners);

      // Recent transactions
      const recentTransactions = await db
        .select({
          id: affiliateTransactions.id,
          companyName: affiliatePartners.companyName,
          transactionType: affiliateTransactions.transactionType,
          saleAmount: affiliateTransactions.saleAmount,
          commissionAmount: affiliateTransactions.commissionAmount,
          status: affiliateTransactions.status,
          createdAt: affiliateTransactions.createdAt,
        })
        .from(affiliateTransactions)
        .leftJoin(affiliatePartners, eq(affiliateTransactions.affiliateId, affiliatePartners.id))
        .where(gte(affiliateTransactions.createdAt, startDate))
        .orderBy(desc(affiliateTransactions.createdAt))
        .limit(10);

      // Top performers
      const topPerformers = await db
        .select({
          id: affiliatePartners.id,
          companyName: affiliatePartners.companyName,
          partnershipType: affiliatePartners.partnershipType,
          totalCommissions: affiliatePartners.totalCommissions,
          completedSales: affiliatePartners.completedSales,
          conversionRate: affiliatePartners.conversionRate
        })
        .from(affiliatePartners)
        .where(eq(affiliatePartners.status, 'active'))
        .orderBy(desc(affiliatePartners.totalCommissions))
        .limit(5);

      // Commission by type
      const commissionsByType = await db
        .select({
          transactionType: affiliateTransactions.transactionType,
          totalCommissions: sum(affiliateTransactions.commissionAmount),
          transactionCount: count(affiliateTransactions.id)
        })
        .from(affiliateTransactions)
        .where(gte(affiliateTransactions.createdAt, startDate))
        .groupBy(affiliateTransactions.transactionType);

      res.json({
        overallStats,
        recentTransactions,
        topPerformers,
        commissionsByType,
        period: parseInt(period as string)
      });
    } catch (error) {
      console.error("Error fetching affiliate dashboard:", error);
      res.status(500).json({ error: "Failed to fetch affiliate dashboard data" });
    }
  });

  // Get partner-specific performance report
  app.get("/api/affiliates/partners/:id/performance", devAuth, async (req, res) => {
    try {
      const partnerId = req.params.id;
      const { period = '90' } = req.query;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - parseInt(period as string));

      // Partner details
      const [partner] = await db
        .select()
        .from(affiliatePartners)
        .where(eq(affiliatePartners.id, partnerId));

      if (!partner) {
        return res.status(404).json({ error: "Affiliate partner not found" });
      }

      // Transaction history
      const transactions = await db
        .select()
        .from(affiliateTransactions)
        .where(and(
          eq(affiliateTransactions.affiliateId, partnerId),
          gte(affiliateTransactions.createdAt, startDate)
        ))
        .orderBy(desc(affiliateTransactions.createdAt));

      // Monthly breakdown
      const monthlyBreakdown = await db
        .select({
          month: sql`DATE_TRUNC('month', ${affiliateTransactions.createdAt})`,
          totalSales: count(affiliateTransactions.id),
          totalCommissions: sum(affiliateTransactions.commissionAmount),
          avgOrderValue: avg(affiliateTransactions.saleAmount)
        })
        .from(affiliateTransactions)
        .where(and(
          eq(affiliateTransactions.affiliateId, partnerId),
          gte(affiliateTransactions.createdAt, startDate)
        ))
        .groupBy(sql`DATE_TRUNC('month', ${affiliateTransactions.createdAt})`)
        .orderBy(sql`DATE_TRUNC('month', ${affiliateTransactions.createdAt})`);

      res.json({
        partner,
        transactions,
        monthlyBreakdown,
        period: parseInt(period as string)
      });
    } catch (error) {
      console.error("Error fetching partner performance:", error);
      res.status(500).json({ error: "Failed to fetch partner performance data" });
    }
  });

  // Update transaction status (for payment processing)
  app.put("/api/affiliates/transactions/:id/status", devAuth, async (req, res) => {
    try {
      const transactionId = req.params.id;
      const { status, paymentMethod } = req.body;

      const updateData: any = { status, updatedAt: new Date() };
      
      if (status === 'paid') {
        updateData.paidAt = new Date();
        updateData.paymentMethod = paymentMethod;
      }

      const [updatedTransaction] = await db
        .update(affiliateTransactions)
        .set(updateData)
        .where(eq(affiliateTransactions.id, transactionId))
        .returning();

      if (!updatedTransaction) {
        return res.status(404).json({ error: "Transaction not found" });
      }

      res.json(updatedTransaction);
    } catch (error) {
      console.error("Error updating transaction status:", error);
      res.status(500).json({ error: "Failed to update transaction status" });
    }
  });

}