interface DocsStep {
  description: React.ReactNode;
  title: string;
}

export default function DocsSteps({ steps }: { steps: DocsStep[] }) {
  return (
    <ol className="docs-steps">
      {steps.map((step, index) => (
        <li key={step.title}>
          <div className="docs-step-rail" aria-hidden="true">
            <span className="docs-step-marker">{index + 1}</span>
            {index < steps.length - 1 && <span className="docs-step-connector" />}
          </div>
          <div className="docs-step-body">
            <strong>{step.title}</strong>
            <p>{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
