import React from 'react';
import clsx from 'clsx';
import styles from './Spin.module.scss';
import { SpinnerIcon } from '../../icons/SpinnerIcon';
import type { SizeFour } from '../../types/common';

export type SpinSize = SizeFour;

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

export const Spin: React.FC<SpinProps> = ({
  spinning = true,
  size = 'md',
  tip,
  color,
  children,
  className,
}) => {
  const spinnerStyle = color ? { stroke: color } : undefined;

  // 无子元素：直接渲染 spinner
  if (!children) {
    if (!spinning) return null;
    return (
      <div
        className={clsx(styles.spin, styles[`size-${size}`], className)}
        role="status"
        aria-label={typeof tip === 'string' ? tip : '加载中'}
      >
        <SpinnerIcon
          className={styles.spinner}
          style={spinnerStyle}
          stroke={color ?? 'var(--to-brand-primary)'}
        />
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
          <SpinnerIcon
            className={styles.spinner}
            style={spinnerStyle}
            stroke={color ?? 'var(--to-brand-primary)'}
          />
          {tip && <span className={styles.tip}>{tip}</span>}
        </div>
      )}
    </div>
  );
};

Spin.displayName = 'Spin';
