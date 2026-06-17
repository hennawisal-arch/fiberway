import React from 'react';
import './FabricVisual.css';

// Curated, free-to-use photography (Unsplash License: free for commercial
// use, no attribution required) standing in for this client's own product
// and factory photography. Swap any of these for the client's real photos
// once available — just replace the URL string, the component API doesn't
// change. Each credit is left in a comment for traceability.
const PHOTOS = {
  factory: 'https://images.unsplash.com/photo-1741183392804-a37864e6a6d9?fm=jpg&q=80&w=1200&auto=format&fit=crop', // Photo by EqualStock, Unsplash License
  knitwear: 'https://images.unsplash.com/photo-1646270968349-dafd9f758e93?fm=jpg&q=80&w=1200&auto=format&fit=crop', // Photo by Meg MacDonald, Unsplash License
  rack: 'https://images.unsplash.com/photo-1632194978058-4f2f48bc68c2?fm=jpg&q=80&w=1200&auto=format&fit=crop', // Photo by Greg Rosenke, Unsplash License
  fabricRolls: 'https://images.unsplash.com/photo-1771098206650-81d713e2e2b9?fm=jpg&q=80&w=1200&auto=format&fit=crop', // Photo by Bernd Dittrich, Unsplash License
  foldedDetail: 'https://images.unsplash.com/photo-1716951984700-64ea15a06f13?fm=jpg&q=80&w=1200&auto=format&fit=crop', // Photo by TuanAnh Blue, Unsplash License
};
// Original, generated SVG illustrations used as a fallback/alternate style
// for spots where a photo isn't yet assigned. Never sourced from any
// uploaded or scraped image.
const VARIANTS = {
  folded: (
    <svg viewBox="0 0 200 200" fill="none">
      <rect width="200" height="200" fill="#EDE6D6" />
      <rect x="30" y="60" width="140" height="28" rx="4" fill="#3D4A30" />
      <rect x="30" y="94" width="140" height="28" rx="4" fill="#A8714F" />
      <rect x="30" y="128" width="140" height="28" rx="4" fill="#8A9A7E" />
      <rect x="140" y="60" width="30" height="96" fill="#FAF8F3" opacity="0.3" />
    </svg>
  ),
  thread: (
    <svg viewBox="0 0 200 200" fill="none">
      <rect width="200" height="200" fill="#EDE6D6" />
      <circle cx="70" cy="80" r="26" fill="#A8714F" />
      <circle cx="70" cy="80" r="26" fill="none" stroke="#FAF8F3" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="135" cy="120" r="22" fill="#3D4A30" />
      <circle cx="135" cy="120" r="22" fill="none" stroke="#FAF8F3" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="100" cy="150" r="18" fill="#8A9A7E" />
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 200 200" fill="none">
      <rect width="200" height="200" fill="#FAF8F3" />
      <path d="M60 60 L130 60 L150 100 L130 140 L60 140 Z" fill="#3D4A30" />
      <circle cx="75" cy="100" r="6" fill="#FAF8F3" />
      <line x1="60" y1="60" x2="40" y2="40" stroke="#A8714F" strokeWidth="3" />
    </svg>
  ),
};

// variant accepts either a photo key ('factory' | 'knitwear' | 'rack' |
// 'fabricRolls' | 'foldedDetail') or an SVG illustration key ('folded' |
// 'thread' | 'tag').
export default function FabricVisual({ variant = 'folded', label }) {
  if (PHOTOS[variant]) {
    return (
      <div className="fabric-visual fabric-visual--photo">
        <img src={PHOTOS[variant]} alt={label || ''} loading="lazy" />
      </div>
    );
  }

  const svg = VARIANTS[variant] || VARIANTS.folded;
  return (
    <div className="fabric-visual" role="img" aria-label={label || 'Decorative textile illustration'}>
      {svg}
    </div>
  );
}

