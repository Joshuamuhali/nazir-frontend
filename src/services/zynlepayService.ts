// frontend/src/services/zynlepayService.ts
import axios from 'axios';

// Get the API base URL from environment variables, fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export interface PaymentItem {
  name: string;
  quantity: number;
  price: number;
}

export interface PaymentData {
  amount: number;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  order_ref: string;
  items: PaymentItem[];
  shipping_region: string;
  shipping_fee: number;
  callback_url: string;
  success_url: string;
  cancel_url: string;
}

export interface PaymentResponse {
  success: boolean;
  paymentUrl?: string;
  data?: any;
  error?: string;
  details?: any;
}

export const processPayment = async (paymentData: PaymentData): Promise<PaymentResponse> => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        // Add any auth headers here if required
      },
    };

    const response = await axios.post(`${API_BASE_URL}/api/payments/initiate`, paymentData, config);

    // Extract payment URL from response
    const paymentUrl = response.data.payment_url || response.data.redirect_url;

    if (!paymentUrl) {
      return {
        success: false,
        error: 'No payment URL or redirect URL received from server',
        data: response.data,
      };
    }

    return {
      success: true,
      paymentUrl,
      data: response.data,
    };
  } catch (error: any) {
    console.error('Payment processing error:', error);
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to process payment',
      details: error.response?.data || error.message,
    };
  }
};

export const verifyPayment = async (referenceNo: string): Promise<any> => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const response = await axios.get(`${API_BASE_URL}/api/payments/verify/${referenceNo}`, config);
    return response.data;
  } catch (error: any) {
    console.error('Payment verification error:', error);
    throw error.response?.data || error.message;
  }
};

export default {
  processPayment,
  verifyPayment,
};
