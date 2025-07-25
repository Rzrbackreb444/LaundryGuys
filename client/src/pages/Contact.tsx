import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertConsultationRequest, type InsertConsultationRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import nickPhotoPath from "@assets/Nick_1753417952693.jpg";

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertConsultationRequest>({
    resolver: zodResolver(insertConsultationRequest),
    defaultValues: {
      userId: "guest",
      consultationType: "general",
      urgency: "medium",
      description: "",
      specificQuestions: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertConsultationRequest) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thanks for reaching out! We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Failed to Send",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactRequest) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Professional Support
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get Expert Guidance
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Questions about location analysis or need custom consulting? 
            We're here to help with your laundromat investment decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>
                Get in touch for questions about our analysis platform or custom consulting needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Smith"
                      {...form.register("name")}
                      disabled={contactMutation.isPending}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      {...form.register("email")}
                      disabled={contactMutation.isPending}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Location analysis question"
                    {...form.register("subject")}
                    disabled={contactMutation.isPending}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project or question..."
                    rows={6}
                    {...form.register("message")}
                    disabled={contactMutation.isPending}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Founder */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Multiple ways to reach our team
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      support@laundryguys.net
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">Response Time</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Within 24 hours
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Founder Card */}
            <Card>
              <CardHeader>
                <CardTitle>Meet the Founder</CardTitle>
                <CardDescription>
                  Professional guidance backed by industry expertise
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <img 
                    src={nickPhotoPath} 
                    alt="Nicholas"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      Nicholas Kremers
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Founder & Platform Developer
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Dedicated to building practical tools for entrepreneurs. 
                      Focused on delivering real value through data-driven analysis.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About Platform */}
            <Card className="border-l-4 border-l-primary">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  About This Platform
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  LaundryGuys provides professional-grade location analysis for entrepreneurs 
                  making informed site selection decisions. Our platform delivers the same 
                  quality analysis that traditionally costs $299+ from consultants.
                </p>
                <div className="text-xs text-gray-500 dark:text-gray-500">
                  Built with real Census data and industry-proven methodologies
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}