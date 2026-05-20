import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import styles from './Modal.module.scss';
import { useFocusTrap } from './hooks/useFocusTrap';
import { useBodyScrollLock } from './hooks/useBodyScrollLock';
import { usePrevFocus } from './hooks/usePrevFocus';
import { CloseIcon } from '../../icons/CloseIcon';
import type { SizeFour } from '../../types/common';

export type ModalSize = SizeFour | 'full';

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

  // 打开/关闭动画状态管理
  useEffect(() => {
    if (open) {
      setVisible(true);
      setExiting(false);
    } else if (visible) {
      setExiting(true);
      const t = setTimeout(() => {
        setVisible(false);
        setExiting(false);
      }, 200);
      return () => clearTimeout(t);
    }
  }, [open, visible]);

  // 组件私有 hooks
  const dialogRef = useFocusTrap<HTMLDivElement>(visible, escClosable ? onClose : undefined);
  useBodyScrollLock(visible);
  usePrevFocus(open);

  if (!visible) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (maskClosable && e.target === e.currentTarget) onClose();
  };

  const renderFooter = () => {
    if (footer !== undefined) return footer;
    if (!showDefaultFooter) return null;
    return (
      <>
        <button
          style={{
            height: '2.5rem',
            padding: '0 1rem',
            fontSize: '0.875rem',
            border: '1px solid var(--to-border-default)',
            borderRadius: 'var(--to-radius-md)',
            background: 'var(--to-bg-surface)',
            color: 'var(--to-text-primary)',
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
            border: '1px solid var(--to-brand-primary)',
            borderRadius: 'var(--to-radius-md)',
            background: 'var(--to-brand-primary)',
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
                <CloseIcon width={18} height={18} />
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
