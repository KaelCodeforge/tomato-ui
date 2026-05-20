# Icon 图标

基于 [Lucide](https://lucide.dev/) 图标库，通过 `unplugin-icons` 按需引入 SVG 图标。

## 内置图标

`Icon` 组件接受任意 SVG 组件作为 `component` 属性，统一控制尺寸和颜色。

<ClientOnly>
  <ReactDemo name="IconBuiltin">

```tsx
import { Icon } from 'tomato-ui';
import SearchIcon from '~icons/lucide/search';
import HeartIcon from '~icons/lucide/heart';
import StarIcon from '~icons/lucide/star';
import BellIcon from '~icons/lucide/bell';
import UserIcon from '~icons/lucide/user';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Icon component={SearchIcon} />
      <Icon component={HeartIcon} />
      <Icon component={StarIcon} />
      <Icon component={BellIcon} />
      <Icon component={UserIcon} />
    </div>
  );
}
```

  </ReactDemo>
</ClientOnly>

## 尺寸

通过 `size` 属性控制图标大小，支持 `xs`、`sm`、`md`（默认）、`lg`、`xl`，也可传入数字（px）。

<ClientOnly>
  <ReactDemo name="IconSize">

```tsx
import StarIcon from '~icons/lucide/star';

<Icon component={StarIcon} size="xs" />
<Icon component={StarIcon} size="sm" />
<Icon component={StarIcon} size="md" />
<Icon component={StarIcon} size="lg" />
<Icon component={StarIcon} size="xl" />
<Icon component={StarIcon} size={48} />
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性        | 类型                                             | 默认值 | 说明                     |
| ----------- | ------------------------------------------------ | ------ | ------------------------ |
| `component` | `ComponentType<SVGProps<SVGSVGElement>>`         | —      | SVG 图标组件（必填）     |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number` | `'md'` | 图标尺寸                 |
| `color`     | `string`                                         | —      | 图标颜色（CSS color 值） |
| `className` | `string`                                         | —      | 自定义 class             |

### 尺寸对照表

| size | px  |
| ---- | --- |
| xs   | 12  |
| sm   | 16  |
| md   | 20  |
| lg   | 24  |
| xl   | 32  |
