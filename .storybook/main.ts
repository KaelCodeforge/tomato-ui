import type { StorybookConfig } from '@storybook/react-vite';
import Icons from 'unplugin-icons/vite';
import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
  viteFinal(config) {
    config.plugins ??= [];
    config.plugins.push(
      Icons({
        compiler: 'jsx',
        jsx: 'react',
        autoInstall: true,
        customCollections: {
          ep: FileSystemIconLoader(path.resolve(__dirname, '../packages/ui/src/icons'), svg =>
            svg.replace(/^<svg /, '<svg fill="currentColor" '),
          ),
        },
      }),
    );

    config.resolve ??= {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string>),
      '@': path.resolve(__dirname, '../packages/ui/src'),
    };

    config.css ??= {};
    config.css.preprocessorOptions = {
      scss: {
        additionalData: `@use "${path.resolve(__dirname, '../packages/ui/src/styles/mixins')}" as *;`,
      },
    };

    return config;
  },
};

export default config;
