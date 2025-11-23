import { useState } from 'react';
import { supabase } from '../services/supabaseClient';

interface UseFileUploadReturn {
  uploadProductImage: (file: File, productId: string) => Promise<{ url: string; error: string | null }>;
  uploadFile: (file: File, bucket: string, path: string) => Promise<{ url: string; error: string | null }>;
  deleteFile: (bucket: string, path: string) => Promise<{ error: string | null }>;
  loading: boolean;
}

// Export the upload functions for use in services
export const uploadFile = async (file: File, bucket: string, path: string): Promise<{ url: string; error: string | null }> => {
  try {
    // Validate file
    if (!file) {
      return { url: '', error: 'No file provided' };
    }

    // Check file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return { url: '', error: 'File size must be less than 5MB' };
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return { url: '', error: 'Only JPEG, PNG, WebP, and GIF images are allowed' };
    }

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return { url: publicUrl, error: null };
  } catch (error: any) {
    console.error('Error uploading file:', error);
    return { url: '', error: error.message || 'Failed to upload file' };
  }
};

export const uploadProductImage = async (file: File, productId: string): Promise<{ url: string; error: string | null }> => {
  // Generate unique file name
  const fileExt = file.name.split('.').pop();
  const fileName = `${productId}/${Date.now()}.${fileExt}`;
  
  return uploadFile(file, 'product-images', fileName);
};

export const deleteFile = async (bucket: string, path: string): Promise<{ error: string | null }> => {
  try {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);

    if (error) throw error;

    return { error: null };
  } catch (error: any) {
    console.error('Error deleting file:', error);
    return { error: error.message || 'Failed to delete file' };
  }
};

export const useFileUpload = (): UseFileUploadReturn => {
  const [loading, setLoading] = useState(false);

  const handleUploadFile = async (file: File, bucket: string, path: string): Promise<{ url: string; error: string | null }> => {
    setLoading(true);
    const result = await uploadFile(file, bucket, path);
    setLoading(false);
    return result;
  };

  const handleUploadProductImage = async (file: File, productId: string): Promise<{ url: string; error: string | null }> => {
    setLoading(true);
    const result = await uploadProductImage(file, productId);
    setLoading(false);
    return result;
  };

  const handleDeleteFile = async (bucket: string, path: string): Promise<{ error: string | null }> => {
    setLoading(true);
    const result = await deleteFile(bucket, path);
    setLoading(false);
    return result;
  };

  return {
    uploadProductImage: handleUploadProductImage,
    uploadFile: handleUploadFile,
    deleteFile: handleDeleteFile,
    loading,
  };
};
