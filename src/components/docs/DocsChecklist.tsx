import { Check, X } from 'lucide-react';
import type { ReactNode } from 'react';

interface DocsChecklistProps {
  items: ReactNode[];
  variant?: 'positive' | 'negative';
}

export default function DocsChecklist({ items, variant = 'positive' }: DocsChecklistProps) {
  const Icon = variant === 'negative' ? X : Check;

  return (
    <ul className={`docs-checklist docs-checklist-${variant}`}>
      {items.map((item, index) => (
        <li key={index}>
          <span aria-hidden="true"><Icon size={14} strokeWidth={2.4} /></span>
          <div>{item}</div>
        </li>
      ))}
    </ul>
  );
}
