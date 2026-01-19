import { defineConfig } from 'rolldown';
import vue from '@rolldown/plugin-vue';

export default defineConfig({
  input: 'src/main.js',
  plugins: [vue()],
  output: {
    dir: 'dist',
    format: 'es',
    entryFileNames: 'assets/[name].js',
    chunkFileNames: 'assets/[name]-[hash].js',
    assetFileNames: 'assets/[name]-[hash][extname]'
  }
});
