import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertCrmLead, type InsertCrmLead } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { X } from "lucide-react";

interface AddLeadFormProps {
  onClose: () => void;
}

export default function AddLeadForm({ onClose }: AddLeadFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertCrmLead>({
    resolver: zodResolver(insertCrmLead),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      location: "",
      stage: "initial_contact",
      status: "cold",
      value: "",
      probability: 25,
      source: "website",
      notes: "",
    },
  });

  const createLeadMutation = useMutation({
    mutationFn: async (data: InsertCrmLead) => {
      return apiRequest("POST", "/api/crm/leads", data);
    },
    onSuccess: () => {
      toast({
        title: "Lead Created",
        description: "New lead has been successfully added to your CRM.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/crm/leads"] });
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Failed to Create Lead",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertCrmLead) => {
    createLeadMutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-slate-800 border-slate-700">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Add New Lead</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-300">Full Name *</Label>
                <Input
                  id="name"
                  {...form.register("name")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="John Smith"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-sm">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="john@company.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-sm">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-slate-300">Phone</Label>
                <Input
                  id="phone"
                  {...form.register("phone")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-slate-300">Company</Label>
                <Input
                  id="company"
                  {...form.register("company")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="ABC Investments"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="text-slate-300">Location</Label>
                <Input
                  id="location"
                  {...form.register("location")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Phoenix, AZ"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="value" className="text-slate-300">Deal Value</Label>
                <Input
                  id="value"
                  {...form.register("value")}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="$185,000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="stage" className="text-slate-300">Stage</Label>
                <Select
                  value={form.watch("stage") || "initial_contact"}
                  onValueChange={(value) => form.setValue("stage", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="initial_contact">Initial Contact</SelectItem>
                    <SelectItem value="needs_analysis">Needs Analysis</SelectItem>
                    <SelectItem value="qualified_lead">Qualified Lead</SelectItem>
                    <SelectItem value="proposal_sent">Proposal Sent</SelectItem>
                    <SelectItem value="negotiation">Negotiation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-slate-300">Status</Label>
                <Select
                  value={form.watch("status") || "cold"}
                  onValueChange={(value) => form.setValue("status", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hot">Hot</SelectItem>
                    <SelectItem value="warm">Warm</SelectItem>
                    <SelectItem value="cold">Cold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="source" className="text-slate-300">Source</Label>
                <Select
                  value={form.watch("source") || "website"}
                  onValueChange={(value) => form.setValue("source", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="website">Website</SelectItem>
                    <SelectItem value="location_analysis">Location Analysis</SelectItem>
                    <SelectItem value="equipment_calculator">Equipment Calculator</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="professional_documents">Professional Documents</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="probability" className="text-slate-300">Probability (%)</Label>
                <Input
                  id="probability"
                  type="number"
                  min="0"
                  max="100"
                  {...form.register("probability", { valueAsNumber: true })}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="25"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-slate-300">Notes</Label>
              <Textarea
                id="notes"
                {...form.register("notes")}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Initial conversation notes, interests, timeline, etc."
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="border-slate-600 text-slate-300"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createLeadMutation.isPending}
                className="bg-teal-600 hover:bg-teal-700"
              >
                {createLeadMutation.isPending ? "Creating..." : "Create Lead"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}