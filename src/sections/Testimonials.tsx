import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { Avatar } from '../components/Avatar';
import { testimonials } from '../data/testimonials';

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  const go = useCallback((step: number) => {
    setState(([i]) => [(i + step + testimonials.length) % testimonials.length, step]);
  }, []);
  const pick = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  return (
    <section className="relative overflow-hidden bg-surface-2/60 py-24 sm:py-32">
      <Quote aria-hidden="true" className="pointer-events-none absolute -top-6 left-[6%] size-56 rotate-180 text-brand-blue/[0.06] sm:size-72" />
      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title={<>Kind words from the people <span className="text-gradient">we work with.</span></>}
          text="We measure success by how our clients feel about the work — and what it does for their business."
        />

        <Reveal delay={0.1}>
          <div
            className="relative mx-auto mt-14 max-w-4xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* stacked cards behind for depth */}
            <div aria-hidden="true" className="absolute inset-x-10 -bottom-4 h-full rounded-[2rem] border border-line bg-surface/70 shadow-soft" />
            <div aria-hidden="true" className="absolute inset-x-20 -bottom-8 h-full rounded-[2rem] border border-line bg-surface/40" />

            <div className="card relative overflow-hidden rounded-[2rem] p-7 shadow-lift sm:p-12" aria-live="polite">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-blue via-[#8b3fd9] to-brand-red" />
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-red text-white shadow-glow-red">
                  <Quote className="size-6 fill-current" />
                </span>
                <div className="flex gap-1 text-[#f5a524]" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
              </div>

              <div className="relative mt-8 min-h-[13rem] sm:min-h-[11rem]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.figure
                    key={index}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 40, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: direction * -40, filter: 'blur(6px)' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <blockquote className="text-[clamp(1.15rem,1rem+0.8vw,1.6rem)] leading-relaxed font-medium tracking-tight">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                      <Avatar name={t.name} index={index} className="size-14 text-base" />
                      <div>
                        <p className="font-semibold">{t.name}</p>
                        <p className="text-sm text-muted">{t.role}</p>
                      </div>
                      <span className="ml-auto rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-semibold text-accent">
                        {t.service}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* autoplay progress */}
              <div className="mt-8 h-1 overflow-hidden rounded-full bg-line">
                <motion.div
                  key={`${index}-${paused}`}
                  initial={{ width: '0%' }}
                  animate={{ width: paused ? '0%' : '100%' }}
                  transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-red"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* controls */}
        <div className="mt-14 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a testimonial">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial from ${item.name}`}
                onClick={() => pick(i)}
                className={`rounded-full transition-all duration-300 ${i === index ? 'scale-110 opacity-100 ring-2 ring-accent ring-offset-2 ring-offset-bg' : 'opacity-50 grayscale hover:opacity-90 hover:grayscale-0'}`}
              >
                <Avatar name={item.name} index={i} className="size-10 text-xs sm:size-11" />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-11 place-items-center rounded-full border border-line bg-surface shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-11 place-items-center rounded-full bg-brand-red text-white shadow-glow-red transition-all hover:-translate-y-0.5 hover:bg-brand-red-deep">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
