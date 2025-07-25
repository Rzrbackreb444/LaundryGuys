import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, FileText, Download, Mail, Phone } from "lucide-react";
import { format } from "date-fns";

interface Lead {
  id: string;
  contactName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  fundingPurpose: string;
  annualRevenue: number;
  desiredAmount: string;
  timeInBusiness: number;
  creditScore?: number;
  qualifiedPrograms: string[];
  isQualified: boolean;
  createdAt: string;
}

interface ConsultationRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  financingNeed: string;
  message?: string;
  createdAt: string;
}

export default function Admin() {
  const { data: leads, isLoading: leadsLoading } = useQuery<Lead[]>({
    queryKey: ['/api/leads'],
  });

  const { data: consultationRequests, isLoading: consultationsLoading } = useQuery<ConsultationRequest[]>({
    queryKey: ['/api/consultation-requests'],
  });

  const exportToCSV = (data: any[], filename: string) => {
    if (!data.length) return;
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => 
      Object.values(item).map(value => 
        typeof value === 'string' && value.includes(',') ? `"${value}"` : value
      ).join(',')
    );
    
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const emailSummary = () => {
    const subject = encodeURIComponent('TLFG Form Submissions Summary');
    const body = encodeURIComponent(`
New form submissions summary:

Qualification Forms: ${leads?.length || 0}
Consultation Requests: ${consultationRequests?.length || 0}

Please check the admin dashboard for full details.
    `);
    window.location.href = `mailto:thelaundromatfinancialgroupfb@gmail.com?subject=${subject}&body=${body}`;
  };

  if (leadsLoading || consultationsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-primary"></div>
          <p className="mt-4 text-gray-600">Loading submissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">TLFG Admin Dashboard</h1>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 text-sm">
              <strong>Submission Storage:</strong> All form submissions are currently stored in memory and logged to console. 
              For production use, submissions will be stored in PostgreSQL database and can be accessed at 
              <a href="/admin" className="font-medium underline ml-1">yourdomain.com/admin</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => leads && exportToCSV(leads, 'qualification-leads.csv')}
              className="bg-teal-primary hover:bg-teal-dark"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Leads
            </Button>
            <Button 
              onClick={() => consultationRequests && exportToCSV(consultationRequests, 'consultation-requests.csv')}
              className="bg-teal-primary hover:bg-teal-dark"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Consultations
            </Button>
            <Button 
              onClick={emailSummary}
              variant="outline"
              className="border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email Summary
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="w-8 h-8 text-teal-primary" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">{leads?.length || 0}</div>
                  <div className="text-sm text-gray-600">Qualification Forms</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="w-8 h-8 text-teal-primary" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">{consultationRequests?.length || 0}</div>
                  <div className="text-sm text-gray-600">Consultation Requests</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Badge className="w-8 h-8 text-teal-primary" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">
                    {leads?.filter(lead => lead.isQualified).length || 0}
                  </div>
                  <div className="text-sm text-gray-600">Qualified Leads</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Qualification Leads */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Qualification Form Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {leads && leads.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Date</th>
                      <th className="text-left py-2">Name</th>
                      <th className="text-left py-2">Contact</th>
                      <th className="text-left py-2">Business</th>
                      <th className="text-left py-2">Revenue</th>
                      <th className="text-left py-2">Desired Amount</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Programs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id} className="border-b hover:bg-gray-50">
                        <td className="py-3">{format(new Date(lead.createdAt), 'MM/dd/yy')}</td>
                        <td className="py-3">{lead.contactName}</td>
                        <td className="py-3">
                          <div>{lead.email}</div>
                          <div className="text-gray-500">{lead.phone}</div>
                        </td>
                        <td className="py-3">
                          <div>{lead.businessName}</div>
                          <div className="text-gray-500">{lead.businessType}</div>
                        </td>
                        <td className="py-3">${lead.annualRevenue.toLocaleString()}</td>
                        <td className="py-3">{lead.desiredAmount}</td>
                        <td className="py-3">
                          <Badge variant={lead.isQualified ? "default" : "secondary"}>
                            {lead.isQualified ? 'Qualified' : 'Review Needed'}
                          </Badge>
                        </td>
                        <td className="py-3">
                          <div className="flex flex-wrap gap-1">
                            {lead.qualifiedPrograms.map((program, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {program}
                              </Badge>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No qualification forms submitted yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Consultation Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Consultation Request Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {consultationRequests && consultationRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Date</th>
                      <th className="text-left py-2">Name</th>
                      <th className="text-left py-2">Contact</th>
                      <th className="text-left py-2">Financing Need</th>
                      <th className="text-left py-2">Message</th>
                      <th className="text-left py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consultationRequests.map((request) => (
                      <tr key={request.id} className="border-b hover:bg-gray-50">
                        <td className="py-3">{format(new Date(request.createdAt), 'MM/dd/yy')}</td>
                        <td className="py-3">{request.firstName} {request.lastName}</td>
                        <td className="py-3">
                          <div>{request.email}</div>
                          <div className="text-gray-500">{request.phone}</div>
                        </td>
                        <td className="py-3">
                          <Badge variant="outline">{request.financingNeed}</Badge>
                        </td>
                        <td className="py-3 max-w-xs">
                          <div className="truncate">{request.message || 'No message'}</div>
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => window.location.href = `tel:${request.phone}`}
                              className="bg-teal-primary hover:bg-teal-dark"
                            >
                              <Phone className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => window.location.href = `mailto:${request.email}`}
                            >
                              <Mail className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No consultation requests submitted yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}