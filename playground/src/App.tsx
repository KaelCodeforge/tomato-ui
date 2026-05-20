import React, { useState } from 'react';
import { Button, Card, Input, Spin, Modal, ToastProvider, useToast } from 'tomato-ui';

// ── Toast Demo ───────────────────────────────────────────────
function ToastDemo() {
  const toast = useToast();
  return (
    <div className="row">
      <Button size="sm" onClick={() => toast.success('单词已添加到生词本！')}>
        Success
      </Button>
      <Button size="sm" variant="danger" onClick={() => toast.error('网络错误，请稍后重试')}>
        Error
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => toast.warning('今日学习时间不足 30 分钟')}
      >
        Warning
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.info('新版本已发布，点击查看')}>
        Info
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.dismissAll()}>
        Dismiss All
      </Button>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [modalOpen, setModalOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next === 'dark' ? 'dark' : '');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setInputError(
      e.target.value.length > 0 && e.target.value.length < 3 ? '至少输入 3 个字符' : '',
    );
  };

  return (
    <ToastProvider position="top-right">
      <div className="playground">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>EP UI Playground</h1>
            <p
              style={{
                margin: '0.25rem 0 0',
                color: 'var(--ep-text-secondary)',
                fontSize: '0.875rem',
              }}
            >
              tomato-ui 组件库本地调试环境
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 暗色' : '☀️ 亮色'}
          </Button>
        </div>

        {/* Button */}
        <section className="section">
          <h2 className="section-title">Button</h2>
          <div className="row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="danger-ghost">Danger Ghost</Button>
          </div>
          <div className="row">
            <Button size="xs">XS</Button>
            <Button size="sm">SM</Button>
            <Button size="md">MD</Button>
            <Button size="lg">LG</Button>
            <Button size="xl">XL</Button>
          </div>
          <div className="row">
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button
              leftIcon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              }
            >
              With Icon
            </Button>
          </div>
        </section>

        {/* Input */}
        <section className="section">
          <h2 className="section-title">Input</h2>
          <div className="col">
            <Input placeholder="默认输入框" />
            <Input
              label="搜索单词"
              placeholder="输入英文或中文..."
              value={inputValue}
              onChange={handleInputChange}
              error={inputError}
              helper={!inputError ? '支持英文单词和中文释义搜索' : undefined}
              prefix={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              }
              suffix={
                inputValue ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                ) : null
              }
              suffixClickable={!!inputValue}
              onSuffixClick={() => {
                setInputValue('');
                setInputError('');
              }}
            />
            <Input label="邮箱" type="email" required placeholder="user@example.com" />
            <Input label="禁用状态" disabled value="user@example.com" />
          </div>
        </section>

        {/* Card */}
        <section className="section">
          <h2 className="section-title">Card</h2>
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <Card
              variant="outlined"
              title="今日单词"
              subtitle="已学 15 / 30 个"
              extra={
                <Button size="xs" variant="ghost">
                  查看全部
                </Button>
              }
              style={{ width: 280 }}
            >
              继续加油，完成今日目标！每天进步一点点。
            </Card>
            <Card
              variant="elevated"
              title="雅思备考"
              subtitle="共 48 课时 · 已完成 12 课时"
              hoverable
              footer={
                <div className="row">
                  <Button size="sm">继续学习</Button>
                  <Button size="sm" variant="ghost">
                    查看详情
                  </Button>
                </div>
              }
              style={{ width: 280 }}
            >
              系统化的雅思备考方案，帮助你在 3 个月内提升 1.5 分。
            </Card>
            <Card variant="filled" title="学习统计" style={{ width: 280 }}>
              本周学习 5 天，累计 3.5 小时，新增单词 87 个。
            </Card>
          </div>
        </section>

        {/* Spin */}
        <section className="section">
          <h2 className="section-title">Spin</h2>
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <div className="row">
              <Spin size="sm" />
              <Spin size="md" />
              <Spin size="lg" />
              <Spin size="xl" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSpinning(true);
                  setTimeout(() => setSpinning(false), 2000);
                }}
              >
                触发 Overlay 模式（2s）
              </Button>
              <Spin spinning={spinning} tip="加载中...">
                <Card variant="outlined" style={{ width: 260 }}>
                  <p style={{ margin: 0 }}>这是被 Spin 包裹的内容区域。</p>
                  <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--ep-text-secondary)' }}>
                    点击上方按钮触发 2 秒加载遮罩。
                  </p>
                </Card>
              </Spin>
            </div>
          </div>
        </section>

        {/* Toast */}
        <section className="section">
          <h2 className="section-title">Toast</h2>
          <ToastDemo />
        </section>

        {/* Modal */}
        <section className="section">
          <h2 className="section-title">Modal</h2>
          <div className="row">
            <Button onClick={() => setModalOpen(true)}>打开弹窗</Button>
          </div>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="单词详情"
            size="md"
            showDefaultFooter
            okText="加入生词本"
            onOk={() => setModalOpen(false)}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>ephemeral</div>
                <div style={{ color: 'var(--ep-text-secondary)', fontSize: 14 }}>
                  /ɪˈfem.ər.əl/ · adj.
                </div>
              </div>
              <div>短暂的；瞬息的；朝生暮死的</div>
              <div
                style={{
                  background: 'var(--ep-bg-hover)',
                  borderRadius: 8,
                  padding: '12px 16px',
                  fontSize: 14,
                  color: 'var(--ep-text-secondary)',
                  fontStyle: 'italic',
                }}
              >
                "The ephemeral beauty of cherry blossoms makes them all the more precious."
              </div>
              <div style={{ fontSize: 13, color: 'var(--ep-text-tertiary)' }}>
                同义词：transient · fleeting · momentary · short-lived
              </div>
            </div>
          </Modal>
        </section>
      </div>
    </ToastProvider>
  );
}
