import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { categoryLabels, thumb, type Project } from '../data/projects';
import { ProjectActions } from './ProjectActions';

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  // 3D tilt that follows the cursor
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(mx, [0, 1], ['0%', '100%']);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="[perspective:1200px]"
    >
      <Link to={`/work/${project.slug}`} className="group block">
        <motion.div
          onMouseMove={onMove}
          onMouseLeave={reset}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] border border-line bg-surface-2 shadow-soft transition-shadow duration-500 group-hover:shadow-lift"
        >
          <img
            src={thumb(project.cover)}
            alt={`${project.title} — ${project.subtitle}`}
            loading="lazy"
            className="size-full object-cover object-left transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* moving glare */}
          <motion.div
            aria-hidden="true"
            style={{ left: glareX }}
            className="pointer-events-none absolute -top-1/2 h-[200%] w-1/3 -translate-x-1/2 rotate-12 bg-white/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy shadow-soft">
            {categoryLabels[project.category]}
          </span>
          <div className="absolute inset-x-5 bottom-5 flex translate-y-4 items-end justify-between gap-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="max-w-[75%] text-sm leading-snug text-white/90">{project.summary}</p>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-red text-white shadow-glow-red">
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </motion.div>
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="text-h3 transition-colors group-hover:text-accent-2">{project.title}</h3>
            <p className="mt-1 text-muted">{project.subtitle}</p>
          </div>
          <span className="mt-1.5 shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold tracking-wider text-muted uppercase shadow-soft">
            {project.type}
          </span>
        </div>
      </Link>
      <ProjectActions project={project} size="sm" className="mt-4 px-1" />
    </motion.article>
  );
}
