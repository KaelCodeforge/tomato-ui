// ============================================================
// tomato-ui — Public API
// ============================================================

// Styles: consumers should import tokens separately:
// import 'tomato-ui/styles/tokens.css';

// ── Common Types ─────────────────────────────────────────────
export type {
  SizeScale,
  SizeBase,
  SizeFour,
  SizeFive,
  StatusType,
  SurfaceVariant,
} from './types/common';

// ── Button ───────────────────────────────────────────────────
export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

// ── Icon ─────────────────────────────────────────────────────
export { Icon } from './components/Icon';
export type { IconProps, IconSize } from './components/Icon';

// ── Input ────────────────────────────────────────────────────
export { Input } from './components/Input';
export type { InputProps, InputSize } from './components/Input';

// ── Card ─────────────────────────────────────────────────────
export { Card } from './components/Card';
export type { CardProps, CardVariant, CardPadding } from './components/Card';

// ── Spin ─────────────────────────────────────────────────────
export { Spin } from './components/Spin';
export type { SpinProps, SpinSize } from './components/Spin';

// ── Toast ────────────────────────────────────────────────────
export { ToastProvider, useToast } from './components/Toast';
export type {
  ToastItem,
  ToastOptions,
  ToastType,
  ToastPosition,
  ToastProviderProps,
} from './components/Toast';

// ── Modal ────────────────────────────────────────────────────
export { Modal } from './components/Modal';
export type { ModalProps, ModalSize } from './components/Modal';

// ── Icons ────────────────────────────────────────────────────
export {
  CloseIcon,
  SpinnerIcon,
  CheckIcon,
  CircleXIcon,
  TriangleAlertIcon,
  CircleInfoIcon,
} from './icons';
