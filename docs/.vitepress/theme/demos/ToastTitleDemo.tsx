import { Button, ToastProvider, useToast } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

function Inner() {
  const toast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button
        size="sm"
        onClick={() =>
          toast.show('课程进度已自动保存', { type: 'success', title: '保存成功', duration: 4000 })
        }
      >
        带标题的成功
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() =>
          toast.show('请检查网络连接后重试', { type: 'error', title: '请求失败', duration: 6000 })
        }
      >
        带标题的错误
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.dismissAll()}>
        关闭所有
      </Button>
    </div>
  );
}

export default function ToastTitleDemo() {
  return (
    <ToastProvider position="top-right">
      <Inner />
    </ToastProvider>
  );
}
