# Button 按钮

常用的操作按钮。

## 基础用法

使用 `variant` 属性来定义按钮的样式。

<ClientOnly>
  <ReactDemo name="ButtonBasic">

```tsx
import { Button } from 'tomato-ui';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-ghost">Danger Ghost</Button>
    </div>
  );
}
```

  </ReactDemo>
</ClientOnly>

## 尺寸

使用 `size` 属性改变按钮大小，支持 `xs`、`sm`、`md`（默认）、`lg`、`xl` 五个档位。

<ClientOnly>
  <ReactDemo name="ButtonSize">

```tsx
<Button size="xs">XS</Button>
<Button size="sm">SM</Button>
<Button size="md">MD</Button>
<Button size="lg">LG</Button>
<Button size="xl">XL</Button>
```

  </ReactDemo>
</ClientOnly>

## 加载状态

设置 `loading` 属性为 `true` 时，按钮进入加载状态，自动禁用并显示 spinner。

<ClientOnly>
  <ReactDemo name="ButtonLoading">

```tsx
<Button loading>提交中...</Button>
<Button loading variant="secondary">Secondary Loading</Button>
```

  </ReactDemo>
</ClientOnly>

## 带图标

通过 `leftIcon` 和 `rightIcon` 属性添加图标，设置 `iconOnly` 可隐藏文字。

<ClientOnly>
  <ReactDemo name="ButtonIcon">

```tsx
import SearchIcon from '~icons/lucide/search';

<Button leftIcon={<SearchIcon />}>搜索</Button>
<Button rightIcon={<ArrowRightIcon />} variant="ghost">查看更多</Button>
<Button iconOnly variant="secondary" aria-label="搜索" leftIcon={<SearchIcon />} />
```

  </ReactDemo>
</ClientOnly>

## 禁用状态

使用 `disabled` 属性禁用按钮，禁用后不响应任何事件。

<ClientOnly>
  <ReactDemo name="ButtonDisabled">

```tsx
<Button disabled>Primary</Button>
<Button disabled variant="secondary">Secondary</Button>
<Button disabled variant="ghost">Ghost</Button>
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性        | 类型                                                                          | 默认值      | 说明                    |
| ----------- | ----------------------------------------------------------------------------- | ----------- | ----------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'link' \| 'danger' \| 'danger-ghost'` | `'primary'` | 样式变体                |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                        | `'md'`      | 尺寸                    |
| `loading`   | `boolean`                                                                     | `false`     | 加载状态                |
| `fullWidth` | `boolean`                                                                     | `false`     | 撑满父容器宽度          |
| `leftIcon`  | `ReactNode`                                                                   | —           | 左侧图标                |
| `rightIcon` | `ReactNode`                                                                   | —           | 右侧图标                |
| `iconOnly`  | `boolean`                                                                     | `false`     | 仅图标模式（隐藏文字）  |
| `as`        | `ElementType`                                                                 | `'button'`  | 渲染为其他元素          |
| `disabled`  | `boolean`                                                                     | `false`     | 禁用状态                |
| `href`      | `string`                                                                      | —           | 链接地址（`as="a"` 时） |
