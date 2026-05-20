# Toast 消息提示

轻量级的全局消息反馈，自动消失。

## 配置 Provider

在应用根组件包裹 `ToastProvider`：

```tsx
import { ToastProvider } from '@english-platform/ui';

function App() {
  return (
    <ToastProvider position="top-right">
      <YourApp />
    </ToastProvider>
  );
}
```

## 使用 Hook

```tsx
import { useToast } from '@english-platform/ui';

function MyComponent() {
  const toast = useToast();

  return <Button onClick={() => toast.success('单词已添加到生词本！')}>添加生词</Button>;
}
```

## 消息类型

```tsx
toast.success('操作成功');
toast.error('网络错误，请重试');
toast.warning('今日学习时间不足');
toast.info('新版本已发布');
```

## 带标题

```tsx
toast.show('课程进度已保存', {
  type: 'success',
  title: '保存成功',
  duration: 6000,
});
```

## API

### ToastProvider Props

| 属性       | 类型            | 默认值        | 说明             |
| ---------- | --------------- | ------------- | ---------------- |
| `position` | `ToastPosition` | `'top-right'` | 显示位置         |
| `maxCount` | `number`        | `5`           | 最多同时显示数量 |

### useToast 返回值

| 方法                         | 说明           |
| ---------------------------- | -------------- |
| `show(message, options?)`    | 显示自定义消息 |
| `success(message, options?)` | 成功消息       |
| `error(message, options?)`   | 错误消息       |
| `warning(message, options?)` | 警告消息       |
| `info(message, options?)`    | 信息消息       |
| `dismiss(id)`                | 关闭指定消息   |
| `dismissAll()`               | 关闭所有消息   |
