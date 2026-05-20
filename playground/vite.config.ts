import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const UI_SRC = path.resolve(__dirname, '../packages/ui/src');

export default defineConfig(async () => {
  // unplugin-icons 是 ESM-only，必须动态 import
  const [{ default: Icons }, { FileSystemIconLoader }] = await Promise.all([
    import('unplugin-icons/vite'),
    import('unplugin-icons/loaders'),
  ]);

  return {
    plugins: [
      react(),
      Icons({
        compiler: 'jsx',
        jsx: 'react',
        autoInstall: true,
        customCollections: {
          ep: FileSystemIconLoader(path.resolve(UI_SRC, 'icons'), svg =>
            svg.replace(/^<svg /, '<svg fill="currentColor" '),
          ),
        },
      }),
    ],
    resolve: {
      alias: {
        // 开发时直接指向源码，无需先 build ui 包
        'tomato-ui': UI_SRC,
        '@': UI_SRC,
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "${path.resolve(UI_SRC, 'styles/mixins')}" as *;`,
        },
      },
    },
    server: {
      port: 5173,
      open: true,
    },
  };
});
