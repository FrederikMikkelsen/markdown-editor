import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: './',
  server: {
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        entryFileNames: 'markdown-editor/[name].js',
        chunkFileNames: 'markdown-editor/[name].js',
        assetFileNames: 'markdown-editor/[name].[ext]'
      }
    }
  },
})
