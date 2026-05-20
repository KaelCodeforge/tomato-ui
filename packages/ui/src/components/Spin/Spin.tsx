import React from 'react';
import clsx from 'clsx';
import styles from './Spin.module.scss';

export type SpinSize = 'sm' | 'md' | 'lg' | 'xl';

export interface SpinProps {
  /** 是否显示加载状态 */
  spinning?: boolean;
  /** 尺寸 */
  size?: SpinSize;
  /** 提示文字 */
  tip?: React.ReactNode;
  /** 自定义颜色 */
  color?: string;
  /** 包裹子元素时使用 */
  children?: React.ReactNode;
  className?: string;
}

const SpinnerSVG: React.FC<{ color?: string }> = ({ color }) => (
  <svg className={styles.spinner} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke={color ?? 'var(--ep-brand-primary)'}
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="47"
      strokeDashoffset="12"
      opacity="0.25"
    />
    <path
      d="M12 2a10 10 0 0 1 10 10"
      stroke={color ?? 'var(--ep-brand-primary)'}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const Spin: React.FC<SpinProps> = ({
  spinning = true,
  size = 'md',
  tip,
  color,
  children,
  className,
}) => {
  // 无子元素：直接渲染 spinner
  if (!children) {
    if (!spinning) return null;
    return (
      <div
        className={clsx(styles.spin, styles[`size-${size}`], className)}
        role="status"
        aria-label={typeof tip === 'string' ? tip : '加载中'}
      >
        <SpinnerSVG color={color} />
        {tip && <span className={styles.tip}>{tip}</span>}
      </div>
    );
  }

  // 有子元素：overlay 模式
  return (
    <div className={clsx(styles.container, className)}>
      <div className={clsx(spinning && styles.blurred)}>{children}</div>
      {spinning && (
        <div
          className={clsx(styles.overlay, styles[`size-${size}`])}
          role="status"
          aria-label={typeof tip === 'string' ? tip : '加载中'}
        >
          <SpinnerSVG color={color} />
          {tip && <span className={styles.tip}>{tip}</span>}
        </div>
      )}
    </div>
  );
};

Spin.displayName = 'Spin';
