# Card 卡片

通用容器，用于展示一组相关信息。

## 基础用法

```tsx
import { Card } from '@english-platform/ui';

<Card title="今日单词" subtitle="已学 15 / 30 个">
  继续加油，完成今日目标！
</Card>;
```

## 变体

```tsx
<Card variant="outlined">边框卡片（默认）</Card>
<Card variant="elevated">阴影卡片</Card>
<Card variant="filled">填充卡片</Card>
```

## 带封面

```tsx
<Card
  variant="elevated"
  cover="https://example.com/course.jpg"
  coverHeight={180}
  title="雅思备考课程"
  subtitle="共 48 课时"
  footer={<Button size="sm">继续学习</Button>}
>
  系统化的雅思备考方案。
</Card>
```

## 可悬停

```tsx
<Card hoverable title="点击查看详情">
  鼠标悬停时有上浮动画。
</Card>
```

## API

| 属性          | 类型                                   | 默认值       | 说明           |
| ------------- | -------------------------------------- | ------------ | -------------- |
| `variant`     | `'outlined' \| 'elevated' \| 'filled'` | `'outlined'` | 样式变体       |
| `padding`     | `'none' \| 'sm' \| 'md' \| 'lg'`       | `'md'`       | 内边距         |
| `hoverable`   | `boolean`                              | `false`      | 悬停效果       |
| `cover`       | `string \| ReactNode`                  | —            | 封面图片或节点 |
| `coverHeight` | `number \| string`                     | —            | 封面高度       |
| `title`       | `ReactNode`                            | —            | 标题           |
| `subtitle`    | `ReactNode`                            | —            | 副标题         |
| `extra`       | `ReactNode`                            | —            | 标题区右侧内容 |
| `footer`      | `ReactNode`                            | —            | 底部内容       |
