import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Download, ArrowRight, Home } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/useAuth';

export default function PaymentSuccess() {
  const [paymentData, setPaymentData] = useState<any>(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Get payment intent from URL
    const urlParams = new URLSearchParams(window.location.search);
    const paymentIntentId = urlParams.get('payment_intent');
    const paymentIntentClientSecret = urlParams.get('payment_intent_client_secret');

    if (paymentIntentId) {
      // In a real app, you'd verify the payment status with your backend
      setPaymentData({
        id: paymentIntentId,
        status: 'succeeded',
        amount: 299, // This would come from your backend
        service: 'Location Analysis Pro'
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
            <p className="text-slate-300">
              Thank you for your purchase. Your order has been processed successfully.
            </p>
          </div>

          {/* Payment Details */}
          {paymentData && (
            <Card className="bg-slate-800/50 border-slate-600 mb-6">
              <CardHeader>
                <CardTitle className="text-white">Order Confirmation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Service:</span>
                  <span className="text-white font-medium">{paymentData.service}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Amount:</span>
                  <Badge variant="secondary" className="bg-green-600 text-white">
                    ${paymentData.amount}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Payment ID:</span>
                  <span className="text-white font-mono text-sm">{paymentData.id}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Status:</span>
                  <Badge variant="secondary" className="bg-green-600 text-white">
                    Completed
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="bg-slate-800/50 border-slate-600 mb-6">
            <CardHeader>
              <CardTitle className="text-white">What's Next?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Email Confirmation</p>
                    <p className="text-slate-300 text-sm">
                      You'll receive a detailed receipt and service instructions via email within 5 minutes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Service Access</p>
                    <p className="text-slate-300 text-sm">
                      Your premium service is now available in your dashboard.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Expert Support</p>
                    <p className="text-slate-300 text-sm">
                      Our team will contact you within 24 hours to schedule your consultation.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {isAuthenticated ? (
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/api/login" className="flex-1">
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Create Account
                </Button>
              </Link>
            )}
            
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                <Home className="h-4 w-4 mr-2" />
                Return Home
              </Button>
            </Link>
          </div>

          {/* Download Receipt */}
          <div className="mt-6 text-center">
            <Button variant="ghost" className="text-slate-400 hover:text-white">
              <Download className="h-4 w-4 mr-2" />
              Download Receipt
            </Button>
          </div>

          {/* Contact Support */}
          <Card className="bg-blue-900/20 border-blue-500/50 mt-8">
            <CardContent className="p-4 text-center">
              <p className="text-blue-300 text-sm">
                Questions about your order? 
                <Link href="/consulting" className="text-blue-400 hover:underline ml-1">
                  Contact our support team
                </Link> for immediate assistance.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}