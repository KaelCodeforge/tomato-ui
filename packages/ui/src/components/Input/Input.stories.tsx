import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: '请输入内容...' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  decorators: [
    Story => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithLabel: Story = {
  args: { label: '用户名', helper: '请输入 3-20 个字符' },
};

export const Required: Story = {
  args: { label: '邮箱地址', required: true, type: 'email' },
};

export const WithError: Story = {
  args: { label: '密码', error: '密码长度不能少于 8 位', type: 'password', value: '123' },
};

export const WithPrefix: Story = {
  args: { prefix: <SearchIcon />, placeholder: '搜索单词...' },
};

export const WithSuffix: Story = {
  args: {
    label: '搜索',
    prefix: <SearchIcon />,
    suffix: <CloseIcon />,
    suffixClickable: true,
    defaultValue: '英语学习',
  },
};

export const Disabled: Story = {
  args: { label: '账号', disabled: true, value: 'user@example.com' },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium (default)" />
      <Input size="lg" placeholder="Large" />
    </div>
  ),
};
