import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../siteConfig';

const links = [
  ['Product', '/product'],
  ['Docs', '/docs/extensions/overview'],
  ['Features', '/#features'],
  ['Open source', '/#open-source'],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0c0f15]/90 text-white backdrop-blur-xl">
      <div className="site-shell flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/icon-192.png" alt="" className="h-7 w-7" width="28" height="28" />
          <span className="text-[15px] font-bold tracking-[-0.03em]">BlinkCode</span>
          <span className="hidden rounded-full border border-[#4f8cff]/25 bg-[#4f8cff]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#8fb5ff] sm:inline">Beta</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([label, to]) => <Link key={label} to={to} className="relative py-2 transition after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#6c63ff] after:transition-transform hover:text-[#6c63ff] hover:after:scale-x-100">{label}</Link>)}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/65 hover:border-white/25 hover:text-white">
            <Github className="h-4 w-4" />
          </a>
          <Link to="/download" className="button-accent !px-5 !py-2.5">
            Download <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="site-shell absolute inset-x-0 top-[72px] bg-[#0c0f15] pb-5 md:hidden">
          <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121620] p-2 shadow-xl">
            {links.map(([label, to]) => <Link key={label} to={to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/[0.05] hover:text-white">{label}</Link>)}
            <Link to="/download" onClick={() => setOpen(false)} className="button-accent mt-2">Download for Windows</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
