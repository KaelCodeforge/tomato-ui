import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import Icons from 'unplugin-icons/vite';
import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import { glob } from 'glob';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const entries = Object.fromEntries([
  ['index', path.resolve(__dirname, 'src/index.ts')],
  ...glob
    .sync('src/components/*/index.ts', { cwd: __dirname })
    .map(file => [
      file.replace('src/', '').replace('/index.ts', ''),
      path.resolve(__dirname, file),
    ]),
]);

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src'],
      outputDir: 'dist/types',
      tsConfigFilePath: './tsconfig.json',
      insertTypesEntry: true,
    }),
    Icons({
      compiler: 'jsx',
      jsx: 'react',
      autoInstall: true,
      customCollections: {
        ep: FileSystemIconLoader('./src/icons', svg =>
          svg.replace(/^<svg /, '<svg fill="currentColor" '),
        ),
      },
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/mixins" as *;`,
      },
    },
  },
  build: {
    lib: {
      entry: entries,
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${format}/${entryName}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        assetFileNames: 'assets/[name][extname]',
      },
    },
    cssCodeSplit: true,
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: true,
  },
});
