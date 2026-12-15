import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig({
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  base: './',
  build: { outDir: 'single', assetsInlineLimit: 100000000, cssCodeSplit: false, chunkSizeWarningLimit: 100000 },
});
