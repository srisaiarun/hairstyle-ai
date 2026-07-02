import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Hairstyle AI © 2026 — a modern hairstyle recommendation and try-on concept.</p>
        <p>Built with React, FastAPI, and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
