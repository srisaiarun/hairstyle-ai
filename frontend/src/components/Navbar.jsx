import React from 'react';

export default function Navbar() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-tight text-white">Hairstyle AI</p>
          <p className="text-sm text-slate-400">Face-based hairstyle recommendations</p>
        </div>
        <a href="#upload" className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20">
          Try it now
        </a>
      </div>
    </header>
  );
}
