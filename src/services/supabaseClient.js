import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('🔍 Supabase Client Debug:');
console.log('🔍 URL:', supabaseUrl);
console.log('🔍 Key exists:', !!supabaseKey);
console.log('🔍 Key length:', supabaseKey?.length);

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Supabase environment variables missing!');
  throw new Error('Supabase environment variables not found');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Test connection immediately
console.log('🔍 Testing Supabase connection...');
supabase.from('products').select('count').single().then(({ data, error }) => {
  console.log('🔍 Supabase connection test result:', { data, error });
  if (error) {
    console.error('❌ Supabase connection failed:', error);
  } else {
    console.log('✅ Supabase connection successful:', data);
  }
}).catch(err => {
  console.error('❌ Supabase connection error:', err);
});
