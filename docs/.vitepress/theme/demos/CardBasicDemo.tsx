import { Card } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function CardBasicDemo() {
  return (
    <Card title="今日单词" subtitle="已学 15 / 30 个" style={{ maxWidth: 360 }}>
      继续加油，完成今日目标！每天进步一点点。
    </Card>
  );
}
