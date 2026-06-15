import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="border-t border-white/[0.08] bg-[radial-gradient(circle_at_80%_20%,rgba(79,140,255,0.22),transparent_38%),#10141d] py-24 text-white sm:py-32">
      <div className="site-shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label text-white/60">Ready when you are</p>
            <h2 className="section-title mt-7 max-w-5xl">Open your project. Everything else is already there.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link to="/download" className="button-light">
              <Download className="h-4 w-4" /> Download
            </Link>
            <Link to="/product" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold hover:bg-white/10">
              Product tour <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
