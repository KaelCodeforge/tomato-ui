import { useEffect } from 'react';

/**
 * useBodyScrollLock
 *
 * 当 locked 为 true 时，将 document.body 的 overflow 设为 hidden，
 * 防止背景页面滚动；组件卸载或 locked 变为 false 时自动还原。
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
