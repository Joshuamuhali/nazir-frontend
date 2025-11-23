import { supabase } from './supabaseClient';

// Type for the database row
type ShippingOptionRow = {
  id: string;
  max_weight: number;
  region: string;
  cost: number;
  warning: boolean;
  created_at?: string;
};

export interface ShippingOption {
  id: string;
  max_weight: number;
  region: string;
  cost: number;
  warning: boolean;
  created_at?: string;
}

// Cache for shipping options
let cachedShippingOptions: ShippingOption[] | null = null;

/**
 * Fetches all shipping options from Supabase
 */
export const getShippingOptions = async (): Promise<ShippingOption[]> => {
  // Return cached options if available
  if (cachedShippingOptions) {
    return cachedShippingOptions;
  }

  try {
    const { data, error } = await supabase
      .from('shipping_options')
      .select('*')
      .order('max_weight', { ascending: true })
      .order('region', { ascending: true }) as { data: ShippingOptionRow[] | null; error: any };

    if (error) {
      console.error('Error fetching shipping options:', error);
      throw error;
    }

    // Cache the results
    cachedShippingOptions = data || [];
    return cachedShippingOptions;
  } catch (error) {
    console.error('Error in getShippingOptions:', error);
    throw error;
  }
};

/**
 * Gets all unique regions from shipping options
 */
export const getRegions = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase
      .from('shipping_options')
      .select('region')
      .order('region', { ascending: true }) as { data: Array<{ region: string }> | null; error: any };

    if (error) {
      console.error('Error fetching regions:', error);
      throw error;
    }

    // Get unique regions
    if (!data) return [];
    const regions = Array.from(new Set(data.map(item => item.region)));
    return regions;
  } catch (error) {
    console.error('Error in getRegions:', error);
    throw error;
  }
};

/**
 * Gets shipping options for a specific region
 */
export const getShippingOptionsForRegion = async (region: string): Promise<ShippingOption[]> => {
  try {
    const { data, error } = await supabase
      .from('shipping_options')
      .select('*')
      .eq('region', region)
      .order('max_weight', { ascending: true }) as { data: ShippingOptionRow[] | null; error: any };

    if (error) {
      console.error(`Error fetching shipping options for ${region}:`, error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error(`Error in getShippingOptionsForRegion for ${region}:`, error);
    throw error;
  }
};

/**
 * Calculates the shipping cost based on weight and region
 */
export const calculateShippingCost = async (
  weight: number, 
  region: string
): Promise<{ cost: number; warning?: string }> => {
  try {
    // Get all shipping options for the region
    const options = await getShippingOptionsForRegion(region);
    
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
  } catch (error) {
    console.error('Error calculating shipping cost:', error);
    throw error;
  }
};
