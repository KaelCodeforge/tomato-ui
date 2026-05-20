import React from 'react';
import { Button, ToastProvider, useToast } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

function ToastButtons() {
  const toast = useToast();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 四种类型 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          消息类型
        </p>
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
      </div>

      {/* 带标题 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>带标题</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button
            size="sm"
            onClick={() =>
              toast.show('课程进度已自动保存', {
                type: 'success',
                title: '保存成功',
                duration: 4000,
              })
            }
          >
            带标题的 Toast
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              toast.show('请检查网络连接后重试', {
                type: 'error',
                title: '请求失败',
                duration: 6000,
              })
            }
          >
            带标题的错误
          </Button>
        </div>
      </div>

      {/* 关闭 */}
      <div>
        <Button size="sm" variant="ghost" onClick={() => toast.dismissAll()}>
          关闭所有 Toast
        </Button>
      </div>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <ToastProvider position="top-right">
      <ToastButtons />
    </ToastProvider>
  );
}
