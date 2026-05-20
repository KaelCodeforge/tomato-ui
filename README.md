# @english-platform/ui

English Platform 英语学习平台 UI 组件库。基于 React 19 + TypeScript 5 + Vite 6 构建，采用 Design Token 双层架构，支持亮色/暗色主题。

## 组件列表

| 组件     | 说明                                           |
| -------- | ---------------------------------------------- |
| `Button` | 按钮，6 种变体，5 种尺寸，支持 loading/icon/as |
| `Icon`   | 图标容器，兼容 unplugin-icons 和自定义 SVG     |
| `Input`  | 输入框，支持 label/error/helper/prefix/suffix  |
| `Card`   | 卡片，3 种变体，支持封面/标题/底部/悬停效果    |
| `Spin`   | 加载指示器，支持 overlay 模式包裹内容          |
| `Toast`  | 全局消息提示，Provider + useToast Hook         |
| `Modal`  | 弹窗，焦点陷阱 + 键盘导航 + 滚动锁定           |

## 快速开始

### 1. 安装

```bash
# 在 pnpm workspace 中
pnpm add @english-platform/ui

# 本地联调（推荐 yalc）
yalc add @english-platform/ui
```

### 2. 引入样式

```ts
// 在项目入口文件中引入 Design Token（必须）
import '@english-platform/ui/dist/assets/tokens.css';
```

### 3. 使用组件

```tsx
import { Button, Input, Card, ToastProvider, useToast } from '@english-platform/ui';

// 根组件包裹 ToastProvider
function App() {
  return (
    <ToastProvider>
      <MyPage />
    </ToastProvider>
  );
}

function MyPage() {
  const toast = useToast();

  return (
    <Card title="今日单词" variant="elevated">
      <Input label="搜索" placeholder="输入单词..." />
      <Button variant="primary" onClick={() => toast.success('已添加到生词本！')}>
        添加生词
      </Button>
    </Card>
  );
}
```

## 暗色主题

```ts
// 切换暗色模式
document.documentElement.setAttribute('data-theme', 'dark');

// 切换回亮色模式
document.documentElement.removeAttribute('data-theme');
```

## 开发

```bash
# 克隆仓库
git clone <repo-url>
cd english-platform-ui

# 安装依赖
pnpm install

# 启动 Storybook（组件开发）
pnpm storybook

# 构建组件库
pnpm build

# 启动文档站
pnpm docs:dev

# 类型检查
pnpm type-check

# Lint
pnpm lint
```

## 项目结构

```
english-platform-ui/
├── .github/workflows/     # CI/CD（lint、build、Storybook、Chromatic、文档部署）
├── .storybook/            # Storybook 配置
├── docs/                  # VitePress 文档站
│   ├── .vitepress/
│   ├── guide/             # 使用指南
│   └── components/        # 组件文档
├── packages/
│   └── ui/
│       └── src/
│           ├── components/ # 组件源码
│           ├── styles/     # Design Token、SCSS mixins
│           ├── icons/      # 自定义 SVG 图标
│           └── types/      # 全局类型声明
└── playground/            # 本地调试应用
```

## 技术栈

- **框架**：React 19 + TypeScript 5
- **构建**：Vite 6 Library Mode（ES + CJS 双格式）
- **样式**：CSS Modules + SCSS + CSS Variables（Design Token）
- **图标**：unplugin-icons + Lucide
- **文档**：VitePress 1 + Storybook 8
- **测试**：Vitest + Testing Library + Chromatic 视觉回归
- **版本**：Changesets
- **CI/CD**：GitHub Actions

## 分支策略

- `main`：保护分支，只接受 PR 合并
- `feature/*`：功能开发分支
- `fix/*`：Bug 修复分支

## License

MIT
