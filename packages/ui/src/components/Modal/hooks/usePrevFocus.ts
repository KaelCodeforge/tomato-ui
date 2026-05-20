import { useEffect, useRef } from 'react';

/**
 * usePrevFocus
 *
 * 在 open 变为 true 时记录当前聚焦元素，
 * 在 open 变为 false 时将焦点还原到该元素（无障碍最佳实践）。
 */
export function usePrevFocus(open: boolean): void {
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement;
    } else {
      prevFocusRef.current?.focus();
    }
  }, [open]);
}
