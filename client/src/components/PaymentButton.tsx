import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';
import { Link } from 'wouter';

interface PaymentButtonProps {
  amount: number;
  serviceName: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export default function PaymentButton({ 
  amount, 
  serviceName, 
  description, 
  className = "", 
  children 
}: PaymentButtonProps) {
  const paymentUrl = `/checkout?amount=${amount}&service=${encodeURIComponent(serviceName)}&description=${encodeURIComponent(description)}`;

  return (
    <Link href={paymentUrl} className="w-full">
      <Button className={`w-full ${className}`}>
        {children || (
          <>
            <CreditCard className="w-4 h-4 mr-2" />
            Purchase ${amount}
          </>
        )}
      </Button>
    </Link>
  );
}