import React from 'react';
import {
  Icon,
  CloseIcon,
  CheckIcon,
  CircleXIcon,
  TriangleAlertIcon,
  CircleInfoIcon,
  SpinnerIcon,
} from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

// 内置图标展示行
function BuiltinIconRow({
  label,
  icon,
  color,
}: {
  label: string;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ color: color ?? 'var(--ep-text-primary)', display: 'flex' }}>{icon}</span>
      <code style={{ fontSize: 13 }}>{label}</code>
    </div>
  );
}

// Icon 组件尺寸展示
function SizeRow() {
  const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
      {sizes.map(size => (
        <div key={size} style={{ textAlign: 'center' }}>
          <Icon component={CheckIcon} size={size} />
          <div style={{ fontSize: 11, color: 'var(--ep-text-secondary)', marginTop: 4 }}>
            {size}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function IconDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* 内置图标 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          内置图标（用于组件内部，也可直接使用）
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <BuiltinIconRow label="CloseIcon" icon={<CloseIcon width={20} height={20} />} />
          <BuiltinIconRow
            label="CheckIcon"
            icon={<CheckIcon width={20} height={20} />}
            color="var(--ep-color-success-600)"
          />
          <BuiltinIconRow
            label="CircleXIcon"
            icon={<CircleXIcon width={20} height={20} />}
            color="var(--ep-color-error-600)"
          />
          <BuiltinIconRow
            label="TriangleAlertIcon"
            icon={<TriangleAlertIcon width={20} height={20} />}
            color="var(--ep-color-warning-600)"
          />
          <BuiltinIconRow
            label="CircleInfoIcon"
            icon={<CircleInfoIcon width={20} height={20} />}
            color="var(--ep-color-info-600)"
          />
          <BuiltinIconRow
            label="SpinnerIcon"
            icon={<SpinnerIcon width={20} height={20} />}
            color="var(--ep-brand-primary)"
          />
        </div>
      </div>

      {/* Icon 组件尺寸 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          Icon 组件尺寸（xs → 2xl）
        </p>
        <SizeRow />
      </div>

      {/* Icon 组件颜色 */}
      <div>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--ep-text-secondary)' }}>
          Icon 组件颜色（继承 currentColor 或指定 color）
        </p>
        <div style={{ display: 'flex', gap: 16 }}>
          <Icon component={CheckIcon} size="lg" color="var(--ep-color-success-600)" />
          <Icon component={CircleXIcon} size="lg" color="var(--ep-color-error-600)" />
          <Icon component={TriangleAlertIcon} size="lg" color="var(--ep-color-warning-600)" />
          <Icon component={CircleInfoIcon} size="lg" color="var(--ep-color-info-600)" />
          <Icon component={CloseIcon} size="lg" color="var(--ep-text-secondary)" />
        </div>
      </div>
    </div>
  );
}
