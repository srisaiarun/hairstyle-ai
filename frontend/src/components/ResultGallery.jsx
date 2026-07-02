import React from 'react';

export default function ResultGallery({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
      <div className="mb-5">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Generated looks</p>
        <h2 className="text-xl font-semibold text-white">Styled hairstyle variations</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
            <img src={item.image_url} alt={item.title} className="h-56 w-full object-cover" />
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.hairstyle_name || item.prompt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
