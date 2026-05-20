import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import ReactDemo from './ReactDemo.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ReactDemo', ReactDemo);
  },
} satisfies Theme;
