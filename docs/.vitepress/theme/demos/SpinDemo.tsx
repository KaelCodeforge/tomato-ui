import React, { useState } from 'react';
import { Spin, Button, Card } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function SpinDemo() {
  const [spinning, setSpinning] = useState(false);

  const triggerSpin = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* 独立 Spinner */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          尺寸（size）
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <Spin size="sm" />
            <div style={{ fontSize: 12, color: 'var(--ep-text-secondary)', marginTop: 4 }}>sm</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Spin size="md" />
            <div style={{ fontSize: 12, color: 'var(--ep-text-secondary)', marginTop: 4 }}>md</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Spin size="lg" />
            <div style={{ fontSize: 12, color: 'var(--ep-text-secondary)', marginTop: 4 }}>lg</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Spin size="xl" />
            <div style={{ fontSize: 12, color: 'var(--ep-text-secondary)', marginTop: 4 }}>xl</div>
          </div>
        </div>
      </div>

      {/* 带提示文字 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          带提示文字（tip）
        </p>
        <Spin size="md" tip="加载中，请稍候..." />
      </div>

      {/* Overlay 模式 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          包裹内容（overlay 模式）
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
          <Button size="sm" variant="secondary" onClick={triggerSpin}>
            触发 2 秒加载遮罩
          </Button>
          <Spin spinning={spinning} tip="加载中...">
            <Card variant="outlined" style={{ width: 280 }}>
              <p style={{ margin: 0 }}>这是被 Spin 包裹的内容区域。</p>
              <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--ep-text-secondary)' }}>
                点击上方按钮触发加载遮罩效果。
              </p>
            </Card>
          </Spin>
        </div>
      </div>
    </div>
  );
}
