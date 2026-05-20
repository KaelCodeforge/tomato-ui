# Spin 加载

用于表示内容正在加载中的状态指示器。

## 基础用法

```tsx
import { Spin } from '@english-platform/ui';

<Spin />
<Spin size="lg" tip="加载中，请稍候..." />
```

## 包裹内容

```tsx
<Spin spinning={isLoading} tip="加载中...">
  <div>被遮罩的内容区域</div>
</Spin>
```

## API

| 属性       | 类型                           | 默认值 | 说明                         |
| ---------- | ------------------------------ | ------ | ---------------------------- |
| `spinning` | `boolean`                      | `true` | 是否显示加载状态             |
| `size`     | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 尺寸                         |
| `tip`      | `ReactNode`                    | —      | 提示文字                     |
| `color`    | `string`                       | 品牌色 | 自定义颜色                   |
| `children` | `ReactNode`                    | —      | 被包裹的内容（overlay 模式） |
