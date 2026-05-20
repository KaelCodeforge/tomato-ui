import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('渲染默认按钮', () => {
    render(<Button>点击我</Button>);
    expect(screen.getByRole('button', { name: '点击我' })).toBeInTheDocument();
  });

  it('支持所有 variant', () => {
    const variants = ['primary', 'secondary', 'ghost', 'link', 'danger', 'danger-ghost'] as const;
    variants.forEach(variant => {
      const { unmount } = render(<Button variant={variant}>{variant}</Button>);
      expect(screen.getByRole('button', { name: variant })).toBeInTheDocument();
      unmount();
    });
  });

  it('支持所有 size', () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
    sizes.forEach(size => {
      const { unmount } = render(<Button size={size}>{size}</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
      unmount();
    });
  });

  it('disabled 时不可点击', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        禁用
      </Button>,
    );
    const btn = screen.getByRole('button', { name: '禁用' });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('loading 时显示 spinner 并禁用', () => {
    render(<Button loading>加载中</Button>);
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    // spinner svg 存在
    expect(btn.querySelector('svg')).toBeInTheDocument();
  });

  it('loading 时隐藏 leftIcon，显示 spinner', () => {
    const leftIcon = <span data-testid="left-icon">L</span>;
    render(
      <Button loading leftIcon={leftIcon}>
        文字
      </Button>,
    );
    expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument();
  });

  it('fullWidth 时有 full-width class', () => {
    render(<Button fullWidth>全宽</Button>);
    const btn = screen.getByRole('button');
    expect(btn.className).toMatch(/full-width/);
  });

  it('iconOnly 时不渲染文字', () => {
    render(<Button iconOnly>隐藏文字</Button>);
    expect(screen.queryByText('隐藏文字')).not.toBeInTheDocument();
  });

  it('渲染 leftIcon 和 rightIcon', () => {
    render(
      <Button
        leftIcon={<span data-testid="left">L</span>}
        rightIcon={<span data-testid="right">R</span>}
      >
        内容
      </Button>,
    );
    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
  });

  it('点击时触发 onClick', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>点击</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('支持 as 属性渲染为 a 标签', () => {
    render(
      <Button as="a" href="https://example.com">
        链接
      </Button>,
    );
    expect(screen.getByRole('link', { name: '链接' })).toBeInTheDocument();
  });

  it('支持自定义 className', () => {
    render(<Button className="my-btn">自定义</Button>);
    expect(screen.getByRole('button')).toHaveClass('my-btn');
  });

  it('支持 ref 转发', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>ref</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
