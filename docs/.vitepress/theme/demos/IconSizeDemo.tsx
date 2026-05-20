import { Icon, CheckIcon } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function IconSizeDemo() {
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20 }}>
      {sizes.map(size => (
        <div key={size} style={{ textAlign: 'center' }}>
          <Icon component={CheckIcon} size={size} color="var(--ep-brand-primary)" />
          <div style={{ fontSize: 11, color: 'var(--ep-text-secondary)', marginTop: 6 }}>
            {size}
          </div>
        </div>
      ))}
    </div>
  );
}
