import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import styles from './Modal.module.scss';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps {
  /** 是否显示 */
  open: boolean;
  /** 关闭回调 */
  onClose: () => void;
  /** 标题 */
  title?: React.ReactNode;
  /** 是否显示关闭按钮 */
  closable?: boolean;
  /** 点击遮罩是否关闭 */
  maskClosable?: boolean;
  /** 按 Esc 是否关闭 */
  escClosable?: boolean;
  /** 弹窗尺寸 */
  size?: ModalSize;
  /** 底部操作区 */
  footer?: React.ReactNode;
  /** 是否显示默认底部（确认/取消） */
  showDefaultFooter?: boolean;
  /** 确认按钮文字 */
  okText?: string;
  /** 取消按钮文字 */
  cancelText?: string;
  /** 确认回调 */
  onOk?: () => void;
  /** 确认按钮 loading */
  confirmLoading?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const CloseIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  closable = true,
  maskClosable = true,
  escClosable = true,
  size = 'md',
  footer,
  showDefaultFooter,
  okText = '确认',
  cancelText = '取消',
  onOk,
  confirmLoading = false,
  children,
  className,
}) => {
  const [visible, setVisible] = useState(open);
  const [exiting, setExiting] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  // 打开时记录焦点，关闭时还原
  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement;
      setVisible(true);
      setExiting(false);
    } else if (visible) {
      setExiting(true);
      const t = setTimeout(() => {
        setVisible(false);
        setExiting(false);
        prevFocusRef.current?.focus();
      }, 200);
      return () => clearTimeout(t);
    }
  }, [open, visible]);

  // 焦点陷阱
  useEffect(() => {
    if (!visible) return;
    const el = dialogRef.current;
    if (!el) return;
    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && escClosable) {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [visible, escClosable, onClose]);

  // 锁定 body 滚动
  useEffect(() => {
    if (visible) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [visible]);

  if (!visible) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (maskClosable && e.target === e.currentTarget) onClose();
  };

  // 动态 import Button 避免循环依赖（直接内联简单按钮）
  const renderFooter = () => {
    if (footer !== undefined) return footer;
    if (!showDefaultFooter) return null;
    return (
      <>
        <button
          className={clsx('ep-btn ep-btn-secondary')}
          style={{
            height: '2.5rem',
            padding: '0 1rem',
            fontSize: '0.875rem',
            border: '1px solid var(--ep-border-default)',
            borderRadius: 'var(--ep-radius-md)',
            background: 'var(--ep-bg-surface)',
            color: 'var(--ep-text-primary)',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
          onClick={onClose}
        >
          {cancelText}
        </button>
        <button
          style={{
            height: '2.5rem',
            padding: '0 1rem',
            fontSize: '0.875rem',
            border: '1px solid var(--ep-brand-primary)',
            borderRadius: 'var(--ep-radius-md)',
            background: 'var(--ep-brand-primary)',
            color: '#fff',
            cursor: confirmLoading ? 'wait' : 'pointer',
            opacity: confirmLoading ? 0.8 : 1,
            fontFamily: 'inherit',
          }}
          onClick={onOk}
          disabled={confirmLoading}
        >
          {confirmLoading ? '处理中...' : okText}
        </button>
      </>
    );
  };

  const renderedFooter = renderFooter();

  return createPortal(
    <div
      className={clsx(styles.backdrop, exiting && styles['backdrop-exit'])}
      onClick={handleBackdropClick}
      onKeyDown={undefined}
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? 'ep-modal-title' : undefined}
    >
      <div
        ref={dialogRef}
        className={clsx(
          styles.dialog,
          styles[`size-${size}`],
          exiting && styles['dialog-exit'],
          className,
        )}
        tabIndex={-1}
      >
        {(title || closable) && (
          <div className={styles.header}>
            {title && (
              <h2 id="ep-modal-title" className={styles.title}>
                {title}
              </h2>
            )}
            {closable && (
              <button className={styles['close-btn']} onClick={onClose} aria-label="关闭">
                <CloseIcon />
              </button>
            )}
          </div>
        )}

        <div className={styles.body}>{children}</div>

        {renderedFooter && <div className={styles.footer}>{renderedFooter}</div>}
      </div>
    </div>,
    document.body,
  );
};

Modal.displayName = 'Modal';
