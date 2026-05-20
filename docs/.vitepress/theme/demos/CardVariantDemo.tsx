import { Card } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function CardVariantDemo() {
  return (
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
  );
}
