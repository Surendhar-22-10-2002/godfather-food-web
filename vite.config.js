import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            {
              name: 'state-vendor',
              test: /node_modules[\\/](@reduxjs|redux|react-redux|zustand|reselect|immer)[\\/]/,
            },
            {
              // Axios is only imported dynamically (order submission / newsletter),
              // so it stays out of the initial preloaded chunks.
              name: 'axios-vendor',
              test: /node_modules[\\/]axios[\\/]/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
            },
            {
              name: 'forms-vendor',
              test: /node_modules[\\/](react-hook-form|@hookform|zod)[\\/]/,
            },
          ],
        },
      },
    },
  },
})
