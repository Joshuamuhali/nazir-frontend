import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Loader2, CreditCard, User, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { useZynlePayment } from '@/hooks/useZynlePayment';

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Card number must be 16 digits').max(16, 'Card number must be 16 digits'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Please enter a valid expiry date (MM/YY)'),
  cvv: z.string().min(3, 'CVV must be at least 3 digits').max(4, 'CVV must be at most 4 digits'),
  cardholderName: z.string().min(3, 'Cardholder name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  address: z.string().min(5, 'Please enter your full address'),
});

type PaymentFormData = z.infer<typeof paymentSchema>;

interface PaymentFormProps {
  amount: number;
  description?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

export function PaymentForm({ amount, description = 'Payment', onSuccess, onError }: PaymentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { initiatePayment } = useZynlePayment();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
  });

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(\d{4})/g, '$1 ')
      .trim();
  };

  const formatExpiryDate = (value: string) => {
    return value
      .replace(/\D/g, '')
      .slice(0, 4)
      .replace(/(\d{2})(\d{0,2})/, (_, p1, p2) => (p2 ? `${p1}/${p2}` : p1));
  };

  const onSubmit = async (data: PaymentFormData) => {
    try {
      setIsLoading(true);
      
      // Extract first and last name from cardholder name
      const [firstName, ...lastNameParts] = data.cardholderName.split(' ');
      const lastName = lastNameParts.join(' ') || 'Customer';

      // Process payment
      const result = await initiatePayment({
        amount,
        description,
        cardNumber: data.cardNumber.replace(/\s/g, ''),
        expiryDate: data.expiryDate,
        cvv: data.cvv,
        cardholderName: data.cardholderName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        // Add success and failure URLs for ZynlePay to redirect to
        success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`,
        failure_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/failure`,
      });

      // If we get a redirect URL from ZynlePay, navigate to it
      if (result.redirectUrl) {
        window.location.href = result.redirectUrl;
      } else if (onSuccess) {
        onSuccess(result);
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      const errorMessage = error.message || 'Failed to process payment';
      toast.error(errorMessage);
      
      // Redirect to failure page on error if we can't process the payment
      if (!onError) {
        window.location.href = `${process.env.NEXT_PUBLIC_BASE_URL}/payment/failure?error=${encodeURIComponent(errorMessage)}`;
      } else {
        onError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getCardBrand = (cardNumber: string) => {
    const cleaned = cardNumber.replace(/\s+/g, '');
    if (/^4/.test(cleaned)) return 'Visa';
    if (/^5[1-5]/.test(cleaned)) return 'Mastercard';
    return 'Unknown';
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Payment Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card Number */}
            <div className="space-y-2 col-span-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  className="pl-10"
                  {...register('cardNumber', {
                    onChange: (e) => {
                      e.target.value = formatCardNumber(e.target.value);
                    },
                  })}
                />
              </div>
              {errors.cardNumber && (
                <p className="text-sm text-destructive">{errors.cardNumber.message}</p>
              )}
            </div>

            {/* Expiry Date */}
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                placeholder="MM/YY"
                {...register('expiryDate', {
                  onChange: (e) => {
                    e.target.value = formatExpiryDate(e.target.value);
                  },
                })}
              />
              {errors.expiryDate && (
                <p className="text-sm text-destructive">{errors.expiryDate.message}</p>
              )}
            </div>

            {/* CVV */}
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                type="password"
                placeholder="123"
                maxLength={4}
                {...register('cvv')}
              />
              {errors.cvv && (
                <p className="text-sm text-destructive">{errors.cvv.message}</p>
              )}
            </div>

            {/* Cardholder Name */}
            <div className="space-y-2 col-span-2">
              <Label htmlFor="cardholderName">Cardholder Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="cardholderName"
                  placeholder="John Doe"
                  className="pl-10"
                  {...register('cardholderName')}
                />
              </div>
              {errors.cardholderName && (
                <p className="text-sm text-destructive">{errors.cardholderName.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2 col-span-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="pl-10"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+260 97 123 4567"
                  className="pl-10"
                  {...register('phone')}
                />
              </div>
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>

            {/* Billing Address */}
            <div className="space-y-2">
              <Label htmlFor="address">Billing Address</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="address"
                  placeholder="123 Main St, Lusaka, Zambia"
                  className="pl-10"
                  {...register('address')}
                />
              </div>
              {errors.address && (
                <p className="text-sm text-destructive">{errors.address.message}</p>
              )}
            </div>
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ZMW ${amount.toFixed(2)}`
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
