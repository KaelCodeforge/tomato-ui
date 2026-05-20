import { Button } from 'tomato-ui';
import '../../../../packages/ui/src/styles/tokens.css';
import '../../../../packages/ui/src/styles/global.scss';

export default function ButtonBasicDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-ghost">Danger Ghost</Button>
    </div>
  );
}
