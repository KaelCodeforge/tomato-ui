import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('渲染基础卡片', () => {
    render(<Card>卡片内容</Card>);
    expect(screen.getByText('卡片内容')).toBeInTheDocument();
  });

  it('渲染 title 和 subtitle', () => {
    render(
      <Card title="标题" subtitle="副标题">
        内容
      </Card>,
    );
    expect(screen.getByText('标题')).toBeInTheDocument();
    expect(screen.getByText('副标题')).toBeInTheDocument();
  });

  it('渲染 extra 区域', () => {
    render(
      <Card title="标题" extra={<button>操作</button>}>
        内容
      </Card>,
    );
    expect(screen.getByRole('button', { name: '操作' })).toBeInTheDocument();
  });

  it('渲染 footer', () => {
    render(<Card footer={<span>底部</span>}>内容</Card>);
    expect(screen.getByText('底部')).toBeInTheDocument();
  });

  it('渲染字符串 cover 为 img', () => {
    const { container } = render(<Card cover="https://example.com/img.png">内容</Card>);
    // alt="" 使 img 变为 presentation role，用 querySelector 查找
    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/img.png');
  });

  it('渲染自定义节点 cover', () => {
    render(<Card cover={<div data-testid="custom-cover" />}>内容</Card>);
    expect(screen.getByTestId('custom-cover')).toBeInTheDocument();
  });

  it('支持所有 variant', () => {
    const variants = ['outlined', 'elevated', 'filled'] as const;
    variants.forEach(variant => {
      const { container, unmount } = render(<Card variant={variant}>内容</Card>);
      expect(container.firstChild).toBeInTheDocument();
      unmount();
    });
  });

  it('支持所有 padding', () => {
    const paddings = ['none', 'sm', 'md', 'lg'] as const;
    paddings.forEach(padding => {
      const { container, unmount } = render(<Card padding={padding}>内容</Card>);
      expect(container.firstChild).toBeInTheDocument();
      unmount();
    });
  });

  it('hoverable 时有 hoverable class', () => {
    const { container } = render(<Card hoverable>内容</Card>);
    expect((container.firstChild as HTMLElement).className).toMatch(/hoverable/);
  });

  it('无 title/subtitle/extra 时不渲染 header', () => {
    const { container } = render(<Card>仅内容</Card>);
    // header 区域不存在
    expect(container.querySelector('h3')).not.toBeInTheDocument();
  });

  it('支持自定义 className', () => {
    const { container } = render(<Card className="my-card">内容</Card>);
    expect(container.firstChild as HTMLElement).toHaveClass('my-card');
  });

  it('无 children 时不渲染 body', () => {
    const { container } = render(<Card title="只有标题" />);
    // body div 不存在（children 为 undefined）
    expect(container.querySelector('[class*="body"]')).not.toBeInTheDocument();
  });
});
