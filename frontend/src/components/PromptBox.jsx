import React from 'react';

export default function PromptBox({ prompt, setPrompt }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
      <label className="text-sm font-medium text-slate-200" htmlFor="hairstyle-prompt">
        Hairstyle prompt
      </label>
      <textarea
        id="hairstyle-prompt"
        rows="4"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="e.g. wolf cut, korean hairstyle, short curly fade"
        className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-cyan-400"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {['wolf cut', 'korean hairstyle', 'short curly fade', 'formal office hairstyle'].map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setPrompt(example)}
            className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-white"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
