import React, { useState } from 'react';
import { Modal, Button, Input } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ModalDemo() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleFormOk = () => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      setFormOpen(false);
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 基础弹窗 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          基础用法（带默认底部按钮）
        </p>
        <Button onClick={() => setBasicOpen(true)}>打开弹窗</Button>
        <Modal
          open={basicOpen}
          onClose={() => setBasicOpen(false)}
          title="单词详情"
          showDefaultFooter
          okText="加入生词本"
          onOk={() => setBasicOpen(false)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>ephemeral</div>
              <div style={{ color: 'var(--ep-text-secondary)', fontSize: 14 }}>
                /ɪˈfem.ər.əl/ · adj.
              </div>
            </div>
            <div>短暂的；瞬息的；朝生暮死的</div>
            <div
              style={{
                background: 'var(--ep-bg-hover)',
                borderRadius: 8,
                padding: '12px 16px',
                fontSize: 14,
                color: 'var(--ep-text-secondary)',
                fontStyle: 'italic',
              }}
            >
              "The ephemeral beauty of cherry blossoms makes them all the more precious."
            </div>
          </div>
        </Modal>
      </div>

      {/* 表单弹窗 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          表单弹窗（自定义底部 + confirmLoading）
        </p>
        <Button variant="secondary" onClick={() => setFormOpen(true)}>
          添加单词
        </Button>
        <Modal
          open={formOpen}
          onClose={() => setFormOpen(false)}
          title="添加单词"
          footer={
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setFormOpen(false)}>
                取消
              </Button>
              <Button variant="primary" loading={confirmLoading} onClick={handleFormOk}>
                保存
              </Button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input label="单词" placeholder="输入英文单词..." required />
            <Input label="释义" placeholder="输入中文释义..." />
          </div>
        </Modal>
      </div>
    </div>
  );
}
