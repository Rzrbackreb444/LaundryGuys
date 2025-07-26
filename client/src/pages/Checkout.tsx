import { useState, useEffect } from 'react';
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, CreditCard, Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/useAuth';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckoutFormProps {
  amount: number;
  serviceName: string;
  description: string;
}

const CheckoutForm = ({ amount, serviceName, description }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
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
          title: "Payment Successful",
          description: "Thank you for your purchase! You'll receive a confirmation email shortly.",
        });
      }
    } catch (error) {
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Service Summary */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">{serviceName}</h3>
              <p className="text-slate-300 text-sm mt-1">{description}</p>
            </div>
            <Badge variant="secondary" className="bg-teal-600 text-white">
              ${amount.toFixed(2)}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <CheckCircle className="h-4 w-4" />
            <span>Secure payment processed by Stripe</span>
          </div>
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Card className="bg-slate-800/50 border-slate-600">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <PaymentElement className="mb-6" />
          
          <Button 
            type="submit" 
            className="w-full bg-teal-600 hover:bg-teal-700" 
            disabled={!stripe || isProcessing}
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                Processing...
              </div>
            ) : (
              <>
                <Shield className="h-4 w-4 mr-2" />
                Pay ${amount.toFixed(2)}
              </>
            )}
          </Button>

          <div className="mt-4 text-center">
            <p className="text-slate-400 text-xs">
              Powered by <span className="text-blue-400">Stripe</span> • Your payment information is secure and encrypted
            </p>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [paymentData, setPaymentData] = useState<{
    amount: number;
    serviceName: string;
    description: string;
  } | null>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Get payment data from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const amount = parseFloat(urlParams.get('amount') || '0');
    const serviceName = urlParams.get('service') || 'Platform Service';
    const description = urlParams.get('description') || 'Laundry Guys Platform Service';

    if (amount > 0) {
      setPaymentData({ amount, serviceName, description });

      // Create PaymentIntent
      fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount, 
          description: `${serviceName} - ${description}` 
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        }
      })
      .catch(error => {
        console.error('Payment intent creation failed:', error);
      });
    }
  }, []);

  if (!paymentData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800/50 border-slate-600 p-8 text-center">
          <CardContent>
            <h2 className="text-xl font-bold text-white mb-4">Invalid Payment Request</h2>
            <p className="text-slate-300 mb-6">No payment information found. Please return to the service page and try again.</p>
            <Link href="/">
              <Button className="bg-teal-600 hover:bg-teal-700">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Return Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-300">Preparing secure payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Secure Checkout</h1>
          <p className="text-slate-300">Complete your purchase for premium laundromat services</p>
        </div>

        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Services
            </Button>
          </Link>
        </div>

        {/* Authentication Notice */}
        {!isAuthenticated && (
          <Card className="bg-blue-900/20 border-blue-500/50 mb-6">
            <CardContent className="p-4">
              <p className="text-blue-300 text-sm text-center">
                <strong>Note:</strong> You can complete this purchase as a guest. 
                <Link href="/api/login" className="text-blue-400 hover:underline ml-1">
                  Sign in
                </Link> for order history and account features.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Checkout Form */}
        <div className="max-w-lg mx-auto">
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm 
              amount={paymentData.amount}
              serviceName={paymentData.serviceName}
              description={paymentData.description}
            />
          </Elements>
        </div>

        {/* Trust Signals */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-6 text-slate-400 text-sm">
            <div className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <CreditCard className="h-4 w-4" />
              <span>Stripe Protected</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              <span>Money-Back Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}