import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';
import { Button } from '../Button';

const meta: Meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  decorators: [
    Story => (
      <ToastProvider position="top-right">
        <Story />
      </ToastProvider>
    ),
  ],
};

export default meta;

const ToastDemo = () => {
  const toast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => toast.success('单词已添加到生词本！')}>Success</Button>
      <Button variant="danger" onClick={() => toast.error('网络错误，请稍后重试')}>
        Error
      </Button>
      <Button variant="secondary" onClick={() => toast.warning('今日学习时间不足 30 分钟')}>
        Warning
      </Button>
      <Button variant="ghost" onClick={() => toast.info('新版本已发布，点击查看')}>
        Info
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.show('课程进度已保存', {
            type: 'success',
            title: '保存成功',
            duration: 6000,
          })
        }
      >
        With Title
      </Button>
      <Button variant="ghost" onClick={() => toast.dismissAll()}>
        Dismiss All
      </Button>
    </div>
  );
};

export const Default: StoryObj = {
  render: () => <ToastDemo />,
};
