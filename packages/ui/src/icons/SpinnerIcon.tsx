import React from 'react';

/**
 * SpinnerIcon — 旋转加载指示器
 * 用于 Button loading 状态、Spin 组件等场景。
 */
export const SpinnerIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = '1em',
  height = '1em',
  stroke,
  ...props
}) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke={stroke ?? 'currentColor'}
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="31.416"
      strokeDashoffset="10"
      opacity="0.3"
    />
    <path
      d="M12 2a10 10 0 0 1 10 10"
      stroke={stroke ?? 'currentColor'}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);
