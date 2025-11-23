import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
      manifest: {
        name: 'Payment Gateway App',
        short_name: 'Gateway',
        description: 'Secure payment processing application',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: process.env.NODE_ENV !== 'production',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          vendor: ['axios', 'date-fns'],
        },
      },
    },
    terserOptions: {
      compress: {
        drop_console: process.env.NODE_ENV === 'production',
        drop_debugger: process.env.NODE_ENV === 'production',
      },
    },
  },

  server: {
    port: 5173,
    strictPort: true,
    host: true,
    proxy: {
      // Backend API
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // ZynlePay API
      '/zynlepay': {
        target: 'https://sandbox.zynlepay.com',
        changeOrigin: true,
        secure: false,
        rewrite: (p) => p.replace(/^\/zynlepay/, '/zynlepay/jsonapi'),
      },
    },
    headers: process.env.NODE_ENV === 'production' ? {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Content-Security-Policy': `
        default-src 'self';
        script-src 'self' 'unsafe-inline' 'unsafe-eval';
        style-src 'self' 'unsafe-inline';
        img-src 'self' data: https:;
        font-src 'self' data:;
        connect-src 'self' http://localhost:5000 https://sandbox.zynlepay.com https://payments.zynlepay.com;
        frame-src 'self' https://sandbox.zynlepay.com https://payments.zynlepay.com;
        form-action 'self' https://sandbox.zynlepay.com https://payments.zynlepay.com;
      `.replace(/\s+/g, ' ').trim(),
    } : {},
  },

  define: {
    'import.meta.env.VITE_APP_BASE_URL': JSON.stringify(
      process.env.VITE_APP_BASE_URL || 'http://localhost:5173'
    ),
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify('http://localhost:5000'),
    'import.meta.env.VITE_ZYNLEPAY_BASE_URL': JSON.stringify('https://sandbox.zynlepay.com/zynlepay/jsonapi'),
    'import.meta.env.VITE_ZYNLEPAY_MERCHANT_ID': JSON.stringify(process.env.VITE_ZYNLEPAY_MERCHANT_ID || 'MEC01255'),
    'import.meta.env.VITE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
  },
});
