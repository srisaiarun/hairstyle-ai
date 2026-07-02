import React from 'react';

export default function RecommendationPanel({ data }) {
  if (!data) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Analysis</p>
          <h2 className="text-xl font-semibold text-white">Recommended styles for your face</h2>
        </div>
        <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-200">
          Shape: {data.face_shape}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <h3 className="text-sm font-semibold text-slate-100">Recommended hairstyle names</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.recommendations.map((item) => (
              <span key={item} className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-200">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <h3 className="text-sm font-semibold text-slate-100">Prompt suggestions</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.prompt_suggestions.slice(0, 4).map((item) => (
              <span key={item} className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-100">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-400">{data.notes}</p>
    </div>
  );
}
