import { supabase } from './supabaseClient';
import { uploadProductImage } from '../hooks/useFileUpload';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  size: string;
  weight: number;
  image_url: string;
  category_id?: string;
  stock: number;
  is_active: boolean;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProductBenefit {
  id: string;
  product_id: string;
  benefit: string;
  sort_order: number;
  created_at: string;
}

export interface CreateProductData {
  name: string;
  description: string;
  price: number;
  size: string;
  weight: number;
  image_url?: string;
  category_id?: string;
  stock: number;
  featured: boolean;
  sort_order: number;
  benefits?: string[];
}

export interface UpdateProductData extends Partial<CreateProductData> {
  id: string;
}

class ProductService {
  // Get all products
  async getProducts(): Promise<Product[]> {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          product_benefits(benefit, sort_order),
          categories(name, slug)
        `)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  // Get single product
  async getProduct(id: string): Promise<Product | null> {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          product_benefits(benefit, sort_order),
          categories(name, slug)
        `)
        .eq('id', id)
        .eq('is_active', true)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }

  // Create product with image upload
  async createProduct(productData: CreateProductData, imageFile?: File): Promise<Product> {
    try {
      let imageUrl = productData.image_url || '';

      // Upload image if provided
      if (imageFile) {
        const tempId = `temp-${Date.now()}`;
        const { url, error } = await uploadProductImage(imageFile, tempId);
        if (error) throw new Error(`Image upload failed: ${error}`);
        imageUrl = url;
      }

      // Create product
      const { data, error } = await supabase
        .from('products')
        .insert({
          ...productData,
          image_url: imageUrl,
        })
        .select()
        .single();

      if (error) throw error;

      // Add benefits if provided
      if (productData.benefits && productData.benefits.length > 0) {
        const benefitsData = productData.benefits.map((benefit, index) => ({
          product_id: data.id,
          benefit,
          sort_order: index,
        }));

        const { error: benefitsError } = await supabase
          .from('product_benefits')
          .insert(benefitsData);

        if (benefitsError) throw benefitsError;
      }

      return data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  // Update product with optional image upload
  async updateProduct(productData: UpdateProductData, imageFile?: File): Promise<Product> {
    try {
      const { id, ...updateData } = productData;

      // Upload new image if provided
      if (imageFile) {
        const { url, error } = await uploadProductImage(imageFile, id);
        if (error) throw new Error(`Image upload failed: ${error}`);
        updateData.image_url = url;
      }

      // Update product
      const { data, error } = await supabase
        .from('products')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Update benefits if provided
      if (productData.benefits) {
        // Delete existing benefits
        await supabase
          .from('product_benefits')
          .delete()
          .eq('product_id', id);

        // Add new benefits
        if (productData.benefits.length > 0) {
          const benefitsData = productData.benefits.map((benefit, index) => ({
            product_id: id,
            benefit,
            sort_order: index,
          }));

          const { error: benefitsError } = await supabase
            .from('product_benefits')
            .insert(benefitsData);

          if (benefitsError) throw benefitsError;
        }
      }

      return data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  // Delete product (soft delete by setting is_active to false)
  async deleteProduct(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('products')
        .update({ is_active: false })
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }

  // Get featured products
  async getFeaturedProducts(): Promise<Product[]> {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          product_benefits(benefit, sort_order),
          categories(name, slug)
        `)
        .eq('is_active', true)
        .eq('featured', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  }

  // Update product stock
  async updateStock(id: string, quantity: number): Promise<Product> {
    try {
      const { data, error } = await supabase
        .from('products')
        .update({ stock: quantity })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating stock:', error);
      throw error;
    }
  }
}

export const productService = new ProductService();
