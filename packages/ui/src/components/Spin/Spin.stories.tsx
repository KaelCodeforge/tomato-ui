import type { Meta, StoryObj } from '@storybook/react';
import { Spin } from './Spin';

const meta: Meta<typeof Spin> = {
  title: 'Components/Spin',
  component: Spin,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    spinning: { control: 'boolean' },
    tip: { control: 'text' },
    color: { control: 'color' },
  },
  args: { spinning: true, size: 'md' },
};

export default meta;
type Story = StoryObj<typeof Spin>;

export const Default: Story = {};

export const WithTip: Story = {
  args: { tip: '加载中，请稍候...' },
};

export const AllSizes: Story = {
  render: args => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map(size => (
        <Spin key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

export const OverlayMode: Story = {
  args: { tip: '加载中...' },
  render: args => (
    <Spin {...args}>
      <div
        style={{
          padding: 24,
          background: 'var(--ep-bg-surface)',
          border: '1px solid var(--ep-border-default)',
          borderRadius: 8,
          minHeight: 120,
        }}
      >
        <p style={{ margin: 0, color: 'var(--ep-text-primary)' }}>这是被遮罩的内容区域</p>
        <p style={{ margin: '8px 0 0', color: 'var(--ep-text-secondary)', fontSize: 14 }}>
          当 spinning=true 时，内容会被模糊并显示加载遮罩。
        </p>
      </div>
    </Spin>
  ),
};

export const NotSpinning: Story = {
  args: { spinning: false },
  render: args => (
    <Spin {...args}>
      <div
        style={{
          padding: 24,
          background: 'var(--ep-bg-surface)',
          border: '1px solid var(--ep-border-default)',
          borderRadius: 8,
        }}
      >
        内容正常显示（spinning=false）
      </div>
    </Spin>
  ),
};
