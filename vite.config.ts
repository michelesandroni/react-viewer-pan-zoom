import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'

export default defineConfig({
  plugins: [
    react(),
    dts({ include: ['lib'] }),
    libInjectCss(),
  ],
  build: {
    emptyOutDir: true,
    // Browsers supported by the published package (the defaults of Vite 5).
    // Set explicitly because Vite's own default moves with each major version.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    lib: {
      entry: './lib/index.ts',
      name: 'ReactViewerPanZoom',
      formats: ['es'], // 'es', 'umd'
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        entryFileNames: '[name].js', // [name].[format].js'
        // assetFileNames: '[name][extname]',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime'
        }
      }
    }
  }
})
