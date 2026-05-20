import { useEffect } from 'react';

/**
 * useAutoDismiss
 *
 * 在指定 duration 毫秒后自动调用 onDismiss。
 * duration 为 0 时禁用自动消失。
 */
export function useAutoDismiss(duration: number | undefined, onDismiss: () => void): void {
  useEffect(() => {
    if (duration === 0) return;
    const t = setTimeout(onDismiss, duration ?? 4000);
    return () => clearTimeout(t);
  }, [duration, onDismiss]);
}
