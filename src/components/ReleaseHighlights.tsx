import { AppWindow, MousePointerClick, PanelTop } from 'lucide-react';
import { siteConfig } from '../siteConfig';

const highlights = [
  {
    icon: AppWindow,
    title: 'The toolbar stays clear',
    text: 'Quick Open remains centered while update, clock and window controls keep a safe gap.',
  },
  {
    icon: PanelTop,
    title: 'A compact update control',
    text: 'The update notification becomes a clean 30 px icon before the top bar gets crowded.',
  },
  {
    icon: MousePointerClick,
    title: 'Update details on demand',
    text: 'Open the update card with a click, then dismiss it outside the card or with Escape.',
  },
];

export default function ReleaseHighlights() {
  return (
    <section className="border-y border-white/[0.07] bg-[#0d1119] py-20 sm:py-28">
      <div className="site-shell">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1fr] lg:items-end">
          <div>
            <p className="label text-[#6c63ff]">What is new / {siteConfig.version}</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">More room. Fewer collisions.</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/50 lg:justify-self-end">
            This release keeps the application header balanced at every supported window size and makes update controls intentional and predictable.
          </p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article key={title} className="bg-[#10141d] p-7 sm:p-8">
              <Icon className="h-5 w-5 text-[#78a6ff]" />
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/45">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
