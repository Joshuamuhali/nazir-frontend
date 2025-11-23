import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import useZynlePayment, { PaymentData } from '@/hooks/useZynlePayment';
import { useEffect } from 'react';

interface ZynlePayButtonProps {
  amount: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  description?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  onProcessing?: (isProcessing: boolean) => void;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  paymentMethod?: 'CARD' | 'MOBILE_MONEY';
}

export function ZynlePayButton({
  amount,
  email,
  firstName,
  lastName,
  phone,
  description = 'Payment for services',
  onSuccess,
  onError,
  onProcessing,
  className = '',
  disabled = false,
  children = 'Pay Now',
  paymentMethod = 'CARD',
}: ZynlePayButtonProps) {
  const {
    initiatePayment,
    paymentUrl,
    isLoading,
    error,
    reset,
  } = useZynlePayment();

  // Handle payment URL change (trigger redirect when available)
  useEffect(() => {
    if (paymentUrl) {
      onSuccess?.({ redirectUrl: paymentUrl });
      window.location.href = paymentUrl;
    }
  }, [paymentUrl, onSuccess]);

  // Handle loading state changes
  useEffect(() => {
    onProcessing?.(isLoading);
  }, [isLoading, onProcessing]);

  // Handle errors
  useEffect(() => {
    if (error) {
      onError?.(new Error(error));
    }
  }, [error, onError]);

  const handlePayment = async () => {
    try {
      reset();
      
      const paymentData: PaymentData = {
        amount,
        email,
        first_name: firstName,
        last_name: lastName,
        phone,
        description,
        channel: paymentMethod,
        method: paymentMethod === 'CARD' ? 'CardDeposit' : 'MobileMoney',
      };
      
      await initiatePayment(paymentData);
      
    } catch (err) {
      console.error('Payment error:', err);
      if (!onError) return;
      onError(err instanceof Error ? err : new Error('Payment failed'));
    }
  };

  return (
    <Button
      onClick={handlePayment}
      disabled={disabled || isLoading}
      className={`bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors ${className}`}
      type="button"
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

export default ZynlePayButton;
