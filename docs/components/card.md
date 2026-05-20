# Card 卡片

将信息聚合在卡片容器中展示。

## 基础用法

<ClientOnly>
  <ReactDemo name="CardBasic">

```tsx
import { Card } from 'tomato-ui';

export default function Demo() {
  return (
    <Card>
      <p>这是一张基础卡片，可以放置任意内容。</p>
    </Card>
  );
}
```

  </ReactDemo>
</ClientOnly>

## 样式变体

通过 `variant` 属性切换卡片风格：`default`（默认白底）、`outlined`（描边）、`filled`（填充背景）。

<ClientOnly>
  <ReactDemo name="CardVariant">

```tsx
<Card variant="default">Default</Card>
<Card variant="outlined">Outlined</Card>
<Card variant="filled">Filled</Card>
```

  </ReactDemo>
</ClientOnly>

## 悬停效果

设置 `hoverable` 属性后，鼠标悬停时卡片会上浮并加深阴影，适合可点击的卡片场景。

<ClientOnly>
  <ReactDemo name="CardHoverable">

```tsx
<Card hoverable onClick={() => alert('clicked!')}>
  <p>悬停我试试</p>
</Card>
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性        | 类型                                  | 默认值      | 说明         |
| ----------- | ------------------------------------- | ----------- | ------------ |
| `variant`   | `'default' \| 'outlined' \| 'filled'` | `'default'` | 样式变体     |
| `hoverable` | `boolean`                             | `false`     | 悬停上浮效果 |
| `padding`   | `'none' \| 'sm' \| 'md' \| 'lg'`      | `'md'`      | 内边距大小   |

> 其余属性继承自原生 `<div>` 元素。
