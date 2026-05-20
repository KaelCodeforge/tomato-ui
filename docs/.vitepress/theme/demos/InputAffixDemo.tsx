import { useState } from 'react';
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

export default function InputAffixDemo() {
  const [value, setValue] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400 }}>
      <Input
        placeholder="搜索单词..."
        prefix={<SearchIcon />}
        value={value}
        onChange={e => setValue(e.target.value)}
        suffix={value ? <ClearIcon /> : null}
        suffixClickable={!!value}
        onSuffixClick={() => setValue('')}
      />
      <Input
        label="网址"
        prefix={<span style={{ fontSize: 13, color: 'var(--ep-text-secondary)' }}>https://</span>}
        placeholder="example.com"
      />
    </div>
  );
}
