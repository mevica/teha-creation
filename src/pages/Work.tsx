import { AnimatePresence, motion } from 'motion/react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { ProjectCard } from '../components/ProjectCard';
import { WorkFilters, useFilteredProjects } from '../sections/FeaturedWork';
import { CallToAction } from '../sections/CallToAction';

export default function Work() {
  usePageMeta('Our Work', 'Explore apps, websites, logos and brand identities designed and built by Teha Creation.');
  const { filter, setFilter, visible } = useFilteredProjects();

  return (
    <>
      <PageBanner
        image="/images/brand/showcase-banner.webp"
        imagePosition="75% center"
        crumb="Work"
        eyebrow="Portfolio"
        title={<>Ideas, <span className="text-gradient">brought to life.</span></>}
        text="Mobile apps, websites, logos and marketing materials — each crafted with care for the people who use them."
      />
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <WorkFilters value={filter} onChange={setFilter} />
          <motion.div layout className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
