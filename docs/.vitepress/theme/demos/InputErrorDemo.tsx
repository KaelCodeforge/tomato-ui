import { useState } from 'react';
import { Input } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function InputErrorDemo() {
  const [value, setValue] = useState('123');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400 }}>
      <Input
        label="密码"
        type="password"
        value={value}
        onChange={e => setValue(e.target.value)}
        error={value.length > 0 && value.length < 8 ? '密码长度不能少于 8 位' : ''}
        helper={value.length >= 8 ? '密码强度良好' : undefined}
      />
      <Input label="用户名" error="该用户名已被占用" defaultValue="admin" />
    </div>
  );
}
