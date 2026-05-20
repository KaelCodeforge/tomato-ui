import React, { forwardRef, useId } from 'react';
import clsx from 'clsx';
import styles from './Input.module.scss';
import type { SizeBase } from '../../types/common';

export type InputSize = SizeBase;

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix'
> {
  /** 输入框尺寸 */
  size?: InputSize;
  /** 标签文字 */
  label?: string;
  /** 是否必填（显示红色星号） */
  required?: boolean;
  /** 错误信息（有值时显示错误状态） */
  error?: string;
  /** 辅助说明文字 */
  helper?: string;
  /** 前缀图标或文字 */
  prefix?: React.ReactNode;
  /** 后缀图标或文字 */
  suffix?: React.ReactNode;
  /** 后缀是否可点击（如清除按钮） */
  suffixClickable?: boolean;
  /** 后缀点击回调 */
  onSuffixClick?: () => void;
  /** 容器 className */
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      label,
      required,
      error,
      helper,
      prefix,
      suffix,
      suffixClickable,
      onSuffixClick,
      wrapperClassName,
      className,
      id: idProp,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const id = idProp ?? autoId;
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;

    const hasError = Boolean(error);
    const hasPrefix = Boolean(prefix);
    const hasSuffix = Boolean(suffix);

    return (
      <div className={clsx(styles.wrapper, wrapperClassName)}>
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className={styles['input-wrap']}>
          {hasPrefix && (
            <span className={styles.prefix} aria-hidden="true">
              {prefix}
            </span>
          )}

          <input
            ref={ref}
            id={id}
            className={clsx(
              styles.input,
              styles[`size-${size}`],
              hasError && styles['input-error'],
              hasPrefix && styles['has-prefix'],
              hasSuffix && styles['has-suffix'],
              className,
            )}
            disabled={disabled}
            required={required}
            aria-invalid={hasError || undefined}
            aria-describedby={
              [hasError && errorId, helper && helperId].filter(Boolean).join(' ') || undefined
            }
            {...rest}
          />

          {hasSuffix &&
            (suffixClickable ? (
              <button
                type="button"
                className={clsx(styles.suffix, styles['suffix-clickable'])}
                onClick={onSuffixClick}
                tabIndex={-1}
                aria-label="清除"
              >
                {suffix}
              </button>
            ) : (
              <span className={styles.suffix} aria-hidden="true">
                {suffix}
              </span>
            ))}
        </div>

        {hasError && (
          <span id={errorId} className={styles['error-msg']} role="alert">
            {error}
          </span>
        )}

        {!hasError && helper && (
          <span id={helperId} className={styles.helper}>
            {helper}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
