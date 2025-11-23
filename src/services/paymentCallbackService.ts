import { verifyPayment } from './zynlepayService';
import { supabase } from './supabaseClient';

export interface PaymentCallbackData {
  reference_no: string;
}

export interface PaymentVerificationResult {
  success: boolean;
  verified: boolean;
  data: any;
  error?: string;
}

export async function handlePaymentCallback(body: PaymentCallbackData): Promise<PaymentVerificationResult> {
  try {
    // Validate required fields
    if (!body.reference_no) {
      return {
        success: false,
        verified: false,
        data: null,
        error: 'Missing reference number'
      };
    }

    // Verify the payment status with ZynlePay
    const verification = await verifyPayment(body.reference_no);
    
    // Update order status in database
    if (verification.status === 'success' || verification.status === 'completed') {
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: 'paid',
          payment_reference: body.reference_no,
          payment_method: 'card',
          updated_at: new Date().toISOString()
        })
        .eq('order_reference', body.reference_no);

      if (error) {
        console.error('Error updating order status:', error);
        return {
          success: false,
          verified: true,
          data: verification,
          error: 'Failed to update order status'
        };
      }
    } else {
      // Handle failed payments
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: 'cancelled',
          updated_at: new Date().toISOString()
        })
        .eq('order_reference', body.reference_no);

      if (error) {
        console.error('Error updating order status:', error);
        return {
          success: false,
          verified: true,
          data: verification,
          error: 'Failed to update order status'
        };
      }
    }
    
    return {
      success: true,
      verified: true,
      data: verification,
    };
    
  } catch (error: any) {
    console.error('Payment callback error:', error);
    
    return {
      success: false,
      verified: false,
      data: null,
      error: error.message || 'Failed to process payment callback'
    };
  }
}

export async function handleIPN(referenceNo: string): Promise<PaymentVerificationResult> {
  try {
    if (!referenceNo) {
      return {
        success: false,
        verified: false,
        data: null,
        error: 'Missing reference number'
      };
    }

    // Verify the payment status with ZynlePay
    const verification = await verifyPayment(referenceNo);
    
    // Update order status in database
    if (verification.status === 'success' || verification.status === 'completed') {
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: 'paid',
          payment_reference: referenceNo,
          payment_method: 'card',
          updated_at: new Date().toISOString()
        })
        .eq('order_reference', referenceNo);

      if (error) {
        console.error('Error updating order status:', error);
        return {
          success: false,
          verified: true,
          data: verification,
          error: 'Failed to update order status'
        };
      }
    } else {
      // Handle failed payments
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: 'cancelled',
          updated_at: new Date().toISOString()
        })
        .eq('order_reference', referenceNo);

      if (error) {
        console.error('Error updating order status:', error);
        return {
          success: false,
          verified: true,
          data: verification,
          error: 'Failed to update order status'
        };
      }
    }
    
    return {
      success: true,
      verified: true,
      data: verification,
    };
    
  } catch (error: any) {
    console.error('IPN verification error:', error);
    
    return {
      success: false,
      verified: false,
      data: null,
      error: error.message || 'Failed to verify payment status'
    };
  }
}
