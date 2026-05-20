# Modal 对话框

在保留当前页面状态的情况下，告知用户并承载相关操作。

## 基础用法

<ClientOnly>
  <ReactDemo name="ModalBasic">

```tsx
import { useState } from 'react';
import { Modal, Button } from 'tomato-ui';

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开对话框</Button>
      <Modal
        open={open}
        title="基础对话框"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setOpen(false)}>确认</Button>
          </>
        }
      >
        <p>这是对话框的内容区域，可以放置任意内容。</p>
      </Modal>
    </>
  );
}
```

  </ReactDemo>
</ClientOnly>

## 表单对话框

在 Modal 内嵌入表单，是最常见的使用场景之一。

<ClientOnly>
  <ReactDemo name="ModalForm">

```tsx
import { useState } from 'react';
import { Modal, Button, Input } from 'tomato-ui';

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = () => {
    console.log('提交：', name);
    setOpen(false);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>新建用户</Button>
      <Modal
        open={open}
        title="新建用户"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSubmit}>创建</Button>
          </>
        }
      >
        <Input
          label="用户名"
          placeholder="请输入用户名"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </Modal>
    </>
  );
}
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性           | 类型               | 默认值  | 说明             |
| -------------- | ------------------ | ------- | ---------------- |
| `open`         | `boolean`          | `false` | 是否显示         |
| `title`        | `string`           | —       | 标题             |
| `onClose`      | `() => void`       | —       | 关闭回调         |
| `footer`       | `ReactNode`        | —       | 底部操作区       |
| `width`        | `number \| string` | `520`   | 对话框宽度       |
| `maskClosable` | `boolean`          | `true`  | 点击遮罩是否关闭 |
