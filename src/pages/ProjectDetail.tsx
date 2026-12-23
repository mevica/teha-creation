import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/Reveal';
import { Lightbox } from '../components/Lightbox';
import { LivePreview } from '../components/LivePreview';
import { ProjectActions } from '../components/ProjectActions';
import { allImages, categoryLabels, getProject, projects } from '../data/projects';
import { ProjectGallery, ProjectVideos } from '../components/ProjectGallery';
import { CallToAction } from '../sections/CallToAction';
import NotFound from './NotFound';

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);
  usePageMeta(project ? `${project.title} — ${project.subtitle}` : 'Project not found', project?.summary);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const images = allImages(project);
  const videos = project.videos ?? [];
  const live = project.liveUrl;
  // Graphic projects go straight from the banner to the overview and gallery: no large cover image.
  const showCover = project.category !== 'graphic';
  const linkCount = (project.links?.length ?? 0) + (live ? 1 : 0) + (project.playStoreUrl ? 1 : 0);

  return (
    <>
      <section className={`dark relative isolate overflow-hidden bg-navy pt-28 text-ink sm:pt-36 short:pt-24 ${showCover ? 'pb-36 sm:pb-44' : 'pb-16 sm:pb-20'} lg:mx-3 lg:mt-3 lg:rounded-[2.25rem]`}>
        <img src={project.cover} alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-50 blur-2xl" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/85 to-navy" />
        <div className="glow absolute inset-0 -z-10" />
        <div className="bg-grid absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-x relative">
          <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-4" /> All work
          </Link>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <span className="eyebrow mt-6 short:mt-4">
              <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-blue-light to-brand-red-light" />
              {categoryLabels[project.category]}
            </span>
            <h1 className="mt-4 text-h1 font-bold short:mt-3">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-lead text-muted short:mt-3">{project.summary}</p>
            <ProjectActions project={project} className="mt-7 short:mt-5" />
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="mt-8 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-sm backdrop-blur-md sm:gap-6 sm:p-7 sm:text-base lg:grid-cols-4 short:mt-6"
          >
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Service</dt>
              <dd className="mt-2">{categoryLabels[project.category]}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Project type</dt>
              <dd className="mt-2">{project.type}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Tools</dt>
              <dd className="mt-2">{project.tools.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Links</dt>
              <dd className="mt-2 space-y-1">
                {live && (
                  <a href={live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-accent-2 hover:underline">
                    {new URL(live).host} <ExternalLink className="size-3.5" />
                  </a>
                )}
                {project.playStoreUrl && (
                  <a href={project.playStoreUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-accent-2 hover:underline">
                    Google Play (Android) <ExternalLink className="size-3.5" />
                  </a>
                )}
                {linkCount > 0 ? (
                  project.links?.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-accent-2 hover:underline">
                      {l.label} <ExternalLink className="size-3.5" />
                    </a>
                  ))
                ) : (
                  <span className="text-muted">Available on request</span>
                )}
              </dd>
            </div>
          </motion.dl>
        </div>
      </section>

      {showCover && (
      <section className="container-x relative z-10 -mt-28 sm:-mt-36">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className={live ? '' : 'overflow-hidden rounded-[2rem] border-4 border-surface bg-surface-2 shadow-lift'}
        >
          {live ? (
            <LivePreview url={live} poster={project.cover} title={project.title} />
          ) : (
            <img src={project.cover} alt={`${project.title} cover`} className="max-h-[80vh] w-full object-cover" />
          )}
        </motion.div>
      </section>
      )}

      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-h2">Overview</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="space-y-6 text-lead text-muted">
              {project.description.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <h3 className="mt-12 text-sm font-semibold tracking-wider uppercase">What we did</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <li key={s} className="rounded-full border border-line bg-surface px-4 py-2 text-sm shadow-soft">{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {!live && (images.length > 0 || videos.length > 0) && (
        <div className="container-x space-y-16 pb-24 sm:space-y-20">
          {videos.length > 0 && <ProjectVideos videos={videos} title={images.length ? 'Video' : 'Videos'} />}
          {images.length > 0 && <ProjectGallery project={project} onOpen={setLightbox} />}
        </div>
      )}

      <nav className="border-t border-line" aria-label="More projects">
        <div className="container-x grid sm:grid-cols-2">
          <Link to={`/work/${prev.slug}`} className="group flex items-center gap-5 border-line py-12 sm:border-r sm:pr-10">
            <ArrowLeft className="size-6 shrink-0 text-muted transition-transform group-hover:-translate-x-1" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Previous</p>
              <p className="mt-1 text-h3 transition-colors group-hover:text-accent-2">{prev.title}</p>
            </div>
          </Link>
          <Link to={`/work/${next.slug}`} className="group flex items-center justify-end gap-5 border-t border-line py-12 text-right sm:border-t-0 sm:pl-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Next project</p>
              <p className="mt-1 text-h3 transition-colors group-hover:text-accent-2">{next.title}</p>
            </div>
            <ArrowRight className="size-6 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </nav>

      <CallToAction />
      {!live && <Lightbox images={images} index={lightbox} title={project.title} onChange={setLightbox} />}
    </>
  );
}
