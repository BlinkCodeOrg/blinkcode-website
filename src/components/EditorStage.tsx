import { Command, GitBranch, Play, Search } from 'lucide-react';
import editorImage from '../assets/editor-clean.webp';

export default function EditorStage() {
  return (
    <div className="relative">
      <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-[#4f8cff]/30 blur-sm sm:-left-8 sm:-top-8 sm:h-32 sm:w-32" />
      <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-[#6c63ff] sm:-bottom-10 sm:-right-10 sm:h-40 sm:w-40" />

      <div className="editor-window relative">
        <div className="flex h-11 items-center border-b border-white/[0.08] bg-[#111318] px-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b64]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f1bb4b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#41c778]" />
          </div>
          <div className="mx-auto flex items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.035] px-4 py-1.5 text-[10px] text-white/45">
            <Command className="h-3 w-3" />
            BlinkCode workspace
          </div>
          <div className="w-[42px]" />
        </div>
        <img src={editorImage} alt="BlinkCode editor workspace" className="block w-full" />

        <div className="command-card absolute left-1/2 top-[18%] hidden w-[min(430px,44%)] -translate-x-1/2 md:block">
          <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
            <Search className="h-4 w-4 text-white/35" />
            <span className="text-xs text-white/55">Search files, commands and symbols</span>
            <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/30">Ctrl P</span>
          </div>
          <div className="p-1.5">
            <div className="flex items-center gap-3 rounded-md bg-[#6c63ff] px-3 py-2.5 text-xs text-white">
              <Play className="h-3.5 w-3.5" />
              Run current project
              <span className="ml-auto text-[10px] text-white/60">Debug</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2.5 text-xs text-white/45">
              <GitBranch className="h-3.5 w-3.5" />
              Open source control
            </div>
          </div>
        </div>
      </div>

      <div className="floating-chip -left-2 top-[24%] hidden lg:flex">
        <span className="h-2 w-2 rounded-full bg-[#69a0ff]" />
        LSP ready
      </div>
      <div className="floating-chip -right-3 bottom-[18%] hidden lg:flex">
        <GitBranch className="h-3.5 w-3.5 text-[#a9a3ff]" />
        main · clean
      </div>
    </div>
  );
}
