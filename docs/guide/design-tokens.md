# Design Token

EP UI 采用两层 Token 架构，将设计决策与实现解耦。

## 两层架构

**第一层：原始色板（Raw Palette）**

定义所有可用颜色的具体值，命名规则为 `--ep-color-{palette}-{shade}`：

```css
--ep-color-blue-600: #2563eb;
--ep-color-neutral-900: #111827;
```

**第二层：语义化别名（Semantic Aliases）**

将原始色板映射为有语义的名称，业务代码只使用这一层：

```css
--ep-brand-primary: var(--ep-color-blue-600);
--ep-text-primary: var(--ep-color-neutral-900);
```

## 完整 Token 列表

### 品牌色

| Token                       | 用途                       |
| --------------------------- | -------------------------- |
| `--ep-brand-primary`        | 主色调，按钮、链接、焦点环 |
| `--ep-brand-primary-hover`  | 悬停状态                   |
| `--ep-brand-primary-active` | 激活状态                   |
| `--ep-brand-primary-subtle` | 浅色背景                   |

### 文字色

| Token                 | 用途                     |
| --------------------- | ------------------------ |
| `--ep-text-primary`   | 主要文字                 |
| `--ep-text-secondary` | 次要文字                 |
| `--ep-text-tertiary`  | 辅助文字、占位符         |
| `--ep-text-disabled`  | 禁用状态                 |
| `--ep-text-inverse`   | 反色（深色背景上的白字） |

### 背景色

| Token              | 用途                 |
| ------------------ | -------------------- |
| `--ep-bg-page`     | 页面背景             |
| `--ep-bg-surface`  | 卡片、弹窗等表面     |
| `--ep-bg-elevated` | 悬浮层（下拉菜单等） |
| `--ep-bg-hover`    | 悬停背景             |
| `--ep-bg-disabled` | 禁用背景             |

### 间距

间距遵循 4px 基准网格：

```css
--ep-space-1: 0.25rem; /* 4px  */
--ep-space-2: 0.5rem; /* 8px  */
--ep-space-4: 1rem; /* 16px */
--ep-space-8: 2rem; /* 32px */
```

## 在 SCSS 中使用

通过 `_variables.scss` 中的 SCSS 变量引用 Token：

```scss
@use '@english-platform/ui/src/styles/variables' as *;

.my-component {
  color: $text-primary;
  background: $bg-surface;
  border: 1px solid $border-default;
  border-radius: $radius-md;
}
```

## 自定义 Token

覆盖 CSS 变量即可实现主题定制：

```css
:root {
  --ep-brand-primary: #7c3aed; /* 改为紫色主题 */
  --ep-brand-primary-hover: #6d28d9;
}
```
