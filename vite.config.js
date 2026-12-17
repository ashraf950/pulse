import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Runs on port 5174 so it doesn't clash with the PULSE app on 5173.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
});
