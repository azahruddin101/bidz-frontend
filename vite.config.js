import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Bundle visualizer: generates dist/stats.html with sizes (gzip included)
    visualizer({ filename: 'dist/stats.html', gzipSize: true, open: true })
  ],
  build: {
    // Enable JS minification (true uses the default minifier)
    minify: true,
    // Ensure CSS is minified as well
    cssMinify: true,
    // Rollup options to enable sensible code-splitting
    rollupOptions: {
      output: {
        // Put deps from node_modules into a vendor chunk
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor'
          }
        }
      }
    }
  },
})
