import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, Globe } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import bigDexterImg from "@assets/Dexter Laundromat Stock photo_1753409350432.jpg";

const consultationSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  financingNeed: z.string().min(1, "Please select financing need"),
  message: z.string().optional(),
});

type ConsultationFormData = z.infer<typeof consultationSchema>;

export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      financingNeed: "",
      message: "",
    },
  });

  const consultationMutation = useMutation({
    mutationFn: async (data: ConsultationFormData) => {
      const response = await apiRequest("POST", "/api/consultation-requests", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Consultation Request Sent!",
        description: "Nicholas will contact you within 24 hours to discuss your financing needs.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Request Failed",
        description: "Unable to send your consultation request. Please call us directly at (479) 883-4314.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ConsultationFormData) => {
    consultationMutation.mutate(data);
  };

  const callPhone = () => {
    window.location.href = 'tel:+14798834314';
  };

  const sendEmail = () => {
    window.location.href = 'mailto:thelaundromatfinancialgroupfb@gmail.com';
  };

  const openFacebook = () => {
    window.open('https://facebook.com/groups/thelaundromat', '_blank');
  };

  return (
    <section id="contact" className="py-20 relative text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.9), rgba(13, 148, 136, 0.9)), url(${bigDexterImg})`
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Financing?</h2>
            <p className="text-xl text-teal-pale mb-8 leading-relaxed">
              Get started with a free consultation and instant pre-qualification. As your dedicated commercial loan consultant, I'll guide you through every step of the process.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center cursor-pointer" onClick={callPhone}>
                <Phone className="w-6 h-6 text-teal-pale mr-4" />
                <div>
                  <div className="font-semibold">Call Direct</div>
                  <div className="text-teal-pale">(479) 883-4314</div>
                </div>
              </div>
              <div className="flex items-center cursor-pointer" onClick={sendEmail}>
                <Mail className="w-6 h-6 text-teal-pale mr-4" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-teal-pale">thelaundromatfinancialgroupfb@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center cursor-pointer" onClick={openFacebook}>
                <Globe className="w-6 h-6 text-teal-pale mr-4" />
                <div>
                  <div className="font-semibold">Facebook Group</div>
                  <div className="text-teal-pale">facebook.com/groups/thelaundromat</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-6">Request Consultation</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="First Name"
                            className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-teal-pale focus:ring-white focus:border-transparent"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Last Name"
                            className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-teal-pale focus:ring-white focus:border-transparent"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          placeholder="Email Address"
                          className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-teal-pale focus:ring-white focus:border-transparent"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="tel"
                          placeholder="Phone Number"
                          className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-teal-pale focus:ring-white focus:border-transparent"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="financingNeed"
                  render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/20 backdrop-blur-sm border-white/30 text-white focus:ring-white focus:border-transparent">
                            <SelectValue placeholder="Select Financing Need" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="equipment">Equipment Purchase</SelectItem>
                          <SelectItem value="working-capital">Working Capital</SelectItem>
                          <SelectItem value="acquisition">Business Acquisition</SelectItem>
                          <SelectItem value="property">Property Purchase</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          placeholder="Tell us about your financing needs..."
                          rows={4}
                          className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder-teal-pale focus:ring-white focus:border-transparent"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  disabled={consultationMutation.isPending}
                  className="w-full bg-white text-teal-primary hover:bg-gray-100 font-semibold"
                >
                  {consultationMutation.isPending ? "Sending..." : "Request Free Consultation"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
