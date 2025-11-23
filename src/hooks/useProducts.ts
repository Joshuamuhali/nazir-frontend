import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

export interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  stock: number;
}

interface UseProductsReturn {
  products: Product[];
  featuredProducts: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    let timeout;
    
    try {
      setLoading(true);
      setError(null);

      console.log('🔍 Starting fetchProducts...');
      console.log('🔍 Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
      console.log('🔍 Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_ANON_KEY);

      // Add timeout to prevent infinite loading
      timeout = setTimeout(() => {
        console.warn('⏰ Fetch timeout - using fallback data');
        const fallbackData = [
          {
            id: '1',
            name: 'Nazir Hair Growth Oil',
            price: 16,
            image_url: 'https://example.com/images/nazir-oil.jpg',
            stock: 100,
          }
        ];
        setProducts(fallbackData);
        setLoading(false);
      }, 5000); // 5 second timeout

      // Check if Supabase is configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        clearTimeout(timeout);
        console.warn('⚠️ Supabase environment variables not found. Using fallback data.');
        // Use fallback data matching your database structure
        const fallbackData = [
          {
            id: '1',
            name: 'Nazir Hair Growth Oil',
            price: 16,
            image_url: 'https://example.com/images/nazir-oil.jpg',
            stock: 100,
          },
          {
            id: '2',
            name: 'Nazir Hair Booster with Batana',
            price: 22,
            image_url: 'https://example.com/images/nazir-booster.jpg',
            stock: 100,
          },
          {
            id: '3',
            name: 'Hair Growth Powder with Chebe',
            price: 20,
            image_url: 'https://example.com/images/chebe-powder.jpg',
            stock: 100,
          },
          {
            id: '4',
            name: 'Chia Seeds',
            price: 12,
            image_url: 'https://example.com/images/chia-seeds.jpg',
            stock: 100,
          },
          {
            id: '5',
            name: 'Soursop Powder Leaves',
            price: 15,
            image_url: 'https://example.com/images/soursop-powder.jpg',
            stock: 100,
          }
        ];
        
        console.log('✅ Using fallback data:', fallbackData);
        setProducts(fallbackData);
        setLoading(false);
        return;
      }

      console.log('🔍 Attempting Supabase query...');
      // Query your actual products table
      const { data, error } = await supabase
        .from('products')
        .select('*');

      clearTimeout(timeout);
      console.log('🔍 Supabase response:', { data, error });

      if (error) throw error;

      // Your database already has the correct structure, no transformation needed
      console.log('✅ Setting products from Supabase:', data);
      setProducts(data || []);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError(err.message || 'Failed to fetch products');
      // Set fallback data on error
      const fallbackData = [
        {
          id: '1',
          name: 'Nazir Hair Growth Oil',
          price: 16,
          image_url: 'https://example.com/images/nazir-oil.jpg',
          stock: 100,
        }
      ];
      setProducts(fallbackData);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Since your database doesn't have a featured column, 
  // show all products as featured on the home page
  const featuredProducts = products;

  const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
  };

  const getProductsByCategory = (categoryId: string) => {
    // Since categories don't exist in the simplified schema, return empty array
    // This maintains API compatibility while the database doesn't support categories
    console.warn('Categories not supported in current database schema');
    return [];
  };

  const refetch = () => {
    fetchProducts();
  };

  return {
    products,
    featuredProducts,
    loading,
    error,
    refetch,
    getProductById,
    getProductsByCategory,
  };
};
