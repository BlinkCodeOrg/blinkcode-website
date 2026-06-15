import { Navigate, useParams } from 'react-router-dom';
import DocsLayout from '../components/docs/DocsLayout';
import { getDocsEntry } from '../docs/docsNavigation';

export default function DocsPage() {
  const { slug } = useParams();
  const entry = getDocsEntry(slug);
  if (!entry) return <Navigate to="/docs/extensions/overview" replace />;
  const Content = entry.component;

  return (
    <DocsLayout current={entry}>
      <Content />
    </DocsLayout>
  );
}
