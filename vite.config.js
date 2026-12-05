import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages publie docs/ depuis main : lancer `npm run build` avant chaque commit.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
