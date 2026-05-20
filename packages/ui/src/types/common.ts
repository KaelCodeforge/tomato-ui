// ============================================================
// tomato-ui — 公共基础类型
// ============================================================
// 各组件的 size / variant / status 类型均从此处派生，
// 避免在多个组件文件中重复定义相同的字面量联合类型。

// ── 尺寸体系 ─────────────────────────────────────────────────

/**
 * 完整尺寸刻度（从最小到最大）。
 * 各组件按需用 Extract / 直接别名 取子集。
 */
export type SizeScale = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** 基础三档尺寸，适用于 Input 等紧凑组件 */
export type SizeBase = Extract<SizeScale, 'sm' | 'md' | 'lg'>;

/** 四档尺寸，适用于 Spin、Modal 等 */
export type SizeFour = Extract<SizeScale, 'sm' | 'md' | 'lg' | 'xl'>;

/** 五档尺寸（不含 2xl），适用于 Button */
export type SizeFive = Extract<SizeScale, 'xs' | 'sm' | 'md' | 'lg' | 'xl'>;

// ── 语义状态 ──────────────────────────────────────────────────

/**
 * 通用语义状态，适用于 Toast、Badge、Alert 等需要
 * success / error / warning / info 四态的组件。
 */
export type StatusType = 'success' | 'error' | 'warning' | 'info';

// ── 变体体系 ──────────────────────────────────────────────────

/**
 * 通用视觉变体，适用于 Card、Tag 等有 outlined / elevated / filled 三态的组件。
 */
export type SurfaceVariant = 'outlined' | 'elevated' | 'filled';
