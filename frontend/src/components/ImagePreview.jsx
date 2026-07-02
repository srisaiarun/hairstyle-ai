import React from 'react';

export default function ImagePreview({ previewUrl }) {
  if (!previewUrl) {
    return (
      <div className="flex h-64 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/70 text-sm text-slate-500">
        Your uploaded image preview will appear here.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 shadow-xl shadow-black/20">
      <img src={previewUrl} alt="Uploaded preview" className="h-64 w-full object-cover" />
    </div>
  );
}
