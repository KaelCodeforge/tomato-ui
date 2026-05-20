import React, { forwardRef } from 'react';
import clsx from 'clsx';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link' | 'danger' | 'danger-ghost';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
}

const SpinnerIcon = () => (
  <svg
    className={styles.spinner}
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="31.416"
      strokeDashoffset="10"
      opacity="0.3"
    />
    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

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
        {loading ? <SpinnerIcon /> : leftIcon && <span aria-hidden="true">{leftIcon}</span>}

        {!iconOnly && children && <span>{children}</span>}

        {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </Component>
    );
  },
);

Button.displayName = 'Button';
