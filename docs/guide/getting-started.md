# 快速上手

## 安装

```bash
# 本地 workspace 引用（推荐）
pnpm add tomato-ui

# 或通过 yalc 本地联调
yalc add tomato-ui
```

## 引入样式

在项目入口文件中引入 Design Token CSS（必须）：

```ts
// main.ts / App.tsx
import 'tomato-ui/dist/assets/tokens.css';
```

## 基础用法

```tsx
import { Button, Input, Card } from 'tomato-ui';

export default function App() {
  return (
    <Card title="今日单词" variant="elevated">
      <Input label="搜索单词" placeholder="输入英文或中文..." />
      <Button variant="primary" style={{ marginTop: 12 }}>
        开始学习
      </Button>
    </Card>
  );
}
```

## 按需引入

支持单组件路径导入，减少打包体积：

```ts
import { Button } from 'tomato-ui/button';
import { Input } from 'tomato-ui/input';
import { Card } from 'tomato-ui/card';
```

## 暗色主题

在根元素添加 `data-theme="dark"` 属性即可切换暗色模式：

```ts
document.documentElement.setAttribute('data-theme', 'dark');
```

## TypeScript 支持

组件库内置完整类型声明，无需额外安装 `@types` 包：

```ts
import type { ButtonProps, ButtonVariant } from 'tomato-ui';
```
