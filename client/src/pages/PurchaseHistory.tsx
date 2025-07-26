import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Download, 
  MapPin, 
  FileText, 
  Users, 
  CreditCard,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock
} from "lucide-react";
import { Link } from "wouter";

const purchaseHistory = [
  {
    id: "PH-2025-001",
    type: "Location Analysis",
    title: "Elite Demographic Analysis - Portland, OR",
    amount: 1299,
    date: "2025-01-24",
    status: "completed",
    downloadUrl: "/downloads/portland-analysis.pdf",
    description: "Comprehensive 47-point demographic analysis with AI risk assessment"
  },
  {
    id: "PH-2025-002", 
    type: "Consulting Package",
    title: "Elite AI Intelligence Pro",
    amount: 25000,
    date: "2025-01-20",
    status: "active",
    description: "12-month premium AI consulting with guaranteed ROI optimization"
  },
  {
    id: "PH-2025-003",
    type: "Document Bundle",
    title: "Master Business Templates Collection",
    amount: 2999,
    date: "2025-01-15",
    status: "completed",
    downloadUrl: "/downloads/business-templates.zip",
    description: "Complete professional template library with Larry Larsen methodology"
  },
  {
    id: "PH-2025-004",
    type: "Location Analysis",
    title: "Site Assessment - Seattle, WA",
    amount: 1299,
    date: "2025-01-10",
    status: "completed",
    downloadUrl: "/downloads/seattle-analysis.pdf",
    description: "Premium location analysis with Census Bureau demographic data"
  },
  {
    id: "PH-2025-005",
    type: "Equipment Sourcing",
    title: "AAdvantage Commercial Washer Quote",
    amount: 750,
    date: "2025-01-05",
    status: "completed",
    downloadUrl: "/downloads/equipment-quote.pdf",
    description: "Professional equipment sourcing and specification consultation"
  }
];

export default function PurchaseHistory() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const totalSpent = purchaseHistory.reduce((sum, purchase) => sum + purchase.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Purchase History
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Track your investments in professional laundromat services
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-300">Total Investment</p>
              <p className="text-2xl font-bold text-teal-600">
                ${totalSpent.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
              <CreditCard className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseHistory.length}</div>
              <p className="text-xs text-muted-foreground">Platform services</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Analyses Run</CardTitle>
              <MapPin className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Location assessments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Services</CardTitle>
              <Clock className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
              <p className="text-xs text-muted-foreground">Ongoing consulting</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloads</CardTitle>
              <Download className="h-4 w-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Available files</p>
            </CardContent>
          </Card>
        </div>

        {/* Purchase History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Purchases</CardTitle>
            <CardDescription>
              Your complete transaction history with download access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {purchaseHistory.map((purchase, index) => (
                <div key={purchase.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {purchase.type === 'Location Analysis' && (
                          <MapPin className="h-5 w-5 text-teal-600" />
                        )}
                        {purchase.type === 'Consulting Package' && (
                          <Users className="h-5 w-5 text-teal-600" />
                        )}
                        {purchase.type === 'Document Bundle' && (
                          <FileText className="h-5 w-5 text-teal-600" />
                        )}
                        {purchase.type === 'Equipment Sourcing' && (
                          <CreditCard className="h-5 w-5 text-teal-600" />
                        )}
                        
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {purchase.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {purchase.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(purchase.date).toLocaleDateString()}
                        </span>
                        <span>Order #{purchase.id}</span>
                      </div>
                    </div>

                    <div className="text-right space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">
                          ${purchase.amount.toLocaleString()}
                        </span>
                        {purchase.status === 'completed' ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                        ) : (
                          <Badge className="bg-blue-100 text-blue-800">
                            <Clock className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        )}
                      </div>
                      
                      {purchase.downloadUrl && (
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {index < purchaseHistory.length - 1 && (
                    <Separator className="mt-6" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Button asChild>
            <Link href="/location-analysis">Order New Analysis</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/consulting">Browse Consulting</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/professional-documents">View Templates</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}