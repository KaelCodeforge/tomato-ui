import { Input } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function InputBasicDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400 }}>
      <Input placeholder="请输入内容..." />
      <Input label="用户名" placeholder="请输入用户名" helper="3-20 个字符" />
      <Input label="邮箱" type="email" required placeholder="user@example.com" />
    </div>
  );
}
