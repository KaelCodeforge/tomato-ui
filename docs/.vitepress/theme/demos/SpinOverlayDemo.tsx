import { useState } from 'react';
import { Spin, Button, Card } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function SpinOverlayDemo() {
  const [spinning, setSpinning] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => {
          setSpinning(true);
          setTimeout(() => setSpinning(false), 2000);
        }}
      >
        触发 2 秒加载遮罩
      </Button>
      <Spin spinning={spinning} tip="加载中...">
        <Card variant="outlined" style={{ width: 300 }}>
          <p style={{ margin: 0 }}>这是被 Spin 包裹的内容区域。</p>
          <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--ep-text-secondary)' }}>
            点击上方按钮触发加载遮罩效果。
          </p>
        </Card>
      </Spin>
    </div>
  );
}
