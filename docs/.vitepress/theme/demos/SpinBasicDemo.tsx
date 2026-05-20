import { Spin } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function SpinBasicDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map(size => (
        <div key={size} style={{ textAlign: 'center' }}>
          <Spin size={size} />
          <div style={{ fontSize: 12, color: 'var(--ep-text-secondary)', marginTop: 6 }}>
            {size}
          </div>
        </div>
      ))}
    </div>
  );
}
