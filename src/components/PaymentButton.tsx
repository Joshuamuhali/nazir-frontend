import { Button } from './ui/button';
import { useZynlePayment } from '@/hooks/useZynlePayment';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentButtonProps {
  amount: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  description?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
  className?: string;
  children?: React.ReactNode;
}

export function PaymentButton({
  amount,
  email,
  firstName,
  lastName,
  phone = '',
  description = 'Payment',
  onSuccess,
  onError,
  className = '',
  children = 'Pay with ZynlePay',
}: PaymentButtonProps) {
  const { initiatePayment, isLoading, error, paymentUrl } = useZynlePayment();

  const handlePayment = async () => {
    try {
      const result = await initiatePayment({
        amount,
        email,
        first_name: firstName,
        last_name: lastName,
        phone,
        description,
        currency: 'ZMW',
      });

      // The ZynlePay hook will handle the redirect automatically
      // We'll just notify the parent component
      onSuccess?.(result);
      
    } catch (err: any) {
      console.error('Payment error:', err);
      const errorMessage = err.message || 'Failed to process payment';
      toast.error(errorMessage);
      onError?.(errorMessage);
    }
  };

  return (
    <Button
      onClick={handlePayment}
      disabled={isLoading}
      className={className}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        children
      )}
    </Button>
  );
}
