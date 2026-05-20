import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

// 辅助：渲染带 ToastProvider 的测试组件
const renderWithProvider = (
  ui: React.ReactNode,
  position?: React.ComponentProps<typeof ToastProvider>['position'],
) => {
  return render(<ToastProvider position={position}>{ui}</ToastProvider>);
};

// 辅助：触发 toast 的按钮组件
const ToastTrigger = ({
  type = 'show',
  message = '测试消息',
}: {
  type?: string;
  message?: string;
}) => {
  const toast = useToast();
  const handlers: Record<string, () => void> = {
    show: () => toast.show(message),
    success: () => toast.success(message),
    error: () => toast.error(message),
    warning: () => toast.warning(message),
    info: () => toast.info(message),
    dismissAll: () => toast.dismissAll(),
  };
  return <button onClick={handlers[type] ?? handlers.show}>{type}</button>;
};

describe('ToastProvider & useToast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      vi.runAllTimers();
    });
    vi.useRealTimers();
  });

  it('show 显示 toast 消息', () => {
    renderWithProvider(<ToastTrigger type="show" message="Hello" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show' }));
    });
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('success 显示成功 toast', () => {
    renderWithProvider(<ToastTrigger type="success" message="操作成功" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'success' }));
    });
    expect(screen.getByText('操作成功')).toBeInTheDocument();
  });

  it('error 显示错误 toast', () => {
    renderWithProvider(<ToastTrigger type="error" message="发生错误" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'error' }));
    });
    expect(screen.getByText('发生错误')).toBeInTheDocument();
  });

  it('warning 显示警告 toast', () => {
    renderWithProvider(<ToastTrigger type="warning" message="注意事项" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'warning' }));
    });
    expect(screen.getByText('注意事项')).toBeInTheDocument();
  });

  it('info 显示信息 toast', () => {
    renderWithProvider(<ToastTrigger type="info" message="提示信息" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'info' }));
    });
    expect(screen.getByText('提示信息')).toBeInTheDocument();
  });

  it('点击关闭按钮手动关闭 toast', () => {
    renderWithProvider(<ToastTrigger type="show" message="可关闭" />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show' }));
    });
    expect(screen.getByText('可关闭')).toBeInTheDocument();
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: '关闭' }));
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByText('可关闭')).not.toBeInTheDocument();
  });

  it('dismissAll 清除所有 toast', () => {
    renderWithProvider(
      <>
        <ToastTrigger type="show" message="消息1" />
        <ToastTrigger type="dismissAll" />
      </>,
    );
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show' }));
    });
    expect(screen.getByText('消息1')).toBeInTheDocument();
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'dismissAll' }));
    });
    expect(screen.queryByText('消息1')).not.toBeInTheDocument();
  });

  it('duration=0 时不自动消失', () => {
    const Trigger = () => {
      const toast = useToast();
      return <button onClick={() => toast.show('永久消息', { duration: 0 })}>show</button>;
    };
    renderWithProvider(<Trigger />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show' }));
    });
    expect(screen.getByText('永久消息')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(screen.getByText('永久消息')).toBeInTheDocument();
  });

  it('超过 maxCount 时移除最旧的 toast', () => {
    const Trigger = () => {
      const toast = useToast();
      return (
        <button
          onClick={() => {
            for (let i = 1; i <= 4; i++) {
              toast.show(`消息${i}`, { duration: 0 });
            }
          }}
        >
          show-many
        </button>
      );
    };
    render(
      <ToastProvider maxCount={3}>
        <Trigger />
      </ToastProvider>,
    );
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show-many' }));
    });
    expect(screen.queryByText('消息1')).not.toBeInTheDocument();
    expect(screen.getByText('消息2')).toBeInTheDocument();
    expect(screen.getByText('消息3')).toBeInTheDocument();
    expect(screen.getByText('消息4')).toBeInTheDocument();
  });

  it('在 ToastProvider 外使用 useToast 抛出错误', () => {
    const BadComponent = () => {
      useToast();
      return null;
    };
    expect(() => render(<BadComponent />)).toThrow('useToast must be used within <ToastProvider>');
  });

  it('show 返回 toast id', () => {
    let id = '';
    const Trigger = () => {
      const toast = useToast();
      return (
        <button
          onClick={() => {
            id = toast.show('带 id 的消息');
          }}
        >
          show
        </button>
      );
    };
    renderWithProvider(<Trigger />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'show' }));
    });
    expect(id).toMatch(/^toast-\d+$/);
  });
});

// 单独测试 waitFor 场景（不使用 fake timers）
describe('ToastProvider — 真实计时器场景', () => {
  it('toast 在 duration 后自动消失', async () => {
    const Trigger = () => {
      const toast = useToast();
      return <button onClick={() => toast.show('短暂消息', { duration: 100 })}>show</button>;
    };
    renderWithProvider(<Trigger />);
    fireEvent.click(screen.getByRole('button', { name: 'show' }));
    expect(screen.getByText('短暂消息')).toBeInTheDocument();
    // 等待动画 + 计时器
    await waitFor(
      () => {
        expect(screen.queryByText('短暂消息')).not.toBeInTheDocument();
      },
      { timeout: 1000 },
    );
  });
});
