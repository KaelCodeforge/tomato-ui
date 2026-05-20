import { useState } from 'react';
import { Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ButtonLoadingDemo() {
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => setLoading(false), 1500);
        }}
      >
        {loading ? '提交中...' : '点击触发 Loading'}
      </Button>
      <Button loading variant="secondary">
        Secondary Loading
      </Button>
      <Button loading variant="ghost">
        Ghost Loading
      </Button>
    </div>
  );
}
