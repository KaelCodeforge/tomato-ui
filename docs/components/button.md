# Button 按钮

用于触发操作或事件的交互元素。

## 基础用法

```tsx
import { Button } from '@english-platform/ui';

<Button>默认按钮</Button>
<Button variant="secondary">次要按钮</Button>
<Button variant="ghost">幽灵按钮</Button>
```

## 变体（variant）

| 值             | 说明                          |
| -------------- | ----------------------------- |
| `primary`      | 主要操作，页面中最多一个      |
| `secondary`    | 次要操作，与 primary 搭配使用 |
| `ghost`        | 低优先级操作，无背景          |
| `link`         | 链接样式，无边框无背景        |
| `danger`       | 危险操作（删除、清空等）      |
| `danger-ghost` | 危险操作的低调版本            |

## 尺寸（size）

| 值   | 高度 | 适用场景         |
| ---- | ---- | ---------------- |
| `xs` | 24px | 表格内操作、标签 |
| `sm` | 32px | 卡片内操作       |
| `md` | 40px | 默认，表单提交   |
| `lg` | 48px | 页面主要 CTA     |
| `xl` | 56px | 落地页大按钮     |

## 加载状态

```tsx
<Button loading>提交中...</Button>
```

## 带图标

```tsx
import SearchIcon from '~icons/lucide/search';

<Button leftIcon={<SearchIcon />}>搜索</Button>
<Button rightIcon={<SearchIcon />} variant="secondary">查看更多</Button>
```

## 渲染为链接

```tsx
<Button as="a" href="/learn" variant="primary">
  开始学习
</Button>
```

## API

| 属性        | 类型            | 默认值      | 说明         |
| ----------- | --------------- | ----------- | ------------ |
| `variant`   | `ButtonVariant` | `'primary'` | 样式变体     |
| `size`      | `ButtonSize`    | `'md'`      | 尺寸         |
| `loading`   | `boolean`       | `false`     | 加载状态     |
| `fullWidth` | `boolean`       | `false`     | 撑满父容器   |
| `leftIcon`  | `ReactNode`     | —           | 左侧图标     |
| `rightIcon` | `ReactNode`     | —           | 右侧图标     |
| `iconOnly`  | `boolean`       | `false`     | 仅图标模式   |
| `as`        | `ElementType`   | `'button'`  | 渲染元素类型 |
| `disabled`  | `boolean`       | `false`     | 禁用状态     |
