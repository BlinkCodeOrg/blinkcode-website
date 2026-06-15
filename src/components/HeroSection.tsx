import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../siteConfig';
import EditorStage from './EditorStage';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-field absolute inset-0 opacity-35" />
      <div className="site-shell relative pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.38fr] lg:items-end">
          <div>
            <p className="label mb-8 text-[#6c63ff]">Desktop code editor / v{siteConfig.version}</p>
            <h1 className="display-title max-w-[1050px]">
              Code at
              <span className="block">
                the speed of <span className="stroke-word">thought.</span>
              </span>
            </h1>
          </div>
          <div className="pb-2 lg:pb-5">
            <p className="text-lg leading-8 text-white/50">
              A fast, focused workspace where editing, terminal, Git, search, and debugging feel like one continuous action.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link to="/download" className="button-accent">
                <Download className="h-4 w-4" /> Download
              </Link>
              <Link to="/product" className="button-line">
                Explore product <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-24"><EditorStage /></div>

        <a href="#features" className="mt-9 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/55 hover:text-white">
          What is inside <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
