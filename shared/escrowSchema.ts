import { z } from 'zod';
import { createInsertSchema } from 'drizzle-zod';

// Escrow transaction schema for trust-based payments
export const escrowTransactionSchema = z.object({
  id: z.string().uuid(),
  listingId: z.string().uuid(),
  sellerId: z.string(),
  buyerId: z.string(),
  amount: z.number().positive(),
  platformCommission: z.number().min(0),
  sellerPayout: z.number().positive(),
  
  // Stripe payment intent and transfer details
  stripePaymentIntentId: z.string().optional(),
  stripeTransferId: z.string().optional(),
  
  // Escrow status tracking
  status: z.enum(['pending', 'funded', 'in_dispute', 'released', 'refunded', 'completed']),
  
  // Timeline tracking
  fundedAt: z.date().optional(),
  releasedAt: z.date().optional(),
  completedAt: z.date().optional(),
  
  // Dispute handling
  disputeReason: z.string().optional(),
  disputeNotes: z.string().optional(),
  
  // Verification requirements
  requiresInspection: z.boolean().default(false),
  inspectionPeriodDays: z.number().min(1).max(30).default(7),
  
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date())
});

export type EscrowTransaction = z.infer<typeof escrowTransactionSchema>;

// Escrow milestone schema for complex transactions
export const escrowMilestoneSchema = z.object({
  id: z.string().uuid(),
  escrowTransactionId: z.string().uuid(),
  description: z.string(),
  amount: z.number().positive(),
  status: z.enum(['pending', 'completed', 'disputed']),
  dueDate: z.date().optional(),
  completedAt: z.date().optional(),
  notes: z.string().optional(),
  createdAt: z.date().default(() => new Date())
});

export type EscrowMilestone = z.infer<typeof escrowMilestoneSchema>;

// Trust verification schema
export const trustVerificationSchema = z.object({
  userId: z.string(),
  verificationLevel: z.enum(['basic', 'verified', 'premium', 'enterprise']),
  
  // Identity verification
  identityVerified: z.boolean().default(false),
  businessVerified: z.boolean().default(false),
  addressVerified: z.boolean().default(false),
  phoneVerified: z.boolean().default(false),
  
  // Financial verification
  bankAccountVerified: z.boolean().default(false),
  creditCheckCompleted: z.boolean().default(false),
  
  // Platform history
  transactionCount: z.number().min(0).default(0),
  successfulTransactions: z.number().min(0).default(0),
  disputeCount: z.number().min(0).default(0),
  averageRating: z.number().min(0).max(5).default(0),
  
  // Trust score (0-100)
  trustScore: z.number().min(0).max(100).default(50),
  
  createdAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date())
});

export type TrustVerification = z.infer<typeof trustVerificationSchema>;

// Escrow settings for different transaction types
export const escrowSettingsSchema = z.object({
  // Equipment transactions
  equipmentEscrow: z.object({
    enabled: z.boolean().default(true),
    inspectionPeriod: z.number().default(7), // days
    autoReleaseDays: z.number().default(14), // auto-release if no disputes
    maxAmount: z.number().default(100000), // max escrow amount
    requiredTrustLevel: z.enum(['basic', 'verified']).default('basic')
  }),
  
  // Real estate transactions
  realEstateEscrow: z.object({
    enabled: z.boolean().default(true),
    inspectionPeriod: z.number().default(30), // days
    autoReleaseDays: z.number().default(45), // longer for real estate
    maxAmount: z.number().default(50000), // earnest money, not full purchase
    requiredTrustLevel: z.enum(['verified', 'premium']).default('verified')
  }),
  
  // High-value transactions
  premiumEscrow: z.object({
    enabled: z.boolean().default(true),
    inspectionPeriod: z.number().default(14), // days
    autoReleaseDays: z.number().default(21),
    minAmount: z.number().default(25000), // premium escrow threshold
    requiredTrustLevel: z.enum(['premium', 'enterprise']).default('premium'),
    requiresInsurance: z.boolean().default(true)
  })
});

export type EscrowSettings = z.infer<typeof escrowSettingsSchema>;

// Commission calculation helpers
export function calculatePlatformCommission(amount: number, transactionType: 'equipment' | 'real_estate'): number {
  if (transactionType === 'equipment') {
    return Math.round(amount * 0.015 * 100) / 100; // 1.5%
  } else {
    return Math.round(amount * 0.005 * 100) / 100; // 0.5%
  }
}

export function calculateSellerPayout(amount: number, commission: number): number {
  return Math.round((amount - commission) * 100) / 100;
}

// Trust score calculation
export function calculateTrustScore(verification: Partial<TrustVerification>): number {
  let score = 50; // base score
  
  // Identity verification bonuses
  if (verification.identityVerified) score += 15;
  if (verification.businessVerified) score += 10;
  if (verification.addressVerified) score += 5;
  if (verification.phoneVerified) score += 5;
  if (verification.bankAccountVerified) score += 10;
  
  // Transaction history bonuses
  const successRate = verification.transactionCount && verification.successfulTransactions 
    ? verification.successfulTransactions / verification.transactionCount 
    : 0;
  
  if (successRate >= 0.95) score += 15;
  else if (successRate >= 0.90) score += 10;
  else if (successRate >= 0.80) score += 5;
  
  // Penalties
  const disputeRate = verification.transactionCount && verification.disputeCount
    ? verification.disputeCount / verification.transactionCount
    : 0;
    
  if (disputeRate > 0.1) score -= 20;
  else if (disputeRate > 0.05) score -= 10;
  
  return Math.max(0, Math.min(100, score));
}

// Escrow eligibility check
export function checkEscrowEligibility(
  amount: number,
  transactionType: 'equipment' | 'real_estate',
  sellerTrust: TrustVerification,
  buyerTrust: TrustVerification
): { eligible: boolean; reason?: string; requiredUpgrades?: string[] } {
  const settings = getEscrowSettings(transactionType);
  const requiredUpgrades: string[] = [];
  
  // Check amount limits
  if (amount > settings.maxAmount) {
    return {
      eligible: false,
      reason: `Amount exceeds escrow limit of $${settings.maxAmount.toLocaleString()}`
    };
  }
  
  // Check trust levels
  const requiredLevel = settings.requiredTrustLevel;
  const trustLevels = ['basic', 'verified', 'premium', 'enterprise'];
  const requiredIndex = trustLevels.indexOf(requiredLevel);
  
  const sellerIndex = trustLevels.indexOf(sellerTrust.verificationLevel);
  const buyerIndex = trustLevels.indexOf(buyerTrust.verificationLevel);
  
  if (sellerIndex < requiredIndex) {
    requiredUpgrades.push(`Seller needs ${requiredLevel} verification`);
  }
  
  if (buyerIndex < requiredIndex) {
    requiredUpgrades.push(`Buyer needs ${requiredLevel} verification`);
  }
  
  // Check trust scores
  if (sellerTrust.trustScore < 70) {
    requiredUpgrades.push('Seller needs higher trust score (currently ' + sellerTrust.trustScore + '/100)');
  }
  
  if (buyerTrust.trustScore < 70) {
    requiredUpgrades.push('Buyer needs higher trust score (currently ' + buyerTrust.trustScore + '/100)');
  }
  
  return {
    eligible: requiredUpgrades.length === 0,
    requiredUpgrades: requiredUpgrades.length > 0 ? requiredUpgrades : undefined
  };
}

function getEscrowSettings(transactionType: 'equipment' | 'real_estate') {
  const defaultSettings = escrowSettingsSchema.parse({});
  return transactionType === 'equipment' ? defaultSettings.equipmentEscrow : defaultSettings.realEstateEscrow;
}