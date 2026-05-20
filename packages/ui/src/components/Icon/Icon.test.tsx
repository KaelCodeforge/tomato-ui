import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';

// 测试用 SVG 组件
const TestIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg data-testid="test-svg" viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="10" />
  </svg>
);

describe('Icon', () => {
  it('渲染 SVG 组件', () => {
    render(<Icon component={TestIcon} />);
    expect(screen.getByTestId('test-svg')).toBeInTheDocument();
  });

  it('默认为装饰性图标（aria-hidden=true）', () => {
    render(<Icon component={TestIcon} />);
    expect(screen.getByTestId('test-svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('有 label 时设置 aria-label 和 role=img', () => {
    render(<Icon component={TestIcon} label="搜索" />);
    const svg = screen.getByRole('img', { name: '搜索' });
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-label', '搜索');
  });

  it('支持预设 size', () => {
    const sizeMap: Record<string, string> = {
      xs: '0.75rem',
      sm: '1rem',
      md: '1.25rem',
      lg: '1.5rem',
      xl: '2rem',
      '2xl': '2.5rem',
    };
    Object.entries(sizeMap).forEach(([size, expected]) => {
      const { unmount } = render(<Icon component={TestIcon} size={size as 'md'} />);
      const svg = screen.getByTestId('test-svg');
      expect(svg).toHaveStyle({ width: expected, height: expected });
      unmount();
    });
  });

  it('支持数字 size（px）', () => {
    render(<Icon component={TestIcon} size={32} />);
    expect(screen.getByTestId('test-svg')).toHaveStyle({ width: '32px', height: '32px' });
  });

  it('支持自定义 color', () => {
    render(<Icon component={TestIcon} color="red" />);
    // jsdom 会将颜色名转换为 rgb，使用 rgb 格式断言
    expect(screen.getByTestId('test-svg')).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  });

  it('支持自定义 className', () => {
    render(<Icon component={TestIcon} className="my-icon" />);
    expect(screen.getByTestId('test-svg')).toHaveClass('my-icon');
  });

  it('focusable 属性为 false', () => {
    render(<Icon component={TestIcon} />);
    expect(screen.getByTestId('test-svg')).toHaveAttribute('focusable', 'false');
  });
});
