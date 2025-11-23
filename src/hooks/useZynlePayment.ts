import { useState, useCallback, useEffect, useRef } from 'react';
import { 
  processPayment, 
  verifyPayment, 
  generateReferenceNumber,
  ZynlePayError,
  PAYMENT_CHANNELS,
  PAYMENT_METHODS,
  type RequestOptions
} from '@/services/zynlepayService';
import type {
  PaymentStatus,
  PaymentRequest,
  PaymentResponse,
  PaymentResponseData,
  SupportedCurrency
} from '@/types/zynlepay';

// Supported currencies
export const SupportedCurrencies = [
  'EUR', 'USD', 'GBP', 'ZMW', 'ZAR', 'NGN', 'KES', 'GHS', 
  'UGX', 'TZS', 'BRL', 'INR', 'CNY', 'JPY', 'AUD', 'CAD'
] as const;

// Type for the payment state
type PaymentState = {
  status: PaymentStatus | 'IDLE';
  amount: number;
  currency: string;
  referenceNo: string | null;
  paymentUrl: string | null;
  error: string | null;
  isLoading: boolean;
  retryCount: number;
  lastUpdated: number | null;
};

// Type for the payment result
type PaymentResult = {
  success: boolean;
  data: PaymentResponseData | null;
  error: string | null;
};

// Default payment state
const DEFAULT_PAYMENT_STATE: PaymentState = {
  status: 'IDLE',
  amount: 0,
  currency: 'EUR', // Base currency
  referenceNo: null,
  paymentUrl: null,
  error: null,
  isLoading: false,
  retryCount: 0,
  lastUpdated: null,
};

// Local storage key for pending payments
const PENDING_PAYMENT_KEY = 'zynlepay_pending_payment';

export function useZynlePayment() {
  const [paymentState, setPaymentState] = useState<PaymentState>(() => {
    // Try to restore from localStorage if available
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PENDING_PAYMENT_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PAYMENT_STATE;
    }
    return DEFAULT_PAYMENT_STATE;
  });
  
  const abortControllerRef = useRef<AbortController | null>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Save payment state to localStorage when it changes
  useEffect(() => {
    if (paymentState.status !== 'IDLE' && paymentState.referenceNo) {
      localStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify(paymentState));
    } else {
      localStorage.removeItem(PENDING_PAYMENT_KEY);
    }
  }, [paymentState]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      // Abort any pending requests
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      // Clear any polling intervals
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  /**
   * Reset the payment state
   */
  const resetPayment = useCallback(() => {
    setPaymentState(DEFAULT_PAYMENT_STATE);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  }, []);

  /**
   * Handle payment processing
   */
  const processPaymentHandler = useCallback(async (
    paymentData: Omit<PaymentRequest, 'amount' | 'currency'> & { 
      amount: number; 
      currency?: string;
    },
    options: {
      onSuccess?: (data: PaymentResponseData) => void;
      onError?: (error: Error) => void;
      onStatusChange?: (status: PaymentStatus) => void;
      onRedirect?: (url: string) => void;
      retryCount?: number;
    } = {}
  ): Promise<PaymentResult> => {
    const {
      onSuccess,
      onError,
      onStatusChange,
      onRedirect,
      retryCount = 0,
    } = options;

    // Create a new AbortController for this request
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setPaymentState(prev => ({
        ...prev,
        isLoading: true,
        error: null,
        retryCount,
      }));

      // Generate a reference number if not provided
      const referenceNo = paymentData.reference_no || generateReferenceNumber();
      
      // Update state with new payment data
      setPaymentState(prev => ({
        ...prev,
        amount: paymentData.amount,
        currency: paymentData.currency || 'EUR',
        referenceNo,
        status: 'PENDING',
        lastUpdated: Date.now(),
      }));

      // Call the payment API
      const response = await processPayment(
        {
          ...paymentData,
          reference_no: referenceNo,
          currency: paymentData.currency || 'EUR',
        },
        {
          signal: controller.signal,
          useSandbox: process.env.NODE_ENV !== 'production',
        }
      );

      if (controller.signal.aborted) {
        throw new ZynlePayError('Payment was cancelled', 'PAYMENT_CANCELLED');
      }

      if (!response.success || !response.data) {
        throw new ZynlePayError(
          response.error || 'Payment processing failed',
          'PAYMENT_PROCESSING_FAILED'
        );
      }

      const { data } = response;

      // Update state with payment response
      setPaymentState(prev => ({
        ...prev,
        paymentUrl: data.payment_url || null,
        status: data.status,
        lastUpdated: Date.now(),
      }));

      // If there's a redirect URL, handle it
      if (data.redirect_url) {
        onRedirect?.(data.redirect_url);
      } else if (data.payment_url) {
        onRedirect?.(data.payment_url);
      }

      // Start polling for payment status if needed
      if (data.status === 'PENDING' || data.status === 'PROCESSING') {
        startPolling(referenceNo, {
          onStatusChange: (status) => {
            onStatusChange?.(status);
            setPaymentState(prev => ({
              ...prev,
              status,
              lastUpdated: Date.now(),
            }));
          },
          onSuccess: (result) => {
            onSuccess?.(result);
            setPaymentState(prev => ({
              ...prev,
              status: result.status,
              lastUpdated: Date.now(),
            }));
          },
          onError: (error) => {
            onError?.(error);
            setPaymentState(prev => ({
              ...prev,
              error: error.message,
              status: 'FAILED',
              lastUpdated: Date.now(),
            }));
          },
        });
      } else {
        // If the payment is already completed or failed
        if (data.status === 'COMPLETED') {
          onSuccess?.(data);
        } else {
          onError?.(new ZynlePayError(data.message || 'Payment failed', 'PAYMENT_FAILED'));
        }
      }

      return {
        success: data.status === 'COMPLETED',
        data,
        error: null,
      };
    } catch (error) {
      const zynleError = error instanceof ZynlePayError 
        ? error 
        : new ZynlePayError(
            error instanceof Error ? error.message : 'An unknown error occurred',
            'PAYMENT_ERROR',
            error
          );

      setPaymentState(prev => ({
        ...prev,
        error: zynleError.message,
        status: 'FAILED',
        lastUpdated: Date.now(),
      }));

      onError?.(zynleError);

      return {
        success: false,
        data: null,
        error: zynleError.message,
      };
    } finally {
      setPaymentState(prev => ({
        ...prev,
        isLoading: false,
      }));
      
      // Clear the abort controller
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  }, []);

  /**
   * Start polling for payment status
   */
  const startPolling = useCallback((
    referenceNo: string,
    callbacks: {
      onStatusChange?: (status: PaymentStatus) => void;
      onSuccess: (data: PaymentResponseData) => void;
      onError: (error: Error) => void;
    },
    options: {
      interval?: number;
      maxAttempts?: number;
    } = {}
  ) => {
    const {
      interval = 3000, // 3 seconds
      maxAttempts = 60, // 3 minutes total
    } = options;

    let attempts = 0;
    let isPolling = true;

    const poll = async () => {
      if (!isPolling || attempts >= maxAttempts) {
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
          pollingIntervalRef.current = null;
        }
        return;
      }

      attempts++;

      try {
        const response = await verifyPayment(referenceNo, {
          signal: abortControllerRef.current?.signal,
          useSandbox: process.env.NODE_ENV !== 'production',
        });

        if (abortControllerRef.current?.signal.aborted) {
          throw new ZynlePayError('Payment check was cancelled', 'POLLING_CANCELLED');
        }

        if (!response.success || !response.data) {
          throw new ZynlePayError(
            response.error || 'Failed to verify payment status',
            'VERIFICATION_FAILED'
          );
        }

        const { data } = response;

        // Notify status change
        callbacks.onStatusChange?.(data.status);

        // Handle terminal states
        if (data.status === 'COMPLETED') {
          isPolling = false;
          callbacks.onSuccess(data);
          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          }
        } else if (['FAILED', 'CANCELLED', 'EXPIRED'].includes(data.status)) {
          isPolling = false;
          callbacks.onError(
            new ZynlePayError(
              data.message || `Payment ${data.status.toLowerCase()}`,
              `PAYMENT_${data.status}`
            )
          );
          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          }
        }
      } catch (error) {
        if (error instanceof ZynlePayError && error.code === 'POLLING_CANCELLED') {
          isPolling = false;
          return;
        }
        
        // Log the error but continue polling
        console.error('Error polling payment status:', error);
        
        // If we've reached max attempts, stop polling
        if (attempts >= maxAttempts) {
          isPolling = false;
          callbacks.onError(
            new ZynlePayError(
              'Failed to verify payment status after multiple attempts',
              'POLLING_TIMEOUT',
              error
            )
          );
          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          }
        }
      }
    };

    // Start polling immediately and then at regular intervals
    poll();
    pollingIntervalRef.current = setInterval(poll, interval);

    // Return a function to stop polling
    return () => {
      isPolling = false;
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, []);

  /**
   * Format amount with currency symbol and proper formatting
   */
  const formatAmount = useCallback((amount: number, currency: string = 'EUR'): string => {
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch (error) {
      // Fallback if Intl.NumberFormat fails
      return `${currency} ${amount.toFixed(2)}`;
    }
  }, []);

  /**
   * Get the current payment status
   */
  const getPaymentStatus = useCallback((): PaymentStatus | 'IDLE' => {
    return paymentState.status;
  }, [paymentState.status]);

  // Return the hook's API
  return {
    // State
    ...paymentState,
    
    // Actions
    processPayment: processPaymentHandler,
    resetPayment,
    formatAmount,
    getPaymentStatus,
    
    // Helper flags
    isIdle: paymentState.status === 'IDLE',
    isPending: paymentState.status === 'PENDING',
    isProcessing: paymentState.status === 'PROCESSING',
    isCompleted: paymentState.status === 'COMPLETED',
    isFailed: ['FAILED', 'CANCELLED', 'EXPIRED'].includes(paymentState.status),
    isLoading: paymentState.isLoading,

    // Constants
    SUPPORTED_CURRENCIES: SupportedCurrencies as readonly string[],
  };
};

export default useZynlePayment;
