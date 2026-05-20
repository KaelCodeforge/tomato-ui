import React from 'react';
import { Card, Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function CardDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* 变体 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          变体（variant）
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
          <Card variant="outlined" title="Outlined" style={{ width: 200 }}>
            边框卡片（默认）
          </Card>
          <Card variant="elevated" title="Elevated" style={{ width: 200 }}>
            阴影卡片
          </Card>
          <Card variant="filled" title="Filled" style={{ width: 200 }}>
            填充卡片
          </Card>
        </div>
      </div>

      {/* 完整示例 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          完整示例（带标题、副标题、操作区、底部）
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
          <Card
            variant="outlined"
            title="今日单词"
            subtitle="已学 15 / 30 个"
            extra={
              <Button size="xs" variant="ghost">
                查看全部
              </Button>
            }
            style={{ width: 260 }}
          >
            继续加油，完成今日目标！每天进步一点点。
          </Card>
          <Card
            variant="elevated"
            title="雅思备考课程"
            subtitle="共 48 课时 · 已完成 12 课时"
            hoverable
            footer={
              <div style={{ display: 'flex', gap: 8 }}>
                <Button size="sm">继续学习</Button>
                <Button size="sm" variant="ghost">
                  查看详情
                </Button>
              </div>
            }
            style={{ width: 260 }}
          >
            系统化的雅思备考方案，帮助你在 3 个月内提升 1.5 分。
          </Card>
        </div>
      </div>

      {/* 悬停效果 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          悬停效果（hoverable）
        </p>
        <Card hoverable title="鼠标悬停查看效果" style={{ width: 260 }}>
          悬停时有上浮动画和阴影加深效果。
        </Card>
      </div>
    </div>
  );
}
