import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/SEOHead';
import { 
  Receipt, 
  Download, 
  Search, 
  Calendar, 
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

export default function PurchaseHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  const purchases = [
    {
      id: 'PH-001',
      date: '2025-01-26',
      type: 'Consultation',
      description: 'Expert Business Consultation - Nicholas Kremers',
      amount: 399.00,
      status: 'completed',
      downloadUrl: '/downloads/consultation-summary-001.pdf'
    },
    {
      id: 'PH-002',
      date: '2025-01-25',
      type: 'Location Analysis',
      description: 'AI-Powered Location Analysis - Downtown Seattle',
      amount: 299.00,
      status: 'completed',
      downloadUrl: '/downloads/location-analysis-seattle.pdf'
    },
    {
      id: 'PH-003',
      date: '2025-01-24',
      type: 'Trust Verification',
      description: 'Premium Business Verification',
      amount: 149.00,
      status: 'processing',
      downloadUrl: null
    },
    {
      id: 'PH-004',
      date: '2025-01-23',
      type: 'Document Bundle',
      description: 'Professional Business Templates - Complete Package',
      amount: 299.00,
      status: 'completed',
      downloadUrl: '/downloads/business-templates-bundle.zip'
    },
    {
      id: 'PH-005',
      date: '2025-01-20',
      type: 'Token Package',
      description: 'Professional Token Package - 500 Tokens',
      amount: 149.00,
      status: 'completed',
      downloadUrl: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'processing':
        return <Clock className="w-4 h-4" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredPurchases = purchases.filter(purchase =>
    purchase.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSpent = purchases
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const currentMonthSpent = purchases
    .filter(p => p.status === 'completed' && p.date.startsWith('2025-01'))
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <SEOHead seo={{
        title: "Purchase History | Laundry Guys - Your Transaction Records",
        description: "View your complete purchase history with Laundry Guys. Download receipts, track consultations, and manage your business investments.",
        keywords: "purchase history, receipts, consultations, Nicholas Kremers, transaction history"
      }} />
      
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-teal-100 rounded-lg">
            <Receipt className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Purchase History</h1>
            <p className="text-gray-600">Track your investments in your laundromat business journey</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Invested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-2xl font-bold text-green-600">
                  ${totalSpent.toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">Lifetime investment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">
                  ${currentMonthSpent.toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">January 2025</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-purple-600" />
                <span className="text-2xl font-bold text-purple-600">
                  {purchases.length}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">Total purchases</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                Export All
                <Download className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPurchases.map((purchase) => (
                <Card key={purchase.id} className="border-l-4 border-l-teal-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="font-mono text-xs">
                            {purchase.id}
                          </Badge>
                          <Badge className={getStatusColor(purchase.status)}>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(purchase.status)}
                              {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                            </div>
                          </Badge>
                          <span className="text-sm text-gray-500">
                            {new Date(purchase.date).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <h3 className="font-semibold text-lg">{purchase.description}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Type: {purchase.type}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                          ${purchase.amount.toFixed(2)}
                        </div>
                        {purchase.downloadUrl && purchase.status === 'completed' && (
                          <Button variant="outline" size="sm" className="mt-2">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        )}
                        {purchase.status === 'processing' && (
                          <p className="text-sm text-yellow-600 mt-2">
                            Processing...
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPurchases.length === 0 && (
              <div className="text-center py-12">
                <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No transactions found
                </h3>
                <p className="text-gray-600">
                  {searchTerm ? 'Try adjusting your search terms' : 'Your purchase history will appear here'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                <Receipt className="w-6 h-6 text-teal-600" />
                <span>Request Receipt</span>
                <span className="text-xs text-gray-500">Get official documentation</span>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                <Download className="w-6 h-6 text-blue-600" />
                <span>Export History</span>
                <span className="text-xs text-gray-500">Download complete records</span>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
                <Calendar className="w-6 h-6 text-purple-600" />
                <span>Book Consultation</span>
                <span className="text-xs text-gray-500">Schedule with Nicholas Kremers</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}