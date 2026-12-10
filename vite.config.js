import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticAssetsPlugin() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const srcDir = path.resolve(process.cwd(), 'assets');
      const destDir = path.resolve(process.cwd(), 'dist', 'assets');
      if (!fs.existsSync(srcDir)) return;
      fs.mkdirSync(destDir, { recursive: true });
      fs.cpSync(srcDir, destDir, {
        recursive: true,
        force: true,
        filter: (src) => !src.endsWith('products-data.js') && !src.endsWith('products.json')
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssetsPlugin()],
  base: './',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'bundled'
  }
});
