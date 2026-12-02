import React, { useId } from 'react';

export function OrcidIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#A6CE39" />
      <circle cx="8.15" cy="7.45" r="1.15" fill="#FFFFFF" />
      <rect x="7.15" y="9.85" width="2" height="7.5" fill="#FFFFFF" />
      <path
        d="M11.15 9.85h3.15c2.55 0 4.35 1.55 4.35 3.75s-1.8 3.75-4.35 3.75h-3.15v-7.5Zm2 1.7v4.1h1.1c1.45 0 2.35-.78 2.35-2.05s-.9-2.05-2.35-2.05h-1.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GoogleScholarIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5L2 9.2L12 15.8L22 9.2L12 2.5Z" fill="#4285F4" />
      <path d="M12 2.5L2 9.2L12 12.2V2.5Z" fill="#3367D6" />
      <path
        d="M6.2 12.2V16.8C6.2 18.8 8.8 20.5 12 20.5C15.2 20.5 17.8 18.8 17.8 16.8V12.2L12 16L6.2 12.2Z"
        fill="#76A7FA"
      />
      <path d="M20.8 10V16.2" stroke="#3367D6" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="20.8" cy="16.8" r="1.15" fill="#4285F4" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#0A66C2" />
      <circle cx="7.2" cy="7.3" r="1.45" fill="#FFFFFF" />
      <rect x="5.95" y="10.1" width="2.5" height="8" fill="#FFFFFF" />
      <path
        d="M10.45 10.1h2.4v1.12h.03c.35-.66 1.24-1.36 2.58-1.36 2.72 0 3.24 1.76 3.24 4.08v4.16h-2.5v-3.7c0-.9-.02-2.04-1.26-2.04-1.26 0-1.45.98-1.45 1.98v3.76h-2.5v-8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }) {
  const gradId = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="28%" cy="105%" r="125%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="28%" stopColor="#FA7E1E" />
          <stop offset="56%" stopColor="#D62976" />
          <stop offset="82%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </radialGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill={`url(#${gradId})`} />
      <rect
        x="5.3"
        y="5.3"
        width="13.4"
        height="13.4"
        rx="3.8"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="3.2" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="16.1" cy="7.9" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}
