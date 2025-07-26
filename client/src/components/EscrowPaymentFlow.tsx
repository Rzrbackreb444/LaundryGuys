import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, Shield, Clock, AlertTriangle, DollarSign } from 'lucide-react';
import { EscrowTransaction, TrustVerification, checkEscrowEligibility, calculatePlatformCommission, calculateSellerPayout } from '@shared/escrowSchema';

interface EscrowPaymentFlowProps {
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  transactionType: 'equipment' | 'real_estate';
  sellerId: string;
  buyerId: string;
  sellerTrust: TrustVerification;
  buyerTrust: TrustVerification;
  onInitiateEscrow: (amount: number) => void;
}

export function EscrowPaymentFlow({
  listingId,
  listingTitle,
  listingPrice,
  transactionType,
  sellerId,
  buyerId,
  sellerTrust,
  buyerTrust,
  onInitiateEscrow
}: EscrowPaymentFlowProps) {
  const [agreedPrice, setAgreedPrice] = useState(listingPrice);
  const [step, setStep] = useState<'eligibility' | 'terms' | 'payment' | 'processing'>('eligibility');

  const platformCommission = calculatePlatformCommission(agreedPrice, transactionType);
  const sellerPayout = calculateSellerPayout(agreedPrice, platformCommission);
  const eligibility = checkEscrowEligibility(agreedPrice, transactionType, sellerTrust, buyerTrust);

  const inspectionDays = transactionType === 'real_estate' ? 30 : 7;
  const autoReleaseDays = transactionType === 'real_estate' ? 45 : 14;

  const handleInitiateEscrow = () => {
    onInitiateEscrow(agreedPrice);
    setStep('processing');
  };

  const getTrustBadgeVariant = (score: number) => {
    if (score >= 90) return 'default';
    if (score >= 70) return 'secondary';
    return 'destructive';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Trust Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Trust-Based Escrow Payment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium">Seller Trust Score</Label>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={getTrustBadgeVariant(sellerTrust.trustScore)}>
                  {sellerTrust.trustScore}/100
                </Badge>
                <span className="text-sm text-gray-600">{sellerTrust.verificationLevel}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Buyer Trust Score</Label>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={getTrustBadgeVariant(buyerTrust.trustScore)}>
                  {buyerTrust.trustScore}/100
                </Badge>
                <span className="text-sm text-gray-600">{buyerTrust.verificationLevel}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Eligibility Check */}
      {!eligibility.eligible && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <div className="space-y-2">
              <p>Escrow payment not available for this transaction:</p>
              <ul className="list-disc list-inside text-sm">
                {eligibility.requiredUpgrades?.map((upgrade, index) => (
                  <li key={index}>{upgrade}</li>
                ))}
              </ul>
              <p className="text-sm mt-2">
                Contact support to upgrade verification levels and enable escrow protection.
              </p>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {eligibility.eligible && (
        <>
          {/* Price Agreement */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">{listingTitle}</Label>
                <p className="text-sm text-gray-600">Listed at ${listingPrice.toLocaleString()}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="agreed-price">Agreed Purchase Price</Label>
                <Input
                  id="agreed-price"
                  type="number"
                  value={agreedPrice}
                  onChange={(e) => setAgreedPrice(Number(e.target.value))}
                  placeholder="Enter agreed price"
                />
              </div>

              <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Purchase Price:</span>
                  <span>${agreedPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Platform Commission ({transactionType === 'equipment' ? '1.5%' : '0.5%'}):</span>
                  <span>${platformCommission.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Seller Receives:</span>
                  <span>${sellerPayout.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Escrow Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Escrow Protection Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div>
                      <div className="font-medium">Inspection Period</div>
                      <div className="text-gray-600">{inspectionDays} days</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <div>
                      <div className="font-medium">Escrow Protection</div>
                      <div className="text-gray-600">Full refund available</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-teal-600" />
                    <div>
                      <div className="font-medium">Auto-Release</div>
                      <div className="text-gray-600">{autoReleaseDays} days</div>
                    </div>
                  </div>
                </div>

                <Alert>
                  <AlertDescription className="text-sm">
                    <strong>How Escrow Works:</strong>
                    <ol className="list-decimal list-inside mt-2 space-y-1">
                      <li>Buyer funds escrow with full purchase amount</li>
                      <li>Seller ships/delivers item with tracking</li>
                      <li>Buyer has {inspectionDays} days to inspect and approve</li>
                      <li>Funds automatically release to seller after approval or {autoReleaseDays} days</li>
                      <li>Disputes handled by platform mediation service</li>
                    </ol>
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>

          {/* Payment Action */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                {step === 'processing' ? (
                  <div className="space-y-2">
                    <div className="animate-spin h-8 w-8 border-4 border-teal-600 border-t-transparent rounded-full mx-auto" />
                    <p className="text-sm text-gray-600">Setting up secure escrow payment...</p>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-gray-600">
                      By proceeding, you agree to fund ${agreedPrice.toLocaleString()} into secure escrow
                    </p>
                    <Button 
                      onClick={handleInitiateEscrow}
                      size="lg"
                      className="w-full"
                      disabled={!eligibility.eligible}
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Fund Escrow & Complete Purchase
                    </Button>
                    <p className="text-xs text-gray-500">
                      Powered by Stripe • Your payment is fully protected
                    </p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}