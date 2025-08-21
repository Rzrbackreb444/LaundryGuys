import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CheckCircle, Star, TrendingUp, Users, Eye, Calendar, DollarSign } from 'lucide-react';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface AdvertisingPackage {
  id: string;
  packageName: string;
  description: string;
  price: string;
  billingPeriod: string;
  duration: number;
  featuredPlacement: boolean;
  topOfSearch: boolean;
  facebookGroupPost: boolean;
  socialMediaShare: boolean;
  emailBlast: boolean;
  homepageSlider: boolean;
  maxListingsIncluded: number;
  guaranteedViews?: number;
  premiumBadge: boolean;
  active: boolean;
  sortOrder: number;
}

function PaymentForm({ clientSecret, onSuccess }: { clientSecret: string; onSuccess: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + '/advertising?success=true',
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful!",
        description: "Your advertising package is now active!",
      });
      onSuccess();
    }
    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="payment-form">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full mt-4"
        data-testid="button-submit-payment"
      >
        {isProcessing ? 'Processing...' : 'Complete Purchase'}
      </Button>
    </form>
  );
}

function AdvertisingPackageCard({ 
  pkg, 
  onPurchase, 
  isPopular = false 
}: { 
  pkg: AdvertisingPackage; 
  onPurchase: (packageId: string) => void;
  isPopular?: boolean;
}) {
  const benefits = [
    pkg.featuredPlacement && "Featured placement",
    pkg.topOfSearch && "Top of search results", 
    pkg.facebookGroupPost && "65K+ Facebook group post",
    pkg.socialMediaShare && "Social media shares",
    pkg.emailBlast && "Email blast to buyers",
    pkg.homepageSlider && "Homepage slider",
    pkg.premiumBadge && "Premium badge",
    pkg.guaranteedViews && `${pkg.guaranteedViews.toLocaleString()} guaranteed views`
  ].filter(Boolean);

  return (
    <Card className={`relative ${isPopular ? 'border-primary shadow-lg' : ''}`} data-testid={`card-package-${pkg.id}`}>
      {isPopular && (
        <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
          <Star className="w-3 h-3 mr-1" />
          Most Popular
        </Badge>
      )}
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span data-testid={`text-package-name-${pkg.id}`}>{pkg.packageName}</span>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary" data-testid={`text-price-${pkg.id}`}>
              ${pkg.price}
            </div>
            <div className="text-sm text-muted-foreground capitalize">
              {pkg.billingPeriod}
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-muted-foreground" data-testid={`text-description-${pkg.id}`}>
          {pkg.description}
        </p>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{pkg.duration} days</span>
          </div>
          {pkg.maxListingsIncluded > 1 && (
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>Up to {pkg.maxListingsIncluded} listings</span>
            </div>
          )}
        </div>

        <Separator />
        
        <div className="space-y-2">
          <h4 className="font-semibold text-sm">What's Included:</h4>
          <ul className="space-y-1">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <Button 
          onClick={() => onPurchase(pkg.id)}
          className="w-full"
          size="lg"
          data-testid={`button-purchase-${pkg.id}`}
        >
          <DollarSign className="w-4 h-4 mr-2" />
          Purchase Now
        </Button>
      </CardContent>
    </Card>
  );
}

export default function Advertising() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  // Fetch advertising packages
  const { data: packages = [], isLoading } = useQuery<AdvertisingPackage[]>({
    queryKey: ['/api/advertising/packages'],
  });

  // Purchase mutation
  const purchaseMutation = useMutation({
    mutationFn: async (packageId: string) => {
      const response = await apiRequest('POST', '/api/advertising/purchase', { packageId });
      return response.json();
    },
    onSuccess: (data) => {
      setClientSecret(data.clientSecret);
    },
    onError: () => {
      toast({
        title: "Purchase Failed",
        description: "Failed to initiate purchase. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePurchase = (packageId: string) => {
    setSelectedPackage(packageId);
    purchaseMutation.mutate(packageId);
  };

  const handlePaymentSuccess = () => {
    setClientSecret(null);
    setSelectedPackage(null);
    toast({
      title: "Success!",
      description: "Your advertising package is now active!",
    });
    queryClient.invalidateQueries({ queryKey: ['/api/advertising/packages'] });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12" data-testid="section-header">
          <h1 className="text-4xl font-bold mb-4">
            Boost Your Laundromat Listing
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Get maximum exposure to 65,000+ qualified buyers
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>65,100 Facebook Group Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>10K+ Monthly Visitors</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>3x Faster Sales</span>
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        {clientSecret && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" data-testid="modal-payment">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Complete Your Purchase</CardTitle>
              </CardHeader>
              <CardContent>
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <PaymentForm 
                    clientSecret={clientSecret} 
                    onSuccess={handlePaymentSuccess}
                  />
                </Elements>
                <Button 
                  variant="outline" 
                  className="w-full mt-2"
                  onClick={() => setClientSecret(null)}
                  data-testid="button-cancel-payment"
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="grid-packages">
          {packages.map((pkg, index) => (
            <AdvertisingPackageCard
              key={pkg.id}
              pkg={pkg}
              onPurchase={handlePurchase}
              isPopular={index === 1} // Mark Premium Monthly as popular
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto bg-primary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Sell Your Laundromat Fast?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join thousands of successful sellers who've found buyers through our platform
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">65K+</div>
                  <div className="text-sm text-muted-foreground">Active Buyers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">$2.3M+</div>
                  <div className="text-sm text-muted-foreground">Sales This Year</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">21 Days</div>
                  <div className="text-sm text-muted-foreground">Average Sale Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}