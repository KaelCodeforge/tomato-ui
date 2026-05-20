import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const ModalDemo = (props: Partial<React.ComponentProps<typeof Modal>>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal open={open} onClose={() => setOpen(false)} {...props} />
    </>
  );
};

export const Default: Story = {
  render: () => (
    <ModalDemo title="确认操作" showDefaultFooter onOk={() => alert('已确认')}>
      <p style={{ margin: 0 }}>你确定要执行此操作吗？此操作不可撤销。</p>
    </ModalDemo>
  ),
};

export const WithContent: Story = {
  render: () => (
    <ModalDemo title="单词详情" size="md" showDefaultFooter okText="加入生词本">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--ep-text-primary)' }}>
            ephemeral
          </div>
          <div style={{ color: 'var(--ep-text-secondary)', fontSize: 14 }}>
            /ɪˈfem.ər.əl/ · adj.
          </div>
        </div>
        <div style={{ color: 'var(--ep-text-primary)' }}>短暂的；瞬息的</div>
        <div
          style={{
            background: 'var(--ep-bg-hover)',
            borderRadius: 8,
            padding: '12px 16px',
            fontSize: 14,
            color: 'var(--ep-text-secondary)',
          }}
        >
          "The ephemeral beauty of cherry blossoms makes them all the more precious."
        </div>
      </div>
    </ModalDemo>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map(size => (
        <ModalDemo key={size} title={`Size: ${size}`} size={size} showDefaultFooter>
          <p style={{ margin: 0 }}>这是 {size} 尺寸的弹窗内容。</p>
        </ModalDemo>
      ))}
    </div>
  ),
};

export const NoFooter: Story = {
  render: () => (
    <ModalDemo title="纯内容弹窗" footer={null}>
      <p style={{ margin: 0 }}>这个弹窗没有底部操作区，点击遮罩或右上角关闭。</p>
    </ModalDemo>
  ),
};
