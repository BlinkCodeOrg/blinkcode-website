import { Braces, Settings2, SquareTerminal } from 'lucide-react';
import { useState } from 'react';
import editorImage from '../assets/editor-clean.webp';
import settingsImage from '../assets/settings-clean.webp';
import terminalImage from '../assets/terminal-clean.webp';

const views = [
  {
    id: 'editor',
    label: 'Editor',
    icon: Braces,
    title: 'The code stays at the center.',
    text: 'A dense, distraction-free editing surface with project context always within reach.',
    image: editorImage,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    icon: SquareTerminal,
    title: 'Run without switching worlds.',
    text: 'Start servers, run tests, and inspect output in persistent project terminal sessions.',
    image: terminalImage,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings2,
    title: 'Control without clutter.',
    text: 'Themes, shortcuts, language, behavior, and layout options share one consistent surface.',
    image: settingsImage,
  },
] as const;

export default function WorkflowShowcase() {
  const [activeId, setActiveId] = useState<(typeof views)[number]['id']>('editor');
  const activeView = views.find((view) => view.id === activeId) ?? views[0];

  return (
    <div className="mt-24 overflow-hidden rounded-[28px] border border-white/10 bg-[#181a17]">
      <div className="grid lg:grid-cols-[0.36fr_0.64fr]">
        <div className="flex flex-col border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:p-8">
          <p className="label mb-7 text-[#78a6ff]">Workspace views</p>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {views.map(({ id, label, icon: Icon }) => {
              const active = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveId(id)}
                  aria-pressed={active}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                    active ? 'bg-[#4f8cff] text-white' : 'text-white/45 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </div>
          <div className="mt-auto hidden pt-16 lg:block">
            <h3 className="text-3xl font-semibold leading-none tracking-[-0.045em]">{activeView.title}</h3>
            <p className="mt-4 text-sm leading-6 text-white/45">{activeView.text}</p>
          </div>
        </div>

        <div className="relative min-h-[280px] overflow-hidden bg-[#080a0d] p-4 sm:p-7">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(108,99,255,0.20),transparent_38%)]" />
          <img
            key={activeView.id}
            src={activeView.image}
            alt={`BlinkCode ${activeView.label.toLowerCase()} view`}
            className="showcase-image relative h-full min-h-[250px] w-full rounded-xl border border-white/10 object-contain shadow-2xl"
          />
        </div>
        <div className="border-t border-white/10 p-6 lg:hidden">
          <h3 className="text-2xl font-semibold tracking-[-0.04em]">{activeView.title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/45">{activeView.text}</p>
        </div>
      </div>
    </div>
  );
}
