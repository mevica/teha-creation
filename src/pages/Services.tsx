import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { Spotlight } from '../components/Effects';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { hasActions } from '../components/ProjectActions';
import { ButtonLink } from '../components/Button';
import { faqs, services, type Service } from '../data/services';
import { projects } from '../data/projects';
import { Process } from '../sections/Process';
import { CallToAction } from '../sections/CallToAction';

function ServiceBlock({ service, flip }: { service: Service; flip: boolean }) {
  // Projects people can open (a live site or an app) come first.
  const related = projects
    .filter((p) => p.category === service.category)
    .sort((a, b) => Number(hasActions(b)) - Number(hasActions(a)))
    .slice(0, 3);
  return (
    <section id={service.id} className={`scroll-mt-24 py-20 sm:py-28 ${flip ? 'bg-surface-2/60' : ''}`}>
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <span className="text-[clamp(4rem,3rem+4vw,7rem)] leading-none font-extrabold tracking-[-0.06em] text-gradient opacity-30">{service.number}</span>
              <div className="mt-4 flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-red text-white shadow-glow-red">
                  <service.icon className="size-6" />
                </span>
                <h2 className="text-h2">{service.title}</h2>
              </div>
              <p className="mt-6 text-lead text-muted">{service.intro}</p>

              <div className={`mt-10 rounded-3xl border border-line p-7 shadow-soft ${flip ? 'bg-bg' : 'bg-surface'}`}>
                <h3 className="text-sm font-semibold tracking-wider uppercase">What you receive</h3>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-muted">
                      <Check className="mt-0.5 size-5 shrink-0 text-accent-2" />
                      {d}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-semibold tracking-wider uppercase">Tools</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.tools.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
                  ))}
                </ul>
              </div>
              <ButtonLink to={`/contact?service=${service.id}`} className="mt-8">
                Request {service.title}
              </ButtonLink>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {service.offerings.map((o, i) => (
                <Reveal key={o.title} delay={(i % 2) * 0.06}>
                  <li className="h-full">
                    <Spotlight color="rgb(36 66 184 / 0.12)" className="card h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-blue/10 text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-white">
                      <o.icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{o.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                    </Spotlight>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-end justify-between gap-6">
              <h3 className="text-h3">Selected {service.title} projects</h3>
              <Link to="/work" className="hidden text-sm font-semibold text-accent-2 hover:underline sm:block">See all work →</Link>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 sm:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<>Questions, <span className="text-gradient">answered.</span></>} text="Anything else on your mind? Reach out — we are happy to talk through your project." />
        </div>
        <ul className="space-y-3 lg:col-span-7">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="card overflow-hidden px-6 transition-shadow hover:shadow-lift">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[clamp(1rem,0.95rem+0.3vw,1.15rem)] font-semibold">{f.q}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors ${isOpen ? 'bg-brand-red text-white' : ''}`}>
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="pr-14 pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function Services() {
  usePageMeta('Services', 'UI/UX design, web development and graphic design services by Teha Creation.');
  return (
    <>
      <PageBanner
        image="/images/work/tech-web/cover.webp"
        imagePosition="center 60%"
        crumb="Services"
        eyebrow="Our services"
        title={<>Everything your brand needs to <span className="text-gradient">shine online.</span></>}
        text="Three specialist disciplines working as one team: UI/UX design, web development and graphic design."
      >
        <nav className="mt-8 flex flex-wrap gap-2 sm:gap-3 short:mt-5" aria-label="Services">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm sm:px-5 sm:py-2.5 font-medium backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20">
              <s.icon className="size-4" /> {s.title}
            </a>
          ))}
        </nav>
      </PageBanner>
      {services.map((s, i) => (
        <ServiceBlock key={s.id} service={s} flip={i % 2 === 0} />
      ))}
      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
