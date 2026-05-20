import { Button, ToastProvider, useToast } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

function Inner() {
  const toast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button size="sm" onClick={() => toast.success('单词已添加到生词本！')}>
        Success
      </Button>
      <Button size="sm" variant="danger" onClick={() => toast.error('网络错误，请稍后重试')}>
        Error
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => toast.warning('今日学习时间不足 30 分钟')}
      >
        Warning
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.info('新版本已发布，点击查看')}>
        Info
      </Button>
    </div>
  );
}

export default function ToastBasicDemo() {
  return (
    <ToastProvider position="top-right">
      <Inner />
    </ToastProvider>
  );
}
