import { ArrowRight, Check, Download, Github, Monitor, PackageOpen } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ReleaseHighlights from '../components/ReleaseHighlights';
import { siteConfig } from '../siteConfig';

const benefits = ['Windows x64', 'Free and open source', 'Complete desktop workspace'];

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#090b10] text-white">
      <Navbar />
      <main>
        <section className="dot-field py-20 sm:py-28">
          <div className="site-shell">
            <p className="label text-[#6c63ff]">Version {siteConfig.version}</p>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
              <h1 className="display-title max-w-5xl">Your next workspace is ready.</h1>
              <div>
                <p className="text-lg leading-8 text-white/50">Choose the installer for everyday use or the portable package for a setup-free copy.</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  {benefits.map((item) => <span key={item} className="flex items-center gap-2 text-xs font-semibold"><Check className="h-4 w-4 text-[#6c63ff]" />{item}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 sm:pb-36">
          <div className="site-shell grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[28px] border border-[#4f8cff]/25 bg-[radial-gradient(circle_at_90%_0%,rgba(79,140,255,0.25),transparent_38%),#121620] p-7 text-white sm:p-10">
              <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#4f8cff]/20 blur-md" />
              <Monitor className="relative h-8 w-8" />
              <p className="label relative mt-16 text-white/55">Recommended</p>
              <h2 className="relative mt-4 text-5xl font-semibold tracking-[-0.06em]">Windows installer</h2>
              <p className="relative mt-5 max-w-lg leading-7 text-white/65">Standard installation with shortcuts and Start menu integration.</p>
              <div className="relative mt-10 rounded-xl bg-black/15 px-4 py-3 font-mono text-xs text-white/70">{siteConfig.setupName}</div>
              <a href={siteConfig.setupUrl} className="button-light relative mt-5 w-full">
                <Download className="h-4 w-4" /> Download installer
              </a>
            </article>

            <article className="rounded-[28px] border border-white/10 bg-[#121620] p-7 sm:p-10">
              <PackageOpen className="h-8 w-8 text-[#6c63ff]" />
              <p className="label mt-16 text-white/35">No installation</p>
              <h2 className="mt-4 text-5xl font-semibold tracking-[-0.06em]">Portable build</h2>
              <p className="mt-5 max-w-lg leading-7 text-white/45">Run BlinkCode directly or keep a copy on removable storage.</p>
              <div className="mt-10 rounded-xl border border-white/[0.06] bg-white/[0.035] px-4 py-3 font-mono text-xs text-white/45">{siteConfig.portableName}</div>
              <a href={siteConfig.portableUrl} className="button-accent mt-5 w-full">
                <Download className="h-4 w-4" /> Download portable
              </a>
            </article>
          </div>
        </section>

        <ReleaseHighlights />

        <section className="border-t border-white/[0.07] bg-[#0d1119] py-20">
          <div className="site-shell flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="label">Need another version?</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">Every release lives on GitHub.</h2>
            </div>
            <a href={siteConfig.releasesUrl} target="_blank" rel="noreferrer" className="button-accent w-fit">
              <Github className="h-4 w-4" /> Browse releases <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
