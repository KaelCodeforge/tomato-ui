# Toast 轻提示

轻量级的全局消息提示，不打断用户操作。

## 基础用法

调用 `toast()` 函数即可弹出提示，支持 `success`、`error`、`warning`、`info` 四种类型。

<ClientOnly>
  <ReactDemo name="ToastBasic">

```tsx
import { toast, Button } from 'tomato-ui';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button onClick={() => toast.success('操作成功！')}>Success</Button>
      <Button variant="danger" onClick={() => toast.error('操作失败！')}>
        Error
      </Button>
      <Button variant="secondary" onClick={() => toast.warning('请注意！')}>
        Warning
      </Button>
      <Button variant="ghost" onClick={() => toast.info('这是一条提示')}>
        Info
      </Button>
    </div>
  );
}
```

  </ReactDemo>
</ClientOnly>

## 带标题

通过传入对象参数，可以同时设置 `title` 和 `description`，展示更丰富的信息。

<ClientOnly>
  <ReactDemo name="ToastTitle">

```tsx
<Button
  onClick={() =>
    toast.success({
      title: '上传成功',
      description: '文件已成功上传到服务器',
    })
  }
>
  带标题的提示
</Button>
```

  </ReactDemo>
</ClientOnly>

## API

### 方法

| 方法              | 说明     |
| ----------------- | -------- |
| `toast.success()` | 成功提示 |
| `toast.error()`   | 错误提示 |
| `toast.warning()` | 警告提示 |
| `toast.info()`    | 信息提示 |

### 参数

每个方法接受 `string` 或以下对象：

| 属性          | 类型     | 说明                      |
| ------------- | -------- | ------------------------- |
| `title`       | `string` | 标题                      |
| `description` | `string` | 描述内容                  |
| `duration`    | `number` | 显示时长（ms），默认 3000 |
