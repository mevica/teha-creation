import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ButtonLink } from '../components/Button';
import { categoryLabels, projects, type Category } from '../data/projects';

type Filter = 'all' | Category;

export function WorkFilters({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const options: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All work' },
    ...(Object.keys(categoryLabels) as Category[]).map((id) => ({ id, label: categoryLabels[id] })),
  ];
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
      {options.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className="relative rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium shadow-soft transition-colors"
        >
          {value === o.id && (
            <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
          )}
          <span className={`relative ${value === o.id ? 'text-bg' : 'text-muted hover:text-ink'}`}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export function useFilteredProjects(list = projects) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? list : list.filter((p) => p.category === filter);
  return { filter, setFilter, visible };
}

export function FeaturedWork() {
  const featured = projects.filter((p) => p.featured);
  const { filter, setFilter, visible } = useFilteredProjects(featured);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={<>Work we are <span className="text-gradient">proud of.</span></>}
            text="A glimpse of the apps, websites and brands we have brought to life."
          />
          <WorkFilters value={filter} onChange={setFilter} />
        </div>

        <motion.div layout className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 flex justify-center">
          <ButtonLink to="/work" variant="outline">
            View all projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
