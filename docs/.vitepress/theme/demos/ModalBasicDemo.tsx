import { useState } from 'react';
import { Modal, Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ModalBasicDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="单词详情"
        showDefaultFooter
        okText="加入生词本"
        onOk={() => setOpen(false)}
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
    </>
  );
}
