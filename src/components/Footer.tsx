import { Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../siteConfig';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#080a0e] py-12 text-white">
      <div className="site-shell flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2.5 font-bold">
            <img src="/icon-192.png" alt="" width="25" height="25" className="h-[25px] w-[25px]" />
            BlinkCode
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/35">A focused open-source desktop workspace for modern code.</p>
          <p className="mt-6 text-xs text-white/20">© 2026 BlinkCode / Apache 2.0</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm text-white/45">
          <Link to="/product" className="hover:text-white">Product</Link>
          <Link to="/docs/extensions/overview" className="hover:text-white">Docs</Link>
          <Link to="/download" className="hover:text-white">Download</Link>
          <a href={siteConfig.releasesUrl} target="_blank" rel="noreferrer" className="hover:text-white">Releases</a>
          <a href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white"><Github className="h-4 w-4" /> GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
