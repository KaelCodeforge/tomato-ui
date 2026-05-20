import { Card, Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function CardHoverableDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
      <Card
        variant="elevated"
        hoverable
        title="雅思备考课程"
        subtitle="共 48 课时 · 已完成 12 课时"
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
      <Card
        variant="outlined"
        hoverable
        title="每日单词"
        subtitle="今日新增 12 个"
        style={{ width: 260 }}
      >
        坚持每天学习，积累词汇量。
      </Card>
    </div>
  );
}
