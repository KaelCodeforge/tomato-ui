<template>
  <div class="ep-demo">
    <!-- 预览区 -->
    <div class="ep-demo__preview" ref="mountEl" />

    <!-- 操作栏 -->
    <div class="ep-demo__toolbar">
      <button class="ep-demo__toggle" @click="expanded = !expanded" :aria-expanded="expanded">
        <span class="ep-demo__toggle-icon" :class="{ 'is-expanded': expanded }">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </span>
        <span>{{ expanded ? '收起代码' : '查看代码' }}</span>
      </button>
    </div>

    <!-- 代码块 -->
    <div class="ep-demo__code" v-show="expanded">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps<{ name: string }>();
const mountEl = ref<HTMLElement | null>(null);
const expanded = ref(false);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let root: any = null;

onMounted(async () => {
  if (!mountEl.value) return;
  const [{ default: React }, { createRoot }, { default: Demo }] = await Promise.all([
    import('react'),
    import('react-dom/client'),
    import(`./demos/${props.name}Demo.tsx`),
  ]);
  root = createRoot(mountEl.value);
  root.render(React.createElement(Demo));
});

onBeforeUnmount(() => {
  root?.unmount();
});
</script>

<style scoped>
.ep-demo {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  margin: 20px 0 28px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.2s;
}

.ep-demo:hover {
  box-shadow: 0 4px 16px rgba(232, 57, 42, 0.08);
}

.ep-demo__preview {
  padding: 32px 28px;
  background: var(--vp-c-bg);
  min-height: 80px;
}

.ep-demo__toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 8px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.ep-demo__toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
}

.ep-demo__toggle:hover {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.ep-demo__toggle-icon {
  display: flex;
  transition: transform 0.2s;
}

.ep-demo__toggle-icon.is-expanded {
  transform: rotate(90deg);
}

.ep-demo__code {
  border-top: 1px solid var(--vp-c-divider);
}

/* 覆盖 VitePress 代码块默认 margin */
.ep-demo__code :deep(div[class*='language-']) {
  margin: 0;
  border-radius: 0;
  border: none;
}
</style>
