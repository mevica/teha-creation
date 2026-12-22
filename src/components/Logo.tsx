import { useId } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site';

/** The Teha Creation "TC" mark, redrawn as a crisp vector from the original logo. */
export function LogoMark({ className = 'size-10' }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`${site.name} logo`}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A5BE0" />
          <stop offset="1" stopColor="#172C82" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF5A60" />
          <stop offset="1" stopColor="#B5161E" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="white" stroke={`url(#${id}b)`} strokeWidth="5" />
      <path d="M20 24H60L57.5 35H46V69Q47.5 76 57 79H33.5V35H20Z" fill={`url(#${id}b)`} />
      <path d="M74.2 38.2A19 19 0 1 0 74.2 67.8" fill="none" stroke={`url(#${id}r)`} strokeWidth="11" />
    </svg>
  );
}

export function Logo({ showTagline = false, className = '' }: { showTagline?: boolean; className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label={`${site.name} home`}>
      <LogoMark className="size-10 shrink-0 transition-transform duration-500 group-hover:rotate-[360deg]" />
      <span className="leading-none">
        <span className="block text-xl font-bold tracking-[-0.03em] whitespace-nowrap">
          Teha <span className="text-accent-2">Creation</span>
        </span>
        {showTagline && <span className="mt-1 block text-[11px] tracking-[0.18em] text-muted uppercase">{site.tagline}</span>}
      </span>
    </Link>
  );
}
