import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spin } from './Spin';

describe('Spin', () => {
  it('默认渲染 spinner（无子元素）', () => {
    render(<Spin />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('spinning=false 且无子元素时不渲染', () => {
    const { container } = render(<Spin spinning={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('渲染 tip 文字', () => {
    render(<Spin tip="加载数据中..." />);
    expect(screen.getByText('加载数据中...')).toBeInTheDocument();
  });

  it('string tip 作为 aria-label', () => {
    render(<Spin tip="正在加载" />);
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', '正在加载');
  });

  it('非 string tip 时 aria-label 为默认值', () => {
    render(<Spin tip={<span>加载中</span>} />);
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', '加载中');
  });

  it('支持所有 size', () => {
    const sizes = ['sm', 'md', 'lg', 'xl'] as const;
    sizes.forEach(size => {
      const { unmount } = render(<Spin size={size} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
      unmount();
    });
  });

  it('有子元素时渲染 overlay 模式', () => {
    render(
      <Spin spinning>
        <div data-testid="content">内容</div>
      </Spin>,
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('有子元素且 spinning=false 时不渲染 overlay', () => {
    render(
      <Spin spinning={false}>
        <div data-testid="content">内容</div>
      </Spin>,
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('支持自定义 className', () => {
    render(<Spin className="my-spin" />);
    expect(screen.getByRole('status')).toHaveClass('my-spin');
  });
});
