import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'EP UI',
  description: 'English Platform UI Component Library',
  lang: 'zh-CN',
  base: '/english-platform-ui/',

  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],

  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '组件', link: '/components/button' },
      { text: 'Storybook', link: 'https://your-chromatic-url.com', target: '_blank' },
      {
        text: 'v0.1.0',
        items: [{ text: '更新日志', link: '/changelog' }],
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '快速上手', link: '/guide/getting-started' },
            { text: 'Design Token', link: '/guide/design-tokens' },
            { text: '主题定制', link: '/guide/theming' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
          ],
        },
        {
          text: '表单组件',
          items: [{ text: 'Input 输入框', link: '/components/input' }],
        },
        {
          text: '数据展示',
          items: [{ text: 'Card 卡片', link: '/components/card' }],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Spin 加载', link: '/components/spin' },
            { text: 'Toast 消息', link: '/components/toast' },
            { text: 'Modal 弹窗', link: '/components/modal' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/your-org/english-platform-ui' }],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024 English Platform Team',
    },
    search: { provider: 'local' },
  },
});
