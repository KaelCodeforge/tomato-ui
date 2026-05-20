import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import styles from './Toast.module.scss';
import { CloseIcon } from '../../icons/CloseIcon';
import { CheckIcon } from '../../icons/CheckIcon';
import { CircleXIcon } from '../../icons/CircleXIcon';
import { TriangleAlertIcon } from '../../icons/TriangleAlertIcon';
import { CircleInfoIcon } from '../../icons/CircleInfoIcon';
import { useAutoDismiss } from './hooks/useAutoDismiss';
import type { StatusType } from '../../types/common';

// ── Types ────────────────────────────────────────────────────
export type ToastType = StatusType;
export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'top-center'
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-center';

export interface ToastItem {
  id: string;
  type?: ToastType;
  title?: string;
  message: string;
  duration?: number;
  closable?: boolean;
}

export interface ToastOptions {
  type?: ToastType;
  title?: string;
  duration?: number;
  closable?: boolean;
}

interface ToastContextValue {
  show: (_message: string, _options?: ToastOptions) => string;
  success: (_message: string, _options?: Omit<ToastOptions, 'type'>) => string;
  error: (_message: string, _options?: Omit<ToastOptions, 'type'>) => string;
  warning: (_message: string, _options?: Omit<ToastOptions, 'type'>) => string;
  info: (_message: string, _options?: Omit<ToastOptions, 'type'>) => string;
  dismiss: (_id: string) => void;
  dismissAll: () => void;
}

// ── Icons map ────────────────────────────────────────────────
const TOAST_ICONS: Record<ToastType, React.ReactNode> = {
  success: <CheckIcon width={16} height={16} />,
  error: <CircleXIcon width={16} height={16} />,
  warning: <TriangleAlertIcon width={16} height={16} />,
  info: <CircleInfoIcon width={16} height={16} />,
};

// ── Single Toast ─────────────────────────────────────────────
const ToastItemComponent: React.FC<{
  item: ToastItem;
  onDismiss: (id: string) => void;
}> = ({ item, onDismiss }) => {
  const [exiting, setExiting] = useState(false);

  const dismiss = useCallback(() => {
    setExiting(true);
    setTimeout(() => onDismiss(item.id), 200);
  }, [item.id, onDismiss]);

  // 使用组件私有 hook 处理自动消失
  useAutoDismiss(item.duration, dismiss);

  return (
    <div
      className={clsx(
        styles.toast,
        item.type && styles[`type-${item.type}`],
        exiting && styles.exiting,
      )}
      role="alert"
      aria-live="assertive"
    >
      {item.type && (
        <span className={clsx(styles.icon, styles[`icon-${item.type}`])}>
          {TOAST_ICONS[item.type]}
        </span>
      )}
      <div className={styles.content}>
        {item.title && <div className={styles.title}>{item.title}</div>}
        <div className={item.title ? styles.message : styles.title}>{item.message}</div>
      </div>
      {item.closable !== false && (
        <button className={styles.close} onClick={dismiss} aria-label="关闭">
          <CloseIcon width={14} height={14} />
        </button>
      )}
    </div>
  );
};

// ── Context ──────────────────────────────────────────────────
const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: React.ReactNode;
  position?: ToastPosition;
  maxCount?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = 'top-right',
  maxCount = 5,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const dismissAll = useCallback(() => setToasts([]), []);

  const show = useCallback(
    (message: string, options: ToastOptions = {}): string => {
      const id = `toast-${++counterRef.current}`;
      setToasts(prev => {
        const next = [...prev, { id, message, ...options }];
        return next.length > maxCount ? next.slice(next.length - maxCount) : next;
      });
      return id;
    },
    [maxCount],
  );

  const success = useCallback(
    (message: string, opts?: Omit<ToastOptions, 'type'>) =>
      show(message, { ...opts, type: 'success' }),
    [show],
  );
  const error = useCallback(
    (message: string, opts?: Omit<ToastOptions, 'type'>) =>
      show(message, { ...opts, type: 'error' }),
    [show],
  );
  const warning = useCallback(
    (message: string, opts?: Omit<ToastOptions, 'type'>) =>
      show(message, { ...opts, type: 'warning' }),
    [show],
  );
  const info = useCallback(
    (message: string, opts?: Omit<ToastOptions, 'type'>) =>
      show(message, { ...opts, type: 'info' }),
    [show],
  );

  const posClass = styles[`pos-${position}`];

  return (
    <ToastContext.Provider value={{ show, success, error, warning, info, dismiss, dismissAll }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <div className={clsx(styles.provider, posClass)}>
            {toasts.map(item => (
              <ToastItemComponent key={item.id} item={item} onDismiss={dismiss} />
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  );
};

// ── Hook ─────────────────────────────────────────────────────
export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within <ToastProvider>');
  }
  return ctx;
};
