# Modal 弹窗

需要用户确认或填写信息的对话框。

## 基础用法

```tsx
import { Modal } from '@english-platform/ui';
import { useState } from 'react';

function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="确认删除"
        showDefaultFooter
        onOk={() => {
          handleDelete();
          setOpen(false);
        }}
      >
        确定要删除这个单词本吗？此操作不可撤销。
      </Modal>
    </>
  );
}
```

## 自定义底部

```tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="添加单词"
  footer={
    <>
      <Button variant="secondary" onClick={() => setOpen(false)}>
        取消
      </Button>
      <Button variant="primary" loading={saving} onClick={handleSave}>
        保存
      </Button>
    </>
  }
>
  <Input label="单词" placeholder="输入英文单词..." />
</Modal>
```

## 无底部

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="单词详情" footer={null}>
  ...
</Modal>
```

## API

| 属性                | 类型                                     | 默认值   | 说明                      |
| ------------------- | ---------------------------------------- | -------- | ------------------------- |
| `open`              | `boolean`                                | —        | 是否显示（受控）          |
| `onClose`           | `() => void`                             | —        | 关闭回调                  |
| `title`             | `ReactNode`                              | —        | 标题                      |
| `size`              | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'`   | 尺寸                      |
| `closable`          | `boolean`                                | `true`   | 显示关闭按钮              |
| `maskClosable`      | `boolean`                                | `true`   | 点击遮罩关闭              |
| `escClosable`       | `boolean`                                | `true`   | Esc 键关闭                |
| `footer`            | `ReactNode`                              | —        | 自定义底部（`null` 隐藏） |
| `showDefaultFooter` | `boolean`                                | `false`  | 显示默认确认/取消按钮     |
| `okText`            | `string`                                 | `'确认'` | 确认按钮文字              |
| `cancelText`        | `string`                                 | `'取消'` | 取消按钮文字              |
| `onOk`              | `() => void`                             | —        | 确认回调                  |
| `confirmLoading`    | `boolean`                                | `false`  | 确认按钮 loading          |
