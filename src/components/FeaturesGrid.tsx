import { Braces, Bug, GitBranch, Search } from 'lucide-react';
import WorkflowShowcase from './WorkflowShowcase';

const capabilities = [
  { icon: Search, title: 'Search everything', text: 'Files, symbols, commands, lines, and every match across your project.' },
  { icon: GitBranch, title: 'Git where you work', text: 'Status, branches, changes, and file decorations stay visible in context.' },
  { icon: Bug, title: 'Debug the real problem', text: 'Launch targets, breakpoints, variables, call stacks, and a debug console.' },
  { icon: Braces, title: 'Language-aware editing', text: 'Completion, diagnostics, formatting, definitions, and symbol navigation.' },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="bg-[#11120f] py-24 text-white sm:py-36">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="label text-[#78a6ff]">The whole loop</p>
            <h2 className="section-title mt-7 max-w-xl">Stay in flow from idea to output.</h2>
          </div>
          <p className="max-w-2xl self-end text-lg leading-8 text-white/50 lg:justify-self-end">
            BlinkCode removes the little context switches that pile up during a normal day. The tools you reach for are already part of the workspace.
          </p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="min-h-64 bg-[#11120f] p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-[#78a6ff]" />
                <span className="font-mono text-xs text-white/20">0{index + 1}</span>
              </div>
              <h3 className="mt-16 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/40">{text}</p>
            </article>
          ))}
        </div>

        <WorkflowShowcase />
      </div>
    </section>
  );
}
