import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

export interface ShippingOption {
  id: string;
  max_weight: number;
  region: string;
  cost: number;
  warning: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface UseShippingReturn {
  shippingOptions: ShippingOption[];
  regions: string[];
  loading: boolean;
  error: string | null;
  calculateShippingCost: (weight: number, region: string) => Promise<{ cost: number; warning?: string }>;
  getShippingOptionsForRegion: (region: string) => ShippingOption[];
}

export const useShipping = (): UseShippingReturn => {
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchShippingOptions = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('shipping_options')
        .select('*')
        .eq('is_active', true)
        .order('max_weight', { ascending: true })
        .order('region', { ascending: true });

      if (error) throw error;

      setShippingOptions(data || []);
    } catch (err: any) {
      console.error('Error fetching shipping options:', err);
      setError(err.message || 'Failed to fetch shipping options');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShippingOptions();
  }, []);

  // Get unique regions
  const regions = Array.from(new Set(shippingOptions.map(option => option.region)));

  // Calculate shipping cost based on weight and region
  const calculateShippingCost = async (weight: number, region: string): Promise<{ cost: number; warning?: string }> => {
    const options = getShippingOptionsForRegion(region);
    
    // Find the appropriate shipping option based on weight
    const option = options.find(opt => weight <= opt.max_weight);

    if (!option) {
      return { 
        cost: 0,
        warning: 'Shipping not available for the selected region and weight.'
      };
    }

    return {
      cost: option.cost,
      warning: option.warning 
        ? 'High-Risk Region: This region may incur additional fees due to current conditions.'
        : undefined
    };
  };

  // Get shipping options for a specific region
  const getShippingOptionsForRegion = (region: string): ShippingOption[] => {
    return shippingOptions.filter(option => option.region === region);
  };

  return {
    shippingOptions,
    regions,
    loading,
    error,
    calculateShippingCost,
    getShippingOptionsForRegion,
  };
};
