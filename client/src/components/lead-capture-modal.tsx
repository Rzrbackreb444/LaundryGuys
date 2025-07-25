import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, ExternalLink, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const leadCaptureSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(10, "Phone number is required"),
  businessName: z.string().optional(),
  loanAmount: z.string().min(1, "Loan amount is required"),
  loanPurpose: z.string().min(1, "Loan purpose is required"),
  timeframe: z.string().min(1, "Timeframe is required"),
  additionalInfo: z.string().optional()
});

type LeadCaptureForm = z.infer<typeof leadCaptureSchema>;

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
  partnerUrl: string;
  partnerReason: string;
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  partnerName,
  partnerUrl,
  partnerReason
}: LeadCaptureModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<LeadCaptureForm>({
    resolver: zodResolver(leadCaptureSchema)
  });

  const onSubmit = async (data: LeadCaptureForm) => {
    setIsSubmitting(true);
    
    try {
      // Submit lead to our system first
      const leadData = {
        ...data,
        recommendedPartner: partnerName,
        partnerUrl: partnerUrl,
        source: 'loan_calculator',
        timestamp: new Date().toISOString()
      };

      // Save lead data
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting lead:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePartnerRedirect = () => {
    // Open partner application in new tab
    window.open(partnerUrl, '_blank');
    onClose();
  };

  const handleCallNow = () => {
    window.location.href = 'tel:+14798834314';
  };

  if (isSubmitted) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-teal-primary flex items-center justify-center">
              <Shield className="w-6 h-6 mr-2" />
              Application Ready
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center space-y-4">
            <p className="text-gray-700">
              Your information has been recorded. You're now ready to apply with <strong>{partnerName}</strong>.
            </p>
            
            <div className="bg-teal-light p-4 rounded-lg">
              <p className="text-sm text-teal-dark">
                <strong>Important:</strong> We'll follow up within 24 hours to ensure your application is processed properly and you receive the best possible terms.
              </p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={handlePartnerRedirect}
                className="bg-teal-primary hover:bg-teal-dark w-full"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Continue to {partnerName}
              </Button>
              
              <Button 
                onClick={handleCallNow}
                variant="outline"
                className="border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white w-full"
              >
                <Phone className="w-4 h-4 mr-2" />
                Speak with Nicholas First
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-teal-primary">
            Complete Your Information - {partnerName}
          </DialogTitle>
          <p className="text-sm text-gray-600">
            {partnerReason}
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                {...register("fullName")}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                {...register("phone")}
                placeholder="(555) 123-4567"
              />
              {errors.phone && (
                <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                {...register("businessName")}
                placeholder="Your Business Name (if applicable)"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="loanAmount">Requested Loan Amount *</Label>
              <Select onValueChange={(value) => setValue("loanAmount", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select amount range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25000-50000">$25,000 - $50,000</SelectItem>
                  <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100000-250000">$100,000 - $250,000</SelectItem>
                  <SelectItem value="250000-500000">$250,000 - $500,000</SelectItem>
                  <SelectItem value="500000-1000000">$500,000 - $1,000,000</SelectItem>
                  <SelectItem value="1000000+">$1,000,000+</SelectItem>
                </SelectContent>
              </Select>
              {errors.loanAmount && (
                <p className="text-sm text-red-500 mt-1">{errors.loanAmount.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="loanPurpose">Loan Purpose *</Label>
              <Select onValueChange={(value) => setValue("loanPurpose", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equipment">Equipment Purchase</SelectItem>
                  <SelectItem value="startup">New Laundromat Startup</SelectItem>
                  <SelectItem value="expansion">Business Expansion</SelectItem>
                  <SelectItem value="working_capital">Working Capital</SelectItem>
                  <SelectItem value="refinancing">Debt Refinancing</SelectItem>
                  <SelectItem value="acquisition">Business Acquisition</SelectItem>
                </SelectContent>
              </Select>
              {errors.loanPurpose && (
                <p className="text-sm text-red-500 mt-1">{errors.loanPurpose.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="timeframe">When do you need funding? *</Label>
            <Select onValueChange={(value) => setValue("timeframe", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asap">As soon as possible</SelectItem>
                <SelectItem value="30days">Within 30 days</SelectItem>
                <SelectItem value="60days">Within 60 days</SelectItem>
                <SelectItem value="90days">Within 90 days</SelectItem>
                <SelectItem value="planning">Still planning</SelectItem>
              </SelectContent>
            </Select>
            {errors.timeframe && (
              <p className="text-sm text-red-500 mt-1">{errors.timeframe.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="additionalInfo">Additional Information</Label>
            <Textarea
              id="additionalInfo"
              {...register("additionalInfo")}
              placeholder="Tell us about your business goals, challenges, or any specific requirements..."
              rows={3}
            />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Your Privacy:</strong> This information helps us ensure you receive optimal service and follow-up support. We'll coordinate with {partnerName} to streamline your application process.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-teal-primary hover:bg-teal-dark flex-1"
            >
              {isSubmitting ? "Processing..." : `Continue to ${partnerName}`}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={handleCallNow}
              className="border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call First
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}