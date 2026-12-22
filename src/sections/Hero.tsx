import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Code2, Palette, PenTool } from 'lucide-react';
import { ButtonLink } from '../components/Button';
import { LogoMark } from '../components/Logo';
import { AnimatedText } from '../components/AnimatedText';
import { Blobs } from '../components/Effects';
import { site } from '../data/site';

const ease = [0.22, 1, 0.36, 1] as const;

const chips = [
  { icon: PenTool, label: 'UI/UX Design', className: 'top-[6%] -left-[6%]', delay: 1.0 },
  { icon: Code2, label: 'Web Development', className: 'top-[47%] -right-[4%]', delay: 1.15 },
  { icon: Palette, label: 'Graphic Design', className: 'bottom-[4%] left-[2%]', delay: 1.3 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={ref}
      className="dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy pt-28 pb-20 text-ink sm:pt-32 sm:pb-24 short:pt-24 short:pb-16 lg:mx-3 lg:mt-3 lg:min-h-[calc(100svh-0.75rem)] lg:rounded-[2.25rem]"
    >
      {/* Banner photo + animated layers */}
      <motion.img
        style={{ y: bgY }}
        src="/images/brand/hero-network.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full animate-ken-burns object-cover opacity-80"
      />
      <Blobs className="-z-10" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-transparent" />

      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <motion.div style={{ y: contentY }} className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pr-4 pl-2 text-sm text-muted shadow-soft backdrop-blur-md"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-red opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand-red" />
            </span>
            Creative studio · {site.location}
          </motion.span>

          <h1 className="mt-6 text-hero font-bold tracking-[-0.045em] short:mt-4">
            <AnimatedText onMount delay={0.15}>
              We design & build digital experiences that <span className="text-gradient">innovate your world.</span>
            </AnimatedText>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-6 max-w-xl text-lead text-muted short:mt-4"
          >
            {site.name} crafts beautiful websites, intuitive app experiences and memorable brand identities that help
            businesses stand out, connect and grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="mt-8 flex flex-wrap gap-3 sm:gap-4 short:mt-6"
          >
            <ButtonLink to="/contact">Start a project</ButtonLink>
            <ButtonLink to="/work" variant="glass">
              Explore our work
            </ButtonLink>
          </motion.div>

        </motion.div>

        {/* Collage of real project work */}
        <div className="relative hidden h-[min(540px,64svh)] lg:col-span-5 lg:block">
          <motion.div style={{ y: yBack }} className="absolute top-0 right-0 w-[80%]">
            <motion.div
              initial={{ opacity: 0, rotate: 10, y: 80 }}
              animate={{ opacity: 1, rotate: 4, y: 0 }}
              transition={{ duration: 1.2, delay: 0.35, ease }}
            >
              <img
                src="/images/work/carenuity-app/cover.webp"
                alt="Carenuity mobile app design"
                className="aspect-[3/2] w-full animate-float rounded-3xl border border-white/15 object-cover object-left shadow-lift"
              />
            </motion.div>
          </motion.div>
          <motion.div style={{ y: yFront }} className="absolute top-[36%] left-0 w-[72%]">
            <motion.div
              initial={{ opacity: 0, rotate: -12, y: 100 }}
              animate={{ opacity: 1, rotate: -5, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease }}
            >
              <img
                src="/images/work/chaka-app/cover.webp"
                alt="Chaka Fast Foods mobile app"
                className="aspect-[4/3] w-full animate-float rounded-3xl border border-white/15 object-cover shadow-lift [animation-delay:-3.5s]"
              />
            </motion.div>
          </motion.div>

          {chips.map(({ icon: Icon, label, className, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay, ease }}
              className={`absolute z-10 ${className}`}
            >
              <div className="flex animate-float items-center gap-2.5 rounded-full border border-white/15 bg-navy/70 py-2 pr-4 pl-2 text-sm font-medium shadow-lift backdrop-blur-xl [animation-duration:6s]">
                <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-brand-blue to-brand-red text-white">
                  <Icon className="size-4" />
                </span>
                {label}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 1.45, ease }}
            className="absolute right-4 bottom-10 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white p-3 pr-5 text-navy shadow-lift"
          >
            <LogoMark className="size-11" />
            <div>
              <p className="font-bold tracking-tight">Teha Creation</p>
              <p className="text-xs text-slate-500">{site.tagline}</p>
            </div>
          </motion.div>
          <div aria-hidden="true" className="absolute -top-8 left-12 size-44 animate-spin-slow rounded-full border border-dashed border-white/25" />
        </div>
      </div>

    </section>
  );
}
