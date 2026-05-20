import type { StorybookConfig } from '@storybook/react-vite';
import path from 'path';

// Storybook 8 用 CJS 加载 main.ts，__dirname 可直接使用
const ROOT = path.resolve(__dirname, '..');

const config: StorybookConfig = {
  stories: ['../packages/ui/src/**/*.stories.@(ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-interactions',
    '@chromatic-com/storybook',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  async viteFinal(config) {
    // unplugin-icons/vite 和 unplugin-icons/loaders 都是 ESM-only，必须动态 import
    const [{ default: Icons }, { FileSystemIconLoader }] = await Promise.all([
      import('unplugin-icons/vite'),
      import('unplugin-icons/loaders'),
    ]);

    config.plugins ??= [];
    config.plugins.push(
      Icons({
        compiler: 'jsx',
        jsx: 'react',
        autoInstall: true,
        customCollections: {
          ep: FileSystemIconLoader(path.resolve(ROOT, 'packages/ui/src/icons'), svg =>
            svg.replace(/^<svg /, '<svg fill="currentColor" '),
          ),
        },
      }),
    );

    config.resolve ??= {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string>),
      '@': path.resolve(ROOT, 'packages/ui/src'),
    };

    config.css ??= {};
    config.css.preprocessorOptions = {
      scss: {
        additionalData: `@use "${path.resolve(ROOT, 'packages/ui/src/styles/mixins')}" as *;`,
      },
    };

    return config;
  },
};

export default config;
