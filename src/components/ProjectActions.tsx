import { ArrowUpRight, Globe } from 'lucide-react';
import { GooglePlayIcon } from './BrandIcons';
import type { Project } from '../data/projects';

/** Official-style "GET IT ON Google Play" badge. */
export function PlayStoreBadge({ href, size = 'md', className = '' }: { href: string; size?: 'sm' | 'md'; className?: string }) {
  const sm = size === 'sm';
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Get it on Google Play"
      className={`group inline-flex items-center rounded-xl border border-white/25 bg-black text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift ${
        sm ? 'gap-2 px-3 py-1.5' : 'gap-3 px-4 py-2.5'
      } ${className}`}
    >
      <GooglePlayIcon className={`${sm ? 'size-5' : 'size-7'} shrink-0 transition-transform duration-300 group-hover:scale-110`} />
      <span className="text-left leading-none">
        <span className={`block font-medium tracking-wider uppercase ${sm ? 'text-[8px]' : 'text-[10px]'}`}>Get it on</span>
        <span className={`mt-0.5 block font-semibold tracking-tight ${sm ? 'text-sm' : 'text-lg'}`}>Google Play</span>
      </span>
    </a>
  );
}

/** "View website" button for a live site. */
export function ViewWebsiteButton({ href, size = 'md', className = '' }: { href: string; size?: 'sm' | 'md'; className?: string }) {
  const sm = size === 'sm';
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`shine group inline-flex items-center gap-2 rounded-full bg-brand-red font-semibold text-white shadow-glow-red transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-deep ${
        sm ? 'px-4 py-2 text-xs' : 'px-6 py-3.5 text-sm'
      } ${className}`}
    >
      <Globe className={sm ? 'size-3.5' : 'size-4'} />
      View website
      <ArrowUpRight className={`${sm ? 'size-3.5' : 'size-4'} transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
    </a>
  );
}

export const hasActions = (p: Project) => Boolean(p.liveUrl || p.playStoreUrl);

/** The live actions of a project: view the website and/or download the app. */
export function ProjectActions({ project, size = 'md', className = '' }: { project: Project; size?: 'sm' | 'md'; className?: string }) {
  if (!hasActions(project)) return null;
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {project.liveUrl && <ViewWebsiteButton href={project.liveUrl} size={size} />}
      {project.playStoreUrl && <PlayStoreBadge href={project.playStoreUrl} size={size} />}
    </div>
  );
}
