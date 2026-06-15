import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';

interface DocsCalloutProps {
  children: ReactNode;
  title?: string;
  type?: 'info' | 'warning' | 'success';
}

export default function DocsCallout({ children, title, type = 'info' }: DocsCalloutProps) {
  const Icon = type === 'warning' ? CircleAlert : type === 'success' ? CircleCheck : Info;
  return (
    <aside className={`docs-callout docs-callout-${type}`}>
      <Icon aria-hidden="true" />
      <div>
        {title && <strong>{title}</strong>}
        <div className="docs-callout-body">{children}</div>
      </div>
    </aside>
  );
}
