import React, { forwardRef } from 'react';
import clsx from 'clsx';
import styles from './Button.module.scss';
import { SpinnerIcon } from '../../icons/SpinnerIcon';
import type { SizeFive } from '../../types/common';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link' | 'danger' | 'danger-ghost';

export type ButtonSize = SizeFive;

export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** 按钮样式变体 */
  variant?: ButtonVariant;
  /** 按钮尺寸 */
  size?: ButtonSize;
  /** 加载状态 */
  loading?: boolean;
  /** 是否撑满父容器宽度 */
  fullWidth?: boolean;
  /** 左侧图标 */
  leftIcon?: React.ReactNode;
  /** 右侧图标 */
  rightIcon?: React.ReactNode;
  /** 仅图标模式（隐藏文字，保持正方形） */
  iconOnly?: boolean;
  /** 渲染为其他元素（如 <a>） */
  as?: React.ElementType;
  /** 原生 disabled（button 模式） */
  disabled?: boolean;
  /** 原生 type（button 模式） */
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  /** 链接地址（as="a" 模式） */
  href?: string;
  /** 链接 target（as="a" 模式） */
  target?: string;
  /** 链接 rel（as="a" 模式） */
  rel?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      iconOnly = false,
      as: Component = 'button',
      className,
      children,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    const cls = clsx(
      styles.btn,
      styles[`size-${size}`],
      styles[`variant-${variant}`],
      fullWidth && styles['full-width'],
      loading && styles.loading,
      iconOnly && styles['icon-only'],
      className,
    );

    return (
      <Component
        ref={ref}
        className={cls}
        disabled={Component === 'button' ? isDisabled : undefined}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading ? (
          <SpinnerIcon className={styles.spinner} width="1em" height="1em" />
        ) : (
          leftIcon && <span aria-hidden="true">{leftIcon}</span>
        )}

        {!iconOnly && children && <span>{children}</span>}

        {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </Component>
    );
  },
);

Button.displayName = 'Button';
