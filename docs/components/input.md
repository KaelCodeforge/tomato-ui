# Input 输入框

通过鼠标或键盘输入字符。

## 基础用法

<ClientOnly>
  <ReactDemo name="InputBasic">

```tsx
import { Input } from 'tomato-ui';
import { useState } from 'react';

export default function Demo() {
  const [value, setValue] = useState('');
  return <Input placeholder="请输入内容" value={value} onChange={e => setValue(e.target.value)} />;
}
```

  </ReactDemo>
</ClientOnly>

## 错误状态

设置 `error` 属性为 `true` 时，输入框显示错误样式；配合 `helperText` 展示错误提示。

<ClientOnly>
  <ReactDemo name="InputError">

```tsx
<Input placeholder="请输入邮箱" error helperText="邮箱格式不正确" />
```

  </ReactDemo>
</ClientOnly>

## 前缀与后缀

通过 `prefix` 和 `suffix` 属性添加前缀/后缀内容，常用于单位、图标等场景。

<ClientOnly>
  <ReactDemo name="InputAffix">

```tsx
import SearchIcon from '~icons/lucide/search';

<Input prefix={<SearchIcon />} placeholder="搜索" />
<Input suffix="元" placeholder="请输入金额" />
<Input prefix="https://" suffix=".com" placeholder="域名" />
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性         | 类型        | 默认值  | 说明                   |
| ------------ | ----------- | ------- | ---------------------- |
| `error`      | `boolean`   | `false` | 错误状态               |
| `helperText` | `string`    | —       | 辅助文字（错误提示等） |
| `prefix`     | `ReactNode` | —       | 前缀内容               |
| `suffix`     | `ReactNode` | —       | 后缀内容               |
| `label`      | `string`    | —       | 标签文字               |

> 其余属性继承自原生 `<input>` 元素。
