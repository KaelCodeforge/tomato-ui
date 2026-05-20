import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['outlined', 'elevated', 'filled'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    hoverable: { control: 'boolean' },
  },
  decorators: [
    Story => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: '英语单词卡片',
    subtitle: 'English Word Card',
    children: '这是卡片的正文内容，可以放置任意描述文字或子组件。',
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    title: 'Vocabulary',
    subtitle: '词汇量：1,234 个',
    children: '继续学习，每天进步一点点。',
    footer: (
      <Button size="sm" variant="primary">
        继续学习
      </Button>
    ),
  },
};

export const WithCover: Story = {
  args: {
    variant: 'elevated',
    cover: 'https://picsum.photos/seed/english/400/200',
    coverHeight: 180,
    title: '雅思备考课程',
    subtitle: '共 48 课时 · 已完成 12 课时',
    children: '系统化的雅思备考方案，帮助你在 3 个月内提升 1.5 分。',
    footer: (
      <>
        <Button size="sm" variant="primary">
          继续学习
        </Button>
        <Button size="sm" variant="ghost">
          查看详情
        </Button>
      </>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    hoverable: true,
    variant: 'outlined',
    title: '可悬停卡片',
    children: '鼠标悬停时会有上浮动画效果。',
  },
};

export const WithExtra: Story = {
  args: {
    title: '今日学习',
    extra: (
      <Button size="xs" variant="ghost">
        查看全部
      </Button>
    ),
    children: '今天已学习 15 个单词，完成了 3 个练习。',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 360 }}>
      {(['outlined', 'elevated', 'filled'] as const).map(variant => (
        <Card key={variant} variant={variant} title={variant} subtitle="副标题">
          这是 {variant} 变体的卡片内容。
        </Card>
      ))}
    </div>
  ),
};
