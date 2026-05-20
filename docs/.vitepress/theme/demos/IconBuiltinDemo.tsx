import {
  CloseIcon,
  CheckIcon,
  CircleXIcon,
  TriangleAlertIcon,
  CircleInfoIcon,
  SpinnerIcon,
} from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

const icons = [
  { name: 'CloseIcon', component: CloseIcon, color: 'var(--ep-text-primary)' },
  { name: 'CheckIcon', component: CheckIcon, color: 'var(--ep-color-success-600)' },
  { name: 'CircleXIcon', component: CircleXIcon, color: 'var(--ep-color-error-600)' },
  { name: 'TriangleAlertIcon', component: TriangleAlertIcon, color: 'var(--ep-color-warning-600)' },
  { name: 'CircleInfoIcon', component: CircleInfoIcon, color: 'var(--ep-color-info-600)' },
  { name: 'SpinnerIcon', component: SpinnerIcon, color: 'var(--ep-brand-primary)' },
] as const;

export default function IconBuiltinDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {icons.map(({ name, component: Comp, color }) => (
        <div
          key={name}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
        >
          <span style={{ color, display: 'flex' }}>
            <Comp width={24} height={24} />
          </span>
          <code style={{ fontSize: 12, color: 'var(--ep-text-secondary)' }}>{name}</code>
        </div>
      ))}
    </div>
  );
}
