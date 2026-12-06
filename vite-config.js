import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './Briaton/',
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
      '@': fileURLToPath(new URL('./src/js', import.meta.url)),
      '@components': fileURLToPath(
        new URL('./src/js/components', import.meta.url),
      ),
      '@controller': fileURLToPath(
        new URL('./src/js/controller', import.meta.url),
      ),
      '@logic': fileURLToPath(new URL('./src/js/logic', import.meta.url)),
      '@store': fileURLToPath(new URL('./src/js/store', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/js/utils', import.meta.url)),
      '@api': fileURLToPath(new URL('./src/js/api', import.meta.url)),
      '@view': fileURLToPath(new URL('./src/js/view', import.meta.url)),
      '@scss': fileURLToPath(new URL('./src/scss', import.meta.url)),
      '@images': fileURLToPath(new URL('./src/images', import.meta.url)),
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
