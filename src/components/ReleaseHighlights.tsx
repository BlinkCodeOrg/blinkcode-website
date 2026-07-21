import { FolderPlus, Image, PanelTop } from 'lucide-react';
import { siteConfig } from '../siteConfig';

const highlights = [
  {
    icon: FolderPlus,
    title: 'Empty projects are ready to build',
    text: 'Open a blank folder and create the first file or directory without leaving Explorer.',
  },
  {
    icon: Image,
    title: 'Images open correctly',
    text: 'PNG, JPG, WebP, SVG and ICO previews now load securely in the editor and Markdown preview.',
  },
  {
    icon: PanelTop,
    title: 'A cleaner compact header',
    text: 'The update notice remains available as a compact control when the BlinkCode window is narrow.',
  },
];

export default function ReleaseHighlights() {
  return (
    <section className="border-y border-white/[0.07] bg-[#0d1119] py-20 sm:py-28">
      <div className="site-shell">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1fr] lg:items-end">
          <div>
            <p className="label text-[#6c63ff]">What is new / {siteConfig.version}</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Start clean. Keep moving.</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/50 lg:justify-self-end">
            This release focuses on the small moments that should simply work: opening a blank project, viewing assets and keeping controls usable in a compact window.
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
