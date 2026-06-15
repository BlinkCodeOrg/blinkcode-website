import { ArrowRight, Braces, Bug, Files, GitBranch, Search, SquareTerminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import editorImage from '../assets/editor-clean.webp';
import settingsImage from '../assets/settings-clean.webp';
import terminalImage from '../assets/terminal-clean.webp';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const tools = [
  { icon: Files, name: 'Explorer', text: 'Project structure and file operations without leaving the workspace.' },
  { icon: Search, name: 'Search', text: 'Navigate files, symbols, commands, lines, and project-wide matches.' },
  { icon: Braces, name: 'Editor', text: 'Monaco editing with language services, diagnostics, and formatting.' },
  { icon: SquareTerminal, name: 'Terminal', text: 'Multiple persistent terminal sessions attached to the project.' },
  { icon: GitBranch, name: 'Source control', text: 'Git status and changes visible directly beside files.' },
  { icon: Bug, name: 'Debugger', text: 'Launch, pause, inspect, step, and understand running code.' },
];

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-[#090b10] text-white">
      <Navbar />
      <main>
        <section className="dot-field overflow-hidden py-20 sm:py-28">
          <div className="site-shell">
            <p className="label text-[#6c63ff]">Product tour</p>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
              <h1 className="display-title max-w-5xl">One place for the whole development loop.</h1>
              <p className="pb-3 text-lg leading-8 text-white/50">
                BlinkCode connects the tools around your code instead of making each one feel like a separate mode.
              </p>
            </div>
            <div className="relative mt-16">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#4f8cff]/30 blur-sm" />
              <img src={editorImage} alt="BlinkCode workspace" className="relative w-full rounded-xl border-[7px] border-[#1b202b] shadow-[0_40px_100px_rgba(0,0,0,0.45)]" />
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-[#0d1016] py-24 text-white sm:py-32">
          <div className="site-shell">
            <p className="label text-[#78a6ff]">Six tools / one rhythm</p>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map(({ icon: Icon, name, text }, index) => (
                <article key={name} className="min-h-64 bg-[#0d1016] p-8">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#78a6ff]" />
                    <span className="font-mono text-xs text-white/20">0{index + 1}</span>
                  </div>
                  <h2 className="mt-16 text-2xl font-semibold tracking-[-0.04em]">{name}</h2>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/40">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-36">
          <div className="site-shell grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="label text-[#6c63ff]">Run without leaving</p>
              <h2 className="section-title mt-7">The terminal lives next to the work.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/50">
                Start servers, run tests, inspect logs, and keep multiple shells close to the files you are changing.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-y-5 inset-x-1 -rotate-2 rounded-2xl bg-[#4f8cff]/20 sm:-inset-5" />
              <img src={terminalImage} alt="BlinkCode terminal" className="relative w-full rounded-xl border border-white/10 shadow-2xl" />
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.07] bg-[#10141d] py-24 sm:py-36">
          <div className="site-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <img src={settingsImage} alt="BlinkCode settings" className="w-full rounded-xl border border-white/10 shadow-2xl" />
            <div>
              <p className="label text-[#554cff]">Designed to disappear</p>
              <h2 className="section-title mt-7">Settings that feel like part of the editor.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/50">
                Clear controls, consistent pickers, keyboard shortcuts, themes, and layout options without a maze of nested dialogs.
              </p>
              <Link to="/download" className="button-accent mt-8">Get BlinkCode <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
