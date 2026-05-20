# Input 输入框

用于接收用户文本输入的表单控件。

## 基础用法

```tsx
import { Input } from '@english-platform/ui';

<Input placeholder="请输入内容..." />
<Input label="用户名" helper="3-20 个字符" />
<Input label="邮箱" required type="email" />
```

## 错误状态

```tsx
<Input label="密码" type="password" error="密码长度不能少于 8 位" value="123" />
```

## 前缀/后缀

```tsx
import SearchIcon from '~icons/lucide/search';
import XIcon from '~icons/lucide/x';

<Input
  prefix={<SearchIcon width={16} height={16} />}
  suffix={<XIcon width={16} height={16} />}
  suffixClickable
  onSuffixClick={() => setValue('')}
  placeholder="搜索单词..."
/>;
```

## API

| 属性              | 类型                   | 默认值  | 说明           |
| ----------------- | ---------------------- | ------- | -------------- |
| `size`            | `'sm' \| 'md' \| 'lg'` | `'md'`  | 尺寸           |
| `label`           | `string`               | —       | 标签文字       |
| `required`        | `boolean`              | `false` | 是否必填       |
| `error`           | `string`               | —       | 错误信息       |
| `helper`          | `string`               | —       | 辅助说明       |
| `prefix`          | `ReactNode`            | —       | 前缀内容       |
| `suffix`          | `ReactNode`            | —       | 后缀内容       |
| `suffixClickable` | `boolean`              | `false` | 后缀是否可点击 |
| `onSuffixClick`   | `() => void`           | —       | 后缀点击回调   |

支持所有原生 `<input>` 属性（`type`、`value`、`onChange`、`disabled` 等）。
