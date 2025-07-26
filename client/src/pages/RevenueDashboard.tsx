import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Users, CreditCard } from "lucide-react";
import SimpleSEOHead from "@/components/SimpleSEOHead";

interface RevenueData {
  totalRevenue: number;
  totalTokensSpent: number;
  transactionCount: number;
  averageTransactionValue: number;
}

interface TokenTransaction {
  id: string;
  type: string;
  amount: number;
  description: string;
  createdAt: string;
  balanceAfter: number;
}

export default function RevenueDashboard() {
  const { data: revenueData, isLoading } = useQuery<RevenueData>({
    queryKey: ["/api/revenue/dashboard"],
  });

  const { data: tokenTransactions } = useQuery<TokenTransaction[]>({
    queryKey: ["/api/tokens/transactions"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <SimpleSEOHead 
        title="Revenue Dashboard - Laundry Guys"
        description="Real-time revenue tracking and business analytics for the Laundry Guys platform"
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-teal-400 mb-2">Revenue Dashboard</h1>
          <p className="text-gray-300">Real-time platform revenue and engagement metrics</p>
        </div>

        {/* Revenue Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                ${revenueData?.totalRevenue?.toFixed(2) || '0.00'}
              </div>
              <p className="text-xs text-gray-400">
                From token sales and premium services
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Tokens Spent</CardTitle>
              <TrendingUp className="h-4 w-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {revenueData?.totalTokensSpent?.toLocaleString() || '0'}
              </div>
              <p className="text-xs text-gray-400">
                Platform engagement metric
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Transactions</CardTitle>
              <CreditCard className="h-4 w-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {revenueData?.transactionCount || 0}
              </div>
              <p className="text-xs text-gray-400">
                Total platform transactions
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Avg Transaction</CardTitle>
              <Users className="h-4 w-4 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                ${revenueData?.averageTransactionValue?.toFixed(2) || '0.00'}
              </div>
              <p className="text-xs text-gray-400">
                Average revenue per transaction
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-xl text-white">Recent Token Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tokenTransactions?.slice(0, 10).map((transaction: any) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Badge 
                      variant={transaction.type === 'add' ? 'default' : 'destructive'}
                      className={transaction.type === 'add' ? 'bg-green-600' : 'bg-red-600'}
                    >
                      {transaction.type === 'add' ? '+' : '-'}{Math.abs(transaction.amount)} tokens
                    </Badge>
                    <div>
                      <p className="text-white font-medium">{transaction.description}</p>
                      <p className="text-sm text-gray-400">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">
                      Balance: {transaction.balanceAfter} tokens
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Projections */}
        <Card className="bg-gray-800 border-gray-700 mt-8">
          <CardHeader>
            <CardTitle className="text-xl text-white">Revenue Projections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-teal-400 mb-2">Conservative (Year 1)</h3>
                <p className="text-3xl font-bold text-white">$30K</p>
                <p className="text-sm text-gray-400">Token sales + consulting</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-teal-400 mb-2">Growth (Year 2)</h3>
                <p className="text-3xl font-bold text-white">$150K</p>
                <p className="text-sm text-gray-400">Premium services expansion</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-teal-400 mb-2">Scale (Year 3)</h3>
                <p className="text-3xl font-bold text-white">$500K</p>
                <p className="text-sm text-gray-400">White-label partnerships</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}