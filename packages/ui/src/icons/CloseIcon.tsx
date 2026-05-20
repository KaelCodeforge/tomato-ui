import React from 'react';

/**
 * CloseIcon — 关闭 / ✕
 * 用于 Modal 关闭按钮、Toast 关闭按钮等场景。
 */
export const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 18,
  height = 18,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
    {...props}
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
