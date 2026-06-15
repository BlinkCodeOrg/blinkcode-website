import type { ReactNode } from 'react';
import { Link2 } from 'lucide-react';

interface DocsSectionProps {
  children: ReactNode;
  description?: string;
  id: string;
  title: string;
}

export default function DocsSection({ children, description, id, title }: DocsSectionProps) {
  return (
    <section className="docs-section" id={id}>
      <header>
        <a href={`#${id}`} aria-label={`Ссылка на раздел ${title}`}>
          <Link2 size={16} />
        </a>
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </header>
      <div className="docs-section-content">{children}</div>
    </section>
  );
}
