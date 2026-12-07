import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  base: '/Briaton/',
  plugins: [
    // `legacy` - поддержка старых браузеров
    legacy({
      targets: ['defaults', 'not IE 11'],
      renderLegacyChunks: false,
      polyfills: false,
    }),
  ],
  // Алиасы для удобных импортов
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Глобальные переменные SCSS
  css: {
    preprocessorOptions: {
      scss: {
        // additionalData: `@import "src/scss/global/_variables.scss";`,
      },
    },
  },
  // Корневая папка проекта
  root: '.',
  // Настройки сервера разработки
  server: {
    open: true,
    port: 3000,
  },
  // Настройки сборки
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      input: 'index.html',
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] || assetInfo.name || ''

          // CSS файлы
          if (name.endsWith('.css')) {
            return 'css/[name]-[hash][extname]'
          }

          // Изображения
          if (/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(name)) {
            return 'images/[name]-[hash][extname]'
          }

          // Шрифты
          if (/\.(woff2?|eot|ttf|otf)$/i.test(name)) {
            return 'fonts/[name]-[hash][extname]'
          }

          // Остальные ресурсы
          return 'assets/[name]-[hash][extname]'
        },
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
      },
    },
  },
})
