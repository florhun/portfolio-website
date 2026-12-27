import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Netlify publishes the "build" folder (see netlify.toml).
export default defineConfig({ plugins: [react()], build: { outDir: 'build' } });
