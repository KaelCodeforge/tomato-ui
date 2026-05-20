# 快速上手

## 安装

```bash
# 本地 workspace 引用（推荐）
pnpm add @english-platform/ui

# 或通过 yalc 本地联调
yalc add @english-platform/ui
```

## 引入样式

在项目入口文件中引入 Design Token CSS（必须）：

```ts
// main.ts / App.tsx
import '@english-platform/ui/dist/assets/tokens.css';
```

## 基础用法

```tsx
import { Button, Input, Card } from '@english-platform/ui';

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
import { Button } from '@english-platform/ui/button';
import { Input } from '@english-platform/ui/input';
import { Card } from '@english-platform/ui/card';
```

## 暗色主题

在根元素添加 `data-theme="dark"` 属性即可切换暗色模式：

```ts
document.documentElement.setAttribute('data-theme', 'dark');
```

## TypeScript 支持

组件库内置完整类型声明，无需额外安装 `@types` 包：

```ts
import type { ButtonProps, ButtonVariant } from '@english-platform/ui';
```
