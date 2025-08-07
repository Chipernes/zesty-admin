import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      basics: path.resolve(__dirname, 'src/basics'),
      // можна додати ще інші: components, utils, etc.
    },
  },
});
