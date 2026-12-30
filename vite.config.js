import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return
        warn(warning)
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/')) return 'vendor'
          if (id.includes('/src/content/')) return 'content'
        },
      },
    },
  },
})
