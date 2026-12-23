import { useState } from 'react';
import { Lock, Monitor, RotateCw, Smartphone } from 'lucide-react';
import { ViewWebsiteButton } from './ProjectActions';

type Device = 'desktop' | 'mobile';

/**
 * A live, scrollable preview of a website inside a browser window.
 * The homepage screenshot shows while the real site loads.
 */
export function LivePreview({ url, poster, title }: { url: string; poster: string; title: string }) {
  const [device, setDevice] = useState<Device>('desktop');
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const host = new URL(url).host;

  const reload = () => {
    setLoaded(false);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-lift">
      {/* browser bar */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3 sm:px-5">
        <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted shadow-soft">
          <Lock className="size-3.5 shrink-0 text-emerald-600" />
          <span className="truncate">{host}</span>
          <button type="button" onClick={reload} className="ml-auto shrink-0 rounded-full p-1 transition-colors hover:text-ink" aria-label="Reload preview">
            <RotateCw className="size-3.5" />
          </button>
        </div>
        <div className="hidden items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-soft md:flex" role="group" aria-label="Preview size">
          {(
            [
              ['desktop', Monitor, 'Desktop'],
              ['mobile', Smartphone, 'Mobile'],
            ] as const
          ).map(([d, Icon, label]) => (
            <button
              key={d}
              type="button"
              onClick={() => setDevice(d)}
              aria-pressed={device === d}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                device === d ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
              }`}
            >
              <Icon className="size-3.5" /> {label}
            </button>
          ))}
        </div>
        <span className="hidden shrink-0 sm:block">
          <ViewWebsiteButton href={url} size="sm" />
        </span>
      </div>

      {/* viewport */}
      <div className={`relative bg-surface-2 ${device === 'mobile' ? 'bg-grid py-8' : ''}`}>
        <div
          className={`relative mx-auto overflow-hidden bg-white transition-[width,border-radius] duration-500 ${
            device === 'mobile' ? 'w-[390px] max-w-full rounded-[2.25rem] border-[10px] border-navy shadow-lift' : 'w-full'
          }`}
        >
          {!loaded && (
            <div className="absolute inset-0 z-10">
              <img src={poster} alt={`${title} homepage`} className="size-full object-cover object-top" />
              <div className="absolute inset-0 grid place-items-center bg-navy/30 backdrop-blur-[2px]">
                <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-navy shadow-lift">
                  <span className="size-4 animate-spin rounded-full border-2 border-navy/20 border-t-brand-red" />
                  Loading live preview…
                </span>
              </div>
            </div>
          )}
          <iframe
            key={reloadKey}
            src={url}
            title={`${title} — live website preview`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            referrerPolicy="no-referrer"
            className={`block w-full border-0 ${device === 'mobile' ? 'h-[min(720px,70svh)]' : 'h-[min(780px,72svh)] min-h-[420px]'}`}
          />
        </div>
      </div>

      {/* footer call to action */}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-line px-5 py-5 sm:flex-row sm:items-center sm:px-7">
        <p className="text-sm text-muted">
          This is the real <span className="font-semibold text-ink">{title}</span> website: scroll and click around, or open it in a new tab.
        </p>
        <ViewWebsiteButton href={url} />
      </div>
    </div>
  );
}
