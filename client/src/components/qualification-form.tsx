import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Search, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { QualificationResults } from "@/lib/qualification-logic";
import qualificationBg from "@assets/AdobeStock_111864759_1753409402904.jpeg";

const qualificationSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  contactName: z.string().min(1, "Your name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  businessType: z.string().min(1, "Please select business type"),
  fundingPurpose: z.string().min(1, "Please select funding purpose"),
  annualRevenue: z.string().min(1, "Please select annual revenue"),
  timeInBusiness: z.string().min(1, "Please select time in business"),
  creditScore: z.string().optional(),
  desiredAmount: z.string().min(1, "Please select desired amount"),
});

type QualificationFormData = z.infer<typeof qualificationSchema>;

interface QualificationResponse {
  lead: any;
  qualification: QualificationResults;
}

export default function QualificationForm() {
  const [qualificationResults, setQualificationResults] = useState<QualificationResults | null>(null);
  const { toast } = useToast();

  const form = useForm<QualificationFormData>({
    resolver: zodResolver(qualificationSchema),
    defaultValues: {
      businessName: "",
      contactName: "",
      email: "",
      phone: "",
      businessType: "",
      fundingPurpose: "",
      annualRevenue: "",
      timeInBusiness: "",
      creditScore: "",
      desiredAmount: "",
    },
  });

  const qualificationMutation = useMutation({
    mutationFn: async (data: QualificationFormData): Promise<QualificationResponse> => {
      // Convert form data to API format
      const apiData = {
        businessName: data.businessName,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone,
        businessType: data.businessType,
        fundingPurpose: data.fundingPurpose,
        annualRevenue: parseInt(data.annualRevenue) || 0,
        timeInBusiness: parseInt(data.timeInBusiness) || 0,
        creditScore: data.creditScore ? parseInt(data.creditScore) : undefined,
        desiredAmount: data.desiredAmount,
        consultationRequested: false,
      };

      const response = await apiRequest("POST", "/api/leads", apiData);
      return response.json();
    },
    onSuccess: (data) => {
      setQualificationResults(data.qualification);
      toast({
        title: "Qualification Complete!",
        description: `Found ${data.qualification.programs.length} financing option${data.qualification.programs.length !== 1 ? 's' : ''} for you.`,
      });
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('qualification-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    },
    onError: (error) => {
      toast({
        title: "Qualification Error",
        description: "Unable to process your qualification. Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: QualificationFormData) => {
    qualificationMutation.mutate(data);
  };

  const openApplication = (url?: string) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      // Default consultation contact
      window.location.href = 'tel:+14798834314';
    }
  };

  return (
    <section id="qualification" className="py-20 relative">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(240, 253, 250, 0.95), rgba(255, 255, 255, 0.95)), url(${qualificationBg})`
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Qualify for Up to $5,000,000 Today</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instantly pre-qualified using our professional screening system based on GoKapital's exact requirements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="qualification-card shadow-2xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center text-gray-900">
                Real-Time Qualification System
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="businessType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Business Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select business type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="commercial-laundromat">Commercial Laundromat</SelectItem>
                              <SelectItem value="laundry-equipment-rental">Laundry Equipment Rental</SelectItem>
                              <SelectItem value="dry-cleaning-service">Dry Cleaning Service</SelectItem>
                              <SelectItem value="commercial-washing-service">Commercial Washing Service</SelectItem>
                              <SelectItem value="other-related-industry">Other Related Industry</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fundingPurpose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Funding Purpose</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select funding purpose" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="equipment-purchase">Equipment Purchase</SelectItem>
                              <SelectItem value="business-acquisition">Business Acquisition</SelectItem>
                              <SelectItem value="working-capital">Working Capital</SelectItem>
                              <SelectItem value="property-purchase">Property Purchase</SelectItem>
                              <SelectItem value="expansion-renovation">Expansion/Renovation</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="annualRevenue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Annual Revenue</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select revenue range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="50000">$50,000 - $100,000</SelectItem>
                              <SelectItem value="100000">$100,000 - $250,000</SelectItem>
                              <SelectItem value="250000">$250,000 - $500,000</SelectItem>
                              <SelectItem value="500000">$500,000 - $1,000,000</SelectItem>
                              <SelectItem value="1000000">$1,000,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timeInBusiness"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Time in Business</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select time period" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="3">3-6 months</SelectItem>
                              <SelectItem value="6">6 months - 1 year</SelectItem>
                              <SelectItem value="12">1-2 years</SelectItem>
                              <SelectItem value="24">2+ years</SelectItem>
                              <SelectItem value="0">Startup/New Business</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="creditScore"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Credit Score (Approximate)</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select credit range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="500">Below 550</SelectItem>
                              <SelectItem value="550">550-579</SelectItem>
                              <SelectItem value="580">580-649</SelectItem>
                              <SelectItem value="650">650-679</SelectItem>
                              <SelectItem value="680">680+</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="desiredAmount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Desired Funding Amount</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select amount range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="20000-50000">$20,000 - $50,000</SelectItem>
                              <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                              <SelectItem value="100000-250000">$100,000 - $250,000</SelectItem>
                              <SelectItem value="250000-500000">$250,000 - $500,000</SelectItem>
                              <SelectItem value="500000-1000000">$500,000 - $1,000,000</SelectItem>
                              <SelectItem value="1000000+">$1,000,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="businessName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Business Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter business name" className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Your Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Enter your full name" className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Email Address</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="Enter email address" className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold text-gray-700">Phone Number</FormLabel>
                          <FormControl>
                            <Input {...field} type="tel" placeholder="Enter phone number" className="h-12" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="text-center">
                    <Button 
                      type="submit" 
                      disabled={qualificationMutation.isPending}
                      className="bg-teal-primary hover:bg-teal-dark px-12 py-4 text-lg font-semibold shadow-lg"
                    >
                      {qualificationMutation.isPending ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Search className="w-5 h-5 mr-2" />
                          Check Qualification Instantly
                        </>
                      )}
                    </Button>
                    <p className="text-sm text-gray-500 mt-4">
                      No impact to your credit score • Secure application process
                    </p>
                  </div>
                </form>
              </Form>

              {/* Qualification Results */}
              {qualificationResults && (
                <div id="qualification-results" className="mt-12 p-6 rounded-xl border-2 border-teal-primary bg-teal-light">
                  <h3 className="text-xl font-bold text-teal-dark mb-4 flex items-center">
                    <CheckCircle className="w-6 h-6 mr-2" />
                    Qualification Results
                  </h3>
                  <div className="space-y-4">
                    {qualificationResults.programs.map((program, index) => (
                      <div 
                        key={index}
                        className={`p-4 rounded-lg border-l-4 ${
                          program.status === 'QUALIFIED' 
                            ? 'qualification-result-qualified' 
                            : 'qualification-result-consultation'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{program.name}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            program.status === 'QUALIFIED' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {program.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {program.amount} • {program.approval}
                        </p>
                        <div className="mb-4">
                          {program.requirements.map((req, reqIndex) => (
                            <div key={reqIndex} className="flex items-start text-sm text-gray-700 mb-1">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              {req}
                            </div>
                          ))}
                        </div>
                        <Button 
                          onClick={() => openApplication(program.applicationUrl)}
                          className="w-full bg-teal-primary hover:bg-teal-dark"
                        >
                          {program.status === 'QUALIFIED' ? 'Apply Now - GoKapital Direct' : 'Schedule Consultation'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
