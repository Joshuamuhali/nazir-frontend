import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { Product } from './useProducts';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  stock: number;
}

interface UseCartReturn {
  cart: CartItem[];
  cartTotal: number;
  cartCount: number;
  loading: boolean;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCartToDatabase: () => Promise<void>;
}

export const useCart = (): UseCartReturn => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id || null);
    };
    
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load cart from localStorage or database
  useEffect(() => {
    const loadCart = async () => {
      if (userId) {
        // Load from database for logged-in users
        await loadCartFromDatabase();
      } else {
        // Load from localStorage for guest users
        const savedCart = localStorage.getItem('nazir-cart');
        if (savedCart) {
          try {
            setCart(JSON.parse(savedCart));
          } catch (error) {
            console.error('Error parsing cart from localStorage:', error);
            localStorage.removeItem('nazir-cart');
          }
        }
      }
    };

    loadCart();
  }, [userId]);

  // Save cart to localStorage for guest users
  useEffect(() => {
    if (!userId) {
      localStorage.setItem('nazir-cart', JSON.stringify(cart));
    }
  }, [cart, userId]);

  const loadCartFromDatabase = async () => {
    if (!userId) return;

    try {
      const { data, error } = await supabase
        .from('cart_sessions')
        .select('cart_data')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
        throw error;
      }

      if (data?.cart_data) {
        setCart(data.cart_data);
      }
    } catch (error) {
      console.error('Error loading cart from database:', error);
    }
  };

  const syncCartToDatabase = async () => {
    if (!userId || cart.length === 0) return;

    try {
      setLoading(true);
      
      const { error } = await supabase
        .from('cart_sessions')
        .upsert({
          user_id: userId,
          cart_data: cart,
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
        }, {
          onConflict: 'user_id'
        });

      if (error) throw error;
    } catch (error) {
      console.error('Error syncing cart to database:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product: Product, quantity: number = 1) => {
    console.log('🛒 addToCart called:', { product: product.name, quantity });
    
    try {
      setLoading(true);

      setCart(prevCart => {
        console.log('🛒 Current cart before adding:', prevCart);
        
        const existingItem = prevCart.find(item => item.id === product.id);
        if (existingItem) {
          const updatedCart = prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          console.log('🛒 Updated cart (existing item):', updatedCart);
          return updatedCart;
        }
        
        const newCartItem: CartItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          quantity,
          stock: product.stock,
        };
        
        const newCart = [...prevCart, newCartItem];
        console.log('🛒 Updated cart (new item):', newCart);
        return newCart;
      });

      // Sync to database if user is logged in
      if (userId) {
        console.log('🛒 User logged in, syncing to database...');
        await syncCartToDatabase();
      } else {
        console.log('🛒 Guest user, cart saved to localStorage');
      }
    } catch (error) {
      console.error('🛒 Error adding to cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      setLoading(true);

      setCart(prev => prev.filter(item => item.id !== productId));

      // Sync to database if user is logged in
      if (userId) {
        await syncCartToDatabase();
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }

    try {
      setLoading(true);

      setCart(prev =>
        prev.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );

      // Sync to database if user is logged in
      if (userId) {
        await syncCartToDatabase();
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);

      setCart([]);

      // Clear from database if user is logged in
      if (userId) {
        await supabase
          .from('cart_sessions')
          .delete()
          .eq('user_id', userId);
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const cartTotal = cart.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  const cartCount = cart.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return {
    cart,
    cartTotal,
    cartCount,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    syncCartToDatabase,
  };
};
