
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'product',
      filename: 'remoteEntry.js', // This is the manifest file the container will download
      exposes: {
        './App': './src/App.jsx', // Make sure this matches your file path exactly
      },
      shared: ['react', 'react-dom'], // Avoids loading duplicate React libraries
    }),
    
  ],
   build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  preview: {
    port: 4173,
    host: true,
    cors: true,
  },
});
