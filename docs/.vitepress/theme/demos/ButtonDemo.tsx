import React, { useState } from 'react';
import { Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ButtonDemo() {
  const [loading, setLoading] = useState(false);

  const handleLoadingClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 变体 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          变体（variant）
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="danger-ghost">Danger Ghost</Button>
        </div>
      </div>

      {/* 尺寸 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          尺寸（size）
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <Button size="xs">XS</Button>
          <Button size="sm">SM</Button>
          <Button size="md">MD</Button>
          <Button size="lg">LG</Button>
          <Button size="xl">XL</Button>
        </div>
      </div>

      {/* 状态 */}
      <div>
        <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>状态</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button loading={loading} onClick={handleLoadingClick}>
            {loading ? '提交中...' : '点击触发 Loading'}
          </Button>
          <Button disabled>Disabled</Button>
          <Button
            leftIcon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            }
          >
            带图标
          </Button>
          <Button fullWidth variant="secondary" style={{ maxWidth: 200 }}>
            Full Width
          </Button>
        </div>
      </div>
    </div>
  );
}
