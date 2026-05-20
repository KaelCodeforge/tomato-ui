# Spin 加载中

用于页面和区块的加载中状态。

## 基础用法

<ClientOnly>
  <ReactDemo name="SpinBasic">

```tsx
import { Spin } from 'tomato-ui';

export default function Demo() {
  return <Spin />;
}
```

  </ReactDemo>
</ClientOnly>

## 遮罩层

将 `Spin` 包裹在内容外层，并设置 `overlay` 属性，可在内容上方显示加载遮罩。

<ClientOnly>
  <ReactDemo name="SpinOverlay">

```tsx
import { useState } from 'react';
import { Spin, Button } from 'tomato-ui';

export default function Demo() {
  const [loading, setLoading] = useState(false);

  const handleLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div>
      <Button onClick={handleLoad} style={{ marginBottom: 12 }}>
        模拟加载
      </Button>
      <Spin overlay spinning={loading}>
        <div style={{ padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
          <p>这里是被遮罩的内容区域</p>
          <p>加载完成后遮罩消失</p>
        </div>
      </Spin>
    </div>
  );
}
```

  </ReactDemo>
</ClientOnly>

## API

### Props

| 属性       | 类型                   | 默认值  | 说明                   |
| ---------- | ---------------------- | ------- | ---------------------- |
| `spinning` | `boolean`              | `true`  | 是否显示加载状态       |
| `overlay`  | `boolean`              | `false` | 是否以遮罩层覆盖子内容 |
| `size`     | `'sm' \| 'md' \| 'lg'` | `'md'`  | 尺寸                   |
