// ============================================================
// @english-platform/ui — Public API
// ============================================================

// Styles: consumers should import tokens separately:
// import '@english-platform/ui/dist/assets/tokens.css';

// ── Components ───────────────────────────────────────────────
export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

export { Icon } from './components/Icon';
export type { IconProps, IconSize } from './components/Icon';

export { Input } from './components/Input';
export type { InputProps, InputSize } from './components/Input';

export { Card } from './components/Card';
export type { CardProps, CardVariant, CardPadding } from './components/Card';

export { Spin } from './components/Spin';
export type { SpinProps, SpinSize } from './components/Spin';

export { ToastProvider, useToast } from './components/Toast';
export type {
  ToastItem,
  ToastOptions,
  ToastType,
  ToastPosition,
  ToastProviderProps,
} from './components/Toast';

export { Modal } from './components/Modal';
export type { ModalProps, ModalSize } from './components/Modal';
