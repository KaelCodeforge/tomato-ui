import { useState } from 'react';
import { Modal, Button, Input } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ModalFormDemo() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOk = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        添加单词
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="添加单词"
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button variant="primary" loading={loading} onClick={handleOk}>
              保存
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input label="单词" placeholder="输入英文单词..." required />
          <Input label="释义" placeholder="输入中文释义..." />
          <Input label="例句" placeholder="输入例句（可选）" />
        </div>
      </Modal>
    </>
  );
}
