import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from './Input';

describe('Input', () => {
  it('渲染基础输入框', () => {
    render(<Input placeholder="请输入" />);
    expect(screen.getByPlaceholderText('请输入')).toBeInTheDocument();
  });

  it('渲染 label 并关联 input', () => {
    render(<Input label="用户名" />);
    const label = screen.getByText('用户名');
    const input = screen.getByRole('textbox');
    expect(label).toBeInTheDocument();
    expect(input).toBeInTheDocument();
    // label 的 htmlFor 应与 input 的 id 一致
    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
  });

  it('required 时显示星号', () => {
    render(<Input label="邮箱" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('error 时显示错误信息并设置 aria-invalid', () => {
    render(<Input error="格式不正确" />);
    expect(screen.getByRole('alert')).toHaveTextContent('格式不正确');
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('helper 文字正常显示', () => {
    render(<Input helper="最多 20 个字符" />);
    expect(screen.getByText('最多 20 个字符')).toBeInTheDocument();
  });

  it('error 存在时不显示 helper', () => {
    render(<Input error="有错误" helper="辅助文字" />);
    expect(screen.queryByText('辅助文字')).not.toBeInTheDocument();
  });

  it('disabled 时输入框不可用', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('支持 prefix 和 suffix', () => {
    render(
      <Input
        prefix={<span data-testid="prefix">@</span>}
        suffix={<span data-testid="suffix">✓</span>}
      />,
    );
    expect(screen.getByTestId('prefix')).toBeInTheDocument();
    expect(screen.getByTestId('suffix')).toBeInTheDocument();
  });

  it('suffixClickable 时 suffix 渲染为 button', () => {
    const onSuffixClick = vi.fn();
    render(<Input suffix={<span>✕</span>} suffixClickable onSuffixClick={onSuffixClick} />);
    const btn = screen.getByRole('button', { name: '清除' });
    fireEvent.click(btn);
    expect(onSuffixClick).toHaveBeenCalledTimes(1);
  });

  it('支持所有 size', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    sizes.forEach(size => {
      const { unmount } = render(<Input size={size} />);
      expect(screen.getByRole('textbox')).toBeInTheDocument();
      unmount();
    });
  });

  it('onChange 正常触发', () => {
    const onChange = vi.fn();
    render(<Input onChange={onChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hello' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('支持 ref 转发', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('支持自定义 id', () => {
    render(<Input id="my-input" label="自定义 ID" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'my-input');
    expect(screen.getByText('自定义 ID').getAttribute('for')).toBe('my-input');
  });
});
