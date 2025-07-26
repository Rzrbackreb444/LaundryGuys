import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
// Note: Table component would need to be imported from shadcn/ui if available
import { CreditCard, Download, Calendar, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'wouter';

interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created: Date;
  description: string;
}

export default function PaymentDashboard() {
  const { isAuthenticated, user } = useAuth();

  const { data: payments = [], isLoading } = useQuery<Payment[]>({
    queryKey: ['/api/payment-history'],
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000 // 5 minutes
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800/50 border-slate-600 p-8 text-center">
          <CardContent>
            <h2 className="text-xl font-bold text-white mb-4">Authentication Required</h2>
            <p className="text-slate-300 mb-6">Please sign in to view your payment history.</p>
            <Link href="/api/login">
              <Button className="bg-teal-600 hover:bg-teal-700">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const paymentsArray = Array.isArray(payments) ? payments : [];
  const totalSpent = paymentsArray.reduce((sum: number, payment: Payment) => sum + payment.amount, 0);
  const successfulPayments = paymentsArray.filter((p: Payment) => p.status === 'succeeded');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Payment Dashboard</h1>
          <p className="text-slate-300">Manage your purchases and payment history</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">Total Spent</p>
                  <p className="text-2xl font-bold text-white">${totalSpent.toFixed(2)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">Successful Orders</p>
                  <p className="text-2xl font-bold text-white">{successfulPayments.length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">Total Orders</p>
                  <p className="text-2xl font-bold text-white">{paymentsArray.length}</p>
                </div>
                <CreditCard className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment History */}
        <Card className="bg-slate-800/50 border-slate-600">
          <CardHeader>
            <CardTitle className="text-white">Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-slate-300">Loading payment history...</p>
              </div>
            ) : paymentsArray.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No Payments Yet</h3>
                <p className="text-slate-400 mb-6">You haven't made any purchases yet.</p>
                <Link href="/consulting">
                  <Button className="bg-teal-600 hover:bg-teal-700">
                    Browse Services
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {paymentsArray.map((payment: Payment) => (
                  <Card key={payment.id} className="bg-slate-700/50 border-slate-500">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-slate-400" />
                            <span className="text-white text-sm">
                              {new Date(payment.created).toLocaleDateString()}
                            </span>
                          </div>
                          <h4 className="text-white font-medium">{payment.description}</h4>
                          <p className="text-slate-300 text-sm font-mono">
                            ${payment.amount.toFixed(2)} {payment.currency.toUpperCase()}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant={payment.status === 'succeeded' ? 'default' : 'destructive'}
                            className={payment.status === 'succeeded' ? 'bg-green-600' : 'bg-red-600'}
                          >
                            {payment.status === 'succeeded' ? (
                              <>
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Paid
                              </>
                            ) : (
                              <>
                                <AlertCircle className="h-3 w-3 mr-1" />
                                {payment.status}
                              </>
                            )}
                          </Badge>
                          
                          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                            <Download className="h-4 w-4 mr-1" />
                            Receipt
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="bg-slate-800/50 border-slate-600">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/consulting" className="block">
                <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                  Browse Consulting Services
                </Button>
              </Link>
              <Link href="/location-analysis" className="block">
                <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                  Order Location Analysis
                </Button>
              </Link>
              <Link href="/equipment" className="block">
                <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                  Equipment Marketplace
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-600">
            <CardHeader>
              <CardTitle className="text-white">Account Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white">{user?.email || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Member Since</p>
                <p className="text-white">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
              </div>
              <Link href="/api/logout" className="block">
                <Button variant="outline" className="w-full border-red-500 text-red-400 hover:bg-red-500 hover:text-white">
                  Sign Out
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}