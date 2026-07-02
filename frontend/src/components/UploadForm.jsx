import React from 'react';

export default function UploadForm({ selectedFile, onFileChange, error }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-white">Upload your face photo</h2>
        <p className="mt-2 text-sm text-slate-400">
          Choose one clear portrait so the recommendations and hairstyle variants stay relevant.
        </p>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/40 bg-slate-950/70 px-6 py-10 text-center transition hover:border-cyan-300 hover:bg-slate-900">
        <input type="file" accept="image/*" className="hidden" onChange={onFileChange} />
        <div className="rounded-full bg-cyan-500/15 p-3 text-cyan-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 16.5V7.25A2.25 2.25 0 015.25 5h13.5A2.25 2.25 0 0121 7.25v9.25m-18 0a2.25 2.25 0 002.25 2.25h13.5a2.25 2.25 0 002.25-2.25M8 11l3-3 3 3m-3-3v8" />
          </svg>
        </div>
        <p className="mt-4 text-sm font-medium text-white">Click to upload an image</p>
        <p className="mt-1 text-xs text-slate-500">PNG, JPG, WEBP supported</p>
      </label>

      {selectedFile && (
        <p className="mt-4 text-sm text-emerald-400">Selected: {selectedFile.name}</p>
      )}

      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
    </div>
  );
}
