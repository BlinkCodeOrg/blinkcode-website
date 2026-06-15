import { ArrowUpRight, Github } from 'lucide-react';
import { siteConfig } from '../siteConfig';

export default function GithubSection() {
  return (
    <section id="open-source" className="overflow-hidden border-y border-white/[0.07] bg-[#0d1119] py-24 text-white sm:py-32">
      <div className="site-shell grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="label text-[#78a6ff]">Open source / Apache 2.0</p>
          <h2 className="section-title mt-7 max-w-5xl">
            Built in public.
            <span className="block stroke-word">Owned by nobody.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-8 text-white/50">
            Inspect every line. Track every release. Report what breaks. Fork it, reshape it, and make BlinkCode fit your own workflow.
          </p>
          <a href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer" className="button-accent mt-8">
            <Github className="h-4 w-4" /> Open GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="mt-20 whitespace-nowrap text-[clamp(5rem,14vw,13rem)] font-semibold leading-none tracking-[-0.07em] text-white/[0.035]">
        CLONE / BUILD / CHANGE / SHIP
      </div>
    </section>
  );
}
