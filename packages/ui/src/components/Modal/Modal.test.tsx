import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Modal } from './Modal';

// 辅助：受控 Modal 包装
const ControlledModal = (props: Partial<React.ComponentProps<typeof Modal>>) => {
  const [open, setOpen] = useState(true);
  return <Modal open={open} onClose={() => setOpen(false)} {...props} />;
};

describe('Modal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
  });

  it('open=true 时渲染内容', () => {
    render(
      <ControlledModal title="测试弹窗">
        <p>弹窗内容</p>
      </ControlledModal>,
    );
    expect(screen.getByText('弹窗内容')).toBeInTheDocument();
  });

  it('open=false 时不渲染', () => {
    render(
      <Modal open={false} onClose={vi.fn()}>
        <p>不可见</p>
      </Modal>,
    );
    expect(screen.queryByText('不可见')).not.toBeInTheDocument();
  });

  it('渲染 title', () => {
    render(<ControlledModal title="弹窗标题" />);
    expect(screen.getByText('弹窗标题')).toBeInTheDocument();
  });

  it('closable=true 时显示关闭按钮', () => {
    render(<ControlledModal title="标题" closable />);
    expect(screen.getByRole('button', { name: '关闭' })).toBeInTheDocument();
  });

  it('closable=false 时不显示关闭按钮', () => {
    render(<ControlledModal title="标题" closable={false} />);
    expect(screen.queryByRole('button', { name: '关闭' })).not.toBeInTheDocument();
  });

  it('点击关闭按钮触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="标题" closable />);
    fireEvent.click(screen.getByRole('button', { name: '关闭' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('maskClosable=true 时点击遮罩触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} maskClosable title="标题" />);
    const backdrop = screen.getByRole('dialog');
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('maskClosable=false 时点击遮罩不触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} maskClosable={false} title="标题" />);
    const backdrop = screen.getByRole('dialog');
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('escClosable=true 时按 Esc 触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} escClosable title="标题" />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('escClosable=false 时按 Esc 不触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} escClosable={false} title="标题" />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('showDefaultFooter 时渲染确认/取消按钮', () => {
    render(<ControlledModal title="标题" showDefaultFooter okText="确认" cancelText="取消" />);
    expect(screen.getByRole('button', { name: '确认' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '取消' })).toBeInTheDocument();
  });

  it('confirmLoading 时确认按钮显示处理中', () => {
    render(<ControlledModal title="标题" showDefaultFooter confirmLoading />);
    expect(screen.getByRole('button', { name: '处理中...' })).toBeDisabled();
  });

  it('点击取消按钮触发 onClose', () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="标题" showDefaultFooter cancelText="取消" />);
    fireEvent.click(screen.getByRole('button', { name: '取消' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('点击确认按钮触发 onOk', () => {
    const onOk = vi.fn();
    render(
      <Modal open onClose={vi.fn()} title="标题" showDefaultFooter onOk={onOk} okText="确认" />,
    );
    fireEvent.click(screen.getByRole('button', { name: '确认' }));
    expect(onOk).toHaveBeenCalledTimes(1);
  });

  it('footer=null 时不渲染底部', () => {
    render(<ControlledModal title="标题" footer={null} />);
    expect(screen.queryByRole('button', { name: '确认' })).not.toBeInTheDocument();
  });

  it('支持所有 size', () => {
    const sizes = ['sm', 'md', 'lg', 'xl', 'full'] as const;
    sizes.forEach(size => {
      const { unmount } = render(
        <Modal open onClose={vi.fn()} size={size} title={`size-${size}`} />,
      );
      expect(screen.getByText(`size-${size}`)).toBeInTheDocument();
      unmount();
    });
  });

  it('open 时 body overflow 为 hidden', () => {
    render(<Modal open onClose={vi.fn()} title="标题" />);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('关闭后 body overflow 还原', () => {
    const { rerender } = render(<Modal open onClose={vi.fn()} title="标题" />);
    rerender(<Modal open={false} onClose={vi.fn()} title="标题" />);
    act(() => {
      vi.runAllTimers();
    });
    expect(document.body.style.overflow).not.toBe('hidden');
  });
});
