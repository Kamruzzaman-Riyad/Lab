import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'copy-static-images',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        const imagesDir = path.resolve(__dirname, 'images');
        const distImages = path.resolve(distDir, 'images');
        if (fs.existsSync(distDir) && fs.existsSync(imagesDir)) {
          fs.cpSync(imagesDir, distImages, { recursive: true, force: true });
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
