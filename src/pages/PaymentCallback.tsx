import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Navigation, Footer } from '@/components';

export default function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'error' | 'pending' | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const orderTrackingId = searchParams.get('OrderTrackingId');
    const orderMerchantReference = searchParams.get('OrderMerchantReference');
    
    // In a real app, you would verify the payment status with your backend
    // For now, we'll just check if we have the required parameters
    if (orderTrackingId && orderMerchantReference) {
      setPaymentStatus('success');
    } else {
      setPaymentStatus('error');
    }
    
    setIsLoading(false);
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-12 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold">
                {paymentStatus === 'success' ? 'Payment Successful!' : 'Payment Failed'}
              </CardTitle>
              <CardDescription>
                {paymentStatus === 'success' 
                  ? 'Thank you for your purchase! Your payment has been processed successfully.'
                  : 'There was an issue processing your payment. Please try again.'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {paymentStatus === 'success' && (
                <div className="p-4 bg-green-50 text-green-800 rounded-md">
                  <p>Your order has been received and is being processed.</p>
                  <p className="mt-2 text-sm">Order ID: {searchParams.get('OrderMerchantReference')}</p>
                </div>
              )}
              {paymentStatus === 'error' && (
                <div className="p-4 bg-red-50 text-red-800 rounded-md">
                  <p>We couldn't process your payment. Please check your payment details and try again.</p>
                  <p className="mt-2 text-sm">If the problem persists, please contact support.</p>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <a 
                href="/" 
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Return to Home
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
