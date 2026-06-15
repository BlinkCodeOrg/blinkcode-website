interface DocsMetric {
  label: string;
  value: string;
}

export default function DocsMetricGrid({ metrics }: { metrics: DocsMetric[] }) {
  return (
    <div className="docs-metric-grid">
      {metrics.map(metric => (
        <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
      ))}
    </div>
  );
}
