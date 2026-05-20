import React, { useState } from 'react';
import { Input } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export default function InputDemo() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setError(e.target.value.length > 0 && e.target.value.length < 3 ? '至少输入 3 个字符' : '');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
      <Input placeholder="默认输入框" />

      <Input
        label="搜索单词"
        placeholder="输入英文或中文..."
        value={value}
        onChange={handleChange}
        error={error}
        helper={!error ? '支持英文单词和中文释义搜索' : undefined}
        prefix={<SearchIcon />}
        suffix={value ? <ClearIcon /> : null}
        suffixClickable={!!value}
        onSuffixClick={() => {
          setValue('');
          setError('');
        }}
      />

      <Input label="邮箱" type="email" required placeholder="user@example.com" />

      <Input
        label="密码错误示例"
        type="password"
        error="密码长度不能少于 8 位"
        defaultValue="123"
      />

      <Input label="禁用状态" disabled value="user@example.com" />
    </div>
  );
}
