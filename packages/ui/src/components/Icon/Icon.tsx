import React from 'react';
import clsx from 'clsx';
import styles from './Icon.module.scss';
import type { SizeScale } from '../../types/common';

export type IconSize = SizeScale;

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  /** 图标组件（来自 unplugin-icons 或自定义 SVG） */
  component: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  /** 尺寸 */
  size?: IconSize | number;
  /** 颜色（默认继承 currentColor） */
  color?: string;
  /** 无障碍标签（装饰性图标不需要） */
  label?: string;
  className?: string;
}

const SIZE_MAP: Record<IconSize, string> = {
  xs: '0.75rem',
  sm: '1rem',
  md: '1.25rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '2.5rem',
};

export const Icon: React.FC<IconProps> = ({
  component: Comp,
  size = 'md',
  color,
  label,
  className,
  style,
  ...rest
}) => {
  const sizeValue = typeof size === 'number' ? `${size}px` : SIZE_MAP[size];

  return (
    <Comp
      className={clsx(styles.icon, className)}
      style={{ width: sizeValue, height: sizeValue, color, flexShrink: 0, ...style }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      {...rest}
    />
  );
};

Icon.displayName = 'Icon';
