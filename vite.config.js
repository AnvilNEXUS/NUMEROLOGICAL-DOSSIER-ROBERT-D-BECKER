/* Minimal static file copy helper for AI Studio preview builds.
   The application itself is 100% pure HTML/CSS/JS and hosts directly from the
   repository root on GitHub Pages with zero build step required. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'copy-pure-static-site-assets',
      apply: 'build',
      closeBundle(error) {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) return;

        for (const dirName of ['css', 'js']) {
          const srcDir = path.resolve(__dirname, dirName);
          const destDir = path.resolve(distDir, dirName);
          if (fs.existsSync(srcDir)) {
            fs.cpSync(srcDir, destDir, { recursive: true, force: true });
          }
        }

        const nojekyllSrc = path.resolve(__dirname, '.nojekyll');
        if (fs.existsSync(nojekyllSrc)) {
          fs.copyFileSync(nojekyllSrc, path.resolve(distDir, '.nojekyll'));
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
