import { Maximize2, Play } from 'lucide-react';
import { Reveal } from './Reveal';
import { imageLabel, thumb, type Project, type ProjectVideo } from '../data/projects';

/**
 * A project's images in a dense masonry grid (2 → 3 → 4 columns), grouped into
 * titled sections when the project has them. Clicking an image opens the lightbox.
 */
export function ProjectGallery({ project, onOpen }: { project: Project; onOpen: (index: number) => void }) {
  const groups = project.sections ?? (project.gallery.length ? [{ title: '', images: project.gallery }] : []);
  const starts = groups.map((_, i) => groups.slice(0, i).reduce((n, g) => n + g.images.length, 0));

  return (
    <div className="space-y-16 sm:space-y-20">
      {groups.map((group, gi) => (
        <section key={group.title || 'gallery'} aria-label={group.title || `${project.title} gallery`}>
          {group.title && (
            <Reveal className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-4 sm:mb-8">
              <h3 className="text-h3">{group.title}</h3>
              <span className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-soft">
                {group.images.length} {group.images.length === 1 ? 'image' : 'images'}
              </span>
            </Reveal>
          )}
          <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
            {group.images.map((src, i) => {
              const label = imageLabel(src);
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => onOpen(starts[gi] + i)}
                  className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:mb-4"
                  aria-label={`Open ${label}`}
                >
                  <img
                    src={thumb(src)}
                    alt={`${project.title}: ${label}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy/85 to-transparent p-3 pt-10 text-left text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="line-clamp-2">{label}</span>
                    <Maximize2 className="size-3.5 shrink-0" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ProjectVideos({ videos, title = 'Video' }: { videos: ProjectVideo[]; title?: string }) {
  return (
    <section aria-label={title}>
      <Reveal className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-4 sm:mb-8">
        <h3 className="flex items-center gap-3 text-h3">
          <span className="grid size-9 place-items-center rounded-full bg-brand-red text-white shadow-glow-red">
            <Play className="size-4 fill-current" />
          </span>
          {title}
        </h3>
        <span className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted shadow-soft">
          {videos.length} {videos.length === 1 ? 'video' : 'videos'}
        </span>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((v) => (
          <figure key={v.src} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <video src={v.src} poster={v.poster} controls preload="none" playsInline className="aspect-square w-full bg-black object-cover" />
            <figcaption className="px-3 py-2.5 text-xs font-medium text-muted sm:text-sm">{v.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
