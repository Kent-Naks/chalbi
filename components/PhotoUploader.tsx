"use client";

import { useEffect, useRef, useState } from "react";
import { PHOTO_CATEGORIES, REQUIRED_PHOTO_CATEGORIES } from "../lib/data";

export type UploadPhoto = { id: string; file: File; url: string; category: string };

export const MIN_PHOTOS = 5;
const MAX_PHOTOS = 20;
const MAX_MB = 8;

export default function PhotoUploader({ photos, onChange, error }: {
  photos: UploadPhoto[];
  onChange: (next: UploadPhoto[]) => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [notice, setNotice] = useState("");

  // Release preview URLs when the uploader goes away.
  const latest = useRef(photos);
  useEffect(() => { latest.current = photos; }, [photos]);
  useEffect(() => () => latest.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  function add(files: FileList | File[]) {
    const incoming = Array.from(files);
    const problems: string[] = [];
    const accepted: UploadPhoto[] = [];
    for (const file of incoming) {
      if (!file.type.startsWith("image/")) { problems.push(`${file.name} is not an image`); continue; }
      if (file.size > MAX_MB * 1024 * 1024) { problems.push(`${file.name} is over ${MAX_MB} MB`); continue; }
      if (photos.length + accepted.length >= MAX_PHOTOS) { problems.push(`Only ${MAX_PHOTOS} photos are allowed`); break; }
      if ([...photos, ...accepted].some((p) => p.file.name === file.name && p.file.size === file.size)) continue; // same file twice
      accepted.push({ id: `${file.name}-${file.size}-${file.lastModified}`, file, url: URL.createObjectURL(file), category: "" });
    }
    setNotice(problems.join(". "));
    if (accepted.length) onChange([...photos, ...accepted]);
  }

  function remove(id: string) {
    const gone = photos.find((p) => p.id === id);
    if (gone) URL.revokeObjectURL(gone.url);
    onChange(photos.filter((p) => p.id !== id));
  }

  function setCategory(id: string, category: string) {
    onChange(photos.map((p) => (p.id === id ? { ...p, category } : p)));
  }

  function makeCover(id: string) {
    const pick = photos.find((p) => p.id === id);
    if (pick) onChange([pick, ...photos.filter((p) => p.id !== id)]);
  }

  const uncategorised = photos.filter((p) => !p.category).length;

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition ${drag ? "border-[#ff385c] bg-[#fff8f9]" : error ? "border-[#c13515]" : "border-gray-300"}`}
      >
        <p className="font-semibold text-gray-900">Drag photos here</p>
        <p className="text-sm text-gray-500 mt-1">or</p>
        <button type="button" onClick={() => inputRef.current?.click()} className="mt-3 border border-gray-900 rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-gray-50">Choose photos</button>
        <input ref={inputRef} type="file" accept="image/*" multiple className="sr-only" aria-label="Upload photos" onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ""; }} />
        <p className="text-xs text-gray-500 mt-4">At least {MIN_PHOTOS} photos, up to {MAX_PHOTOS}. JPG or PNG, {MAX_MB} MB each. Label every photo so guests can find what they need.</p>
      </div>

      <div className="mt-4 rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 text-sm">
        <p className="font-semibold text-gray-900">Guests must be able to see exactly what they are booking. Your photos need:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {REQUIRED_PHOTO_CATEGORIES.map((c) => {
            const has = photos.some((p) => p.category === c);
            return (
              <li key={c} className={`px-3 py-1 rounded-full text-[13px] font-semibold border ${has ? "bg-[#ecf8f0] border-[#b7e3c6] text-[#1d6b3a]" : "bg-white border-gray-300 text-gray-700"}`}>
                {has ? "✓" : "○"} At least one {c.toLowerCase()} photo
              </li>
            );
          })}
        </ul>
      </div>

      {notice && <p role="status" className="text-sm text-[#c13515] mt-3">{notice}</p>}

      {photos.length > 0 && (
        <>
          <p className="text-sm text-gray-600 mt-5 mb-3">
            {photos.length} photo{photos.length === 1 ? "" : "s"}
            {photos.length < MIN_PHOTOS ? ` · add ${MIN_PHOTOS - photos.length} more` : ""}
            {uncategorised ? ` · ${uncategorised} still need a category` : " · all labelled ✓"}
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {photos.map((p, i) => (
              <li key={p.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="relative aspect-[4/3] bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt={p.category ? `${p.category} photo` : "Uploaded photo"} className="absolute inset-0 w-full h-full object-cover" />
                  {i === 0 && <span className="absolute top-2 left-2 bg-white text-[11px] font-semibold px-2 py-1 rounded-full shadow-sm">Cover photo</span>}
                  <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.file.name}`} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white text-sm hover:bg-black/80">✕</button>
                </div>
                <div className="p-2.5 grid gap-2">
                  <select
                    value={p.category}
                    onChange={(e) => setCategory(p.id, e.target.value)}
                    aria-label={`Category for ${p.file.name}`}
                    aria-invalid={!p.category}
                    className={`w-full border rounded-lg px-2 py-2 text-sm ${p.category ? "border-gray-300" : "border-[#c13515]"}`}
                  >
                    <option value="">Choose category…</option>
                    {PHOTO_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {i !== 0 && <button type="button" onClick={() => makeCover(p.id)} className="text-xs font-semibold underline text-left text-gray-600">Make cover photo</button>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
