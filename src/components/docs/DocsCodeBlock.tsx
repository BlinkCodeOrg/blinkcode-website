import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';

interface DocsCodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function DocsCodeBlock({ code, language = 'text', title }: DocsCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="docs-code">
      <div className="docs-code-head">
        <span><Terminal size={13} /> {title || language}</span>
        <button type="button" onClick={() => void copy()} aria-label="Копировать код">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Скопировано' : 'Копировать'}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
