import React from 'react';
import clsx from 'clsx';
import styles from './Card.module.scss';
import type { SurfaceVariant } from '../../types/common';

export type CardVariant = SurfaceVariant;
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** 卡片样式变体 */
  variant?: CardVariant;
  /** 内边距大小 */
  padding?: CardPadding;
  /** 是否有悬停效果 */
  hoverable?: boolean;
  /** 封面图片 URL 或自定义节点 */
  cover?: React.ReactNode;
  /** 封面高度 */
  coverHeight?: number | string;
  /** 标题 */
  title?: React.ReactNode;
  /** 副标题 */
  subtitle?: React.ReactNode;
  /** 标题区右侧额外内容 */
  extra?: React.ReactNode;
  /** 底部内容 */
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'outlined',
  padding = 'md',
  hoverable = false,
  cover,
  coverHeight,
  title,
  subtitle,
  extra,
  footer,
  className,
  children,
  ...rest
}) => {
  const hasHeader = Boolean(title || subtitle || extra);

  return (
    <div
      className={clsx(
        styles.card,
        styles[`variant-${variant}`],
        styles[`padding-${padding}`],
        hoverable && styles.hoverable,
        className,
      )}
      {...rest}
    >
      {cover && (
        <div className={styles.cover} style={coverHeight ? { height: coverHeight } : undefined}>
          {typeof cover === 'string' ? <img src={cover} alt="" /> : cover}
        </div>
      )}

      {hasHeader && (
        <div className={styles.header}>
          <div className={styles['header-content']}>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {extra && <div className={styles.extra}>{extra}</div>}
        </div>
      )}

      {children && <div className={styles.body}>{children}</div>}

      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
};

Card.displayName = 'Card';
