import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { Blobs, Spotlight } from '../components/Effects';
import { services } from '../data/services';

/** Dark band (in both themes) with the three services as glowing cards. */
export function ServicesOverview() {
  return (
    <section className="dark relative isolate overflow-hidden bg-navy py-24 text-ink sm:py-32 lg:mx-3 lg:rounded-[2.25rem]" id="services">
      <Blobs className="-z-10 opacity-70" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="What we do" title={<>Three disciplines. <span className="text-gradient">One seamless</span> experience.</>} />
          <Reveal delay={0.2}>
            <p className="max-w-sm text-muted lg:text-right">
              Design, development and branding under one roof — so your product, website and identity speak with one voice.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.12} className="h-full">
              <Link to={`/services#${s.id}`} className="block h-full rounded-[1.75rem] bg-gradient-to-b from-white/20 via-white/5 to-white/10 p-px transition-transform duration-500 hover:-translate-y-2">
                <Spotlight className="h-full rounded-[calc(1.75rem-1px)] bg-surface/90 shadow-lift backdrop-blur-xl">
                  <div className="flex h-full flex-col p-7 sm:p-9">
                    <div className="flex items-center justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-red text-white shadow-glow-red transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <s.icon className="size-6" />
                      </span>
                      <span className="text-5xl font-bold tracking-tighter text-white/10">{s.number}</span>
                    </div>
                    <h3 className="mt-8 text-h3">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.short}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2.5 text-sm">
                          <Check className="size-4 shrink-0 text-accent-2" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-accent">
                      Explore {s.title}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Spotlight>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
