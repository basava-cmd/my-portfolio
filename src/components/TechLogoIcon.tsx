export function TechLogoIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key === 'c') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M16 3L27.5 9.5v13L16 29 4.5 22.5v-13L16 3z"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M20.2 12.2a5.5 5.5 0 100 7.6"
          stroke="var(--accent-primary)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === 'python') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M15.8 4c-4.5 0-4.2 1.9-4.2 1.9v2.9h4.3v1H9.8S6 9.3 6 14.3s3.3 4.8 3.3 4.8h2v-2.4s-.1-3.3 3.2-3.3h5.4s3 .1 3-2.9V7.1S23.4 4 15.8 4z"
          stroke="var(--accent-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16.2 28c4.5 0 4.2-1.9 4.2-1.9v-2.9h-4.3v-1h6.1s3.8.5 3.8-4.5-3.3-4.8-3.3-4.8h-2v2.4s.1 3.3-3.2 3.3h-5.4s-3-.1-3 2.9v3.4S8.6 28 16.2 28z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="13.5" cy="7.2" r="0.9" fill="currentColor" />
        <circle cx="18.5" cy="24.8" r="0.9" fill="currentColor" />
      </svg>
    );
  }

  if (key === 'html') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M6 5h20l-1.8 19.2L16 27l-8.2-2.8L6 5z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M21 10.5H11l.4 4.5h9.2l-.6 6.2-4 1.3-4-1.3-.2-2.4"
          stroke="var(--accent-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M6 5h20l-1.8 19.2L16 27l-8.2-2.8L6 5z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 10.5h11l-1 4.5h-7.5m7.5 0l-.5 6.2-4 1.3-4-1.3-.2-2.2"
          stroke="var(--accent-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === 'sql') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="8" rx="9" ry="3.5" stroke="var(--accent-primary)" strokeWidth="1.75" />
        <path
          d="M7 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M7 16v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-8"
          stroke="currentColor"
          strokeWidth="1.75"
        />
      </svg>
    );
  }

  if (key.includes('artificial intelligence') || key.includes('machine learning')) {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <circle cx="8" cy="10" r="2.2" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <circle cx="8" cy="22" r="2.2" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="24" cy="10" r="2.2" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <circle cx="24" cy="22" r="2.2" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <path
          d="M10 11l4 3.5M10 21l4-3.5M18 14.5l4-3.5M18 17.5l4 3.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === 'vs code') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M22 5l5 2.4v17.2L22 27l-11-9.5L6.5 21 4.5 19.5l4.2-3.5-4.2-3.5L6.5 11l4.5 3.5L22 5z"
          stroke="var(--accent-primary)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M22 5v22" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key === 'git') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M16 4.5L27.5 16 16 27.5 4.5 16 16 4.5z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="13" cy="13" r="1.8" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <circle cx="13" cy="20" r="1.8" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <circle cx="19.5" cy="16.5" r="1.8" stroke="var(--accent-primary)" strokeWidth="1.6" />
        <path d="M13 14.8v3.4M14.5 14l3.5 1.8" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key === 'github') {
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M16 4.5a11.5 11.5 0 00-3.6 22.4c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0016 4.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="var(--accent-primary)" strokeWidth="1.75" />
      <path d="M12 16h8M16 12v8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
