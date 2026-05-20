import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';

// 用内联 SVG 模拟 unplugin-icons 产出的组件
const SearchIcon = (props: React.SVGProps<Element>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    {...(props as React.SVGProps<SVGSVGElement>)}
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const StarIcon = (props: React.SVGProps<Element>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...(props as React.SVGProps<SVGSVGElement>)}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { component: SearchIcon, size: 'md' },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
    },
    color: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {};

export const AllSizes: Story = {
  render: args => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      {(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map(size => (
        <Icon key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

export const Colored: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Icon {...args} component={StarIcon} color="var(--ep-brand-primary)" />
      <Icon {...args} component={StarIcon} color="var(--ep-status-success)" />
      <Icon {...args} component={StarIcon} color="var(--ep-status-warning)" />
      <Icon {...args} component={StarIcon} color="var(--ep-status-error)" />
    </div>
  ),
};

export const WithLabel: Story = {
  args: { label: '搜索' },
};
