interface DocsApiCardProps {
  children: React.ReactNode;
  permission?: string;
  signature: string;
  title: string;
}

export default function DocsApiCard({ children, permission, signature, title }: DocsApiCardProps) {
  return (
    <article className="docs-api-card">
      <header>
        <div><span>API</span><h3>{title}</h3></div>
        {permission && <code>{permission}</code>}
      </header>
      <pre>{signature}</pre>
      <div>{children}</div>
    </article>
  );
}
