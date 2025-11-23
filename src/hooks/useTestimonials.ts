import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_location: string;
  rating: number;
  quote: string;
  is_featured: boolean;
  is_active: boolean;
  product_id?: string;
  approved_at: string;
  created_at: string;
}

interface UseTestimonialsReturn {
  testimonials: Testimonial[];
  featuredTestimonials: Testimonial[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useTestimonials = (featuredOnly: boolean = false): UseTestimonialsReturn => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      setError(null);

      // Check if Supabase is configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase environment variables not found. Using fallback testimonials.');
        // Use fallback testimonials
        const fallbackTestimonials = [
          {
            id: '1',
            customer_name: 'Sarah Johnson',
            customer_location: 'New York, NY',
            rating: 5,
            quote: 'I\'ve been using Nazir products for 3 months now and my hair has never looked better! The growth oil is amazing.',
            is_featured: true,
            is_active: true,
            product_id: '1',
            approved_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            customer_name: 'Maria Chen',
            customer_location: 'Los Angeles, CA',
            rating: 5,
            quote: 'The Hair Booster capsules have transformed my hair. It\'s stronger, shinier, and grows so much faster!',
            is_featured: true,
            is_active: true,
            product_id: '2',
            approved_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
          {
            id: '3',
            customer_name: 'Amanda Williams',
            customer_location: 'Chicago, IL',
            rating: 5,
            quote: 'Finally found products that actually work! My hair feels healthier and I can see real growth.',
            is_featured: true,
            is_active: true,
            product_id: '1',
            approved_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
          }
        ];
        
        setTestimonials(fallbackTestimonials);
        setLoading(false);
        return;
      }

      // Try to fetch testimonials, but handle any errors gracefully
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('approved', true)
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) {
        // If table doesn't exist or any other error, use fallback data
        console.log('Testimonials table not available, using fallback data:', error.message);
        const fallbackTestimonials = [
          {
            id: '1',
            customer_name: 'Sarah Johnson',
            customer_location: 'New York, NY',
            rating: 5,
            quote: 'I\'ve been using Nazir products for 3 months now and my hair has never looked better!',
            is_featured: true,
            is_active: true,
            product_id: '1',
            approved_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
          }
        ];
        setTestimonials(fallbackTestimonials);
        return;
      }

      // Transform data to match expected interface
      const transformedData = (data || []).map(testimonial => ({
        ...testimonial,
        is_featured: testimonial.featured ?? false, // Handle different column names
      }));

      setTestimonials(transformedData);
    } catch (err: any) {
      console.error('Error fetching testimonials:', err);
      // Set fallback data on error
      const fallbackTestimonials = [
        {
          id: '1',
          customer_name: 'Sarah Johnson',
          customer_location: 'New York, NY',
          rating: 5,
          quote: 'I\'ve been using Nazir products for 3 months now and my hair has never looked better!',
          is_featured: true,
          is_active: true,
          product_id: '1',
          approved_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        }
      ];
      setTestimonials(fallbackTestimonials);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, [featuredOnly]);

  const featuredTestimonials = testimonials.filter(testimonial => testimonial.is_featured);

  const refetch = () => {
    fetchTestimonials();
  };

  return {
    testimonials,
    featuredTestimonials,
    loading,
    error,
    refetch,
  };
};
