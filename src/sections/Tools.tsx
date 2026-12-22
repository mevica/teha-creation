import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { techStack, tools } from '../data/site';

export function Tools() {
  return (
    <section className="dark relative overflow-hidden bg-navy py-20 text-ink lg:mx-3 lg:rounded-[2.25rem]">
      <div className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-x relative">
        <Reveal>
          <p className="text-center text-sm font-semibold tracking-[0.2em] text-muted uppercase">Tools & technology we master</p>
        </Reveal>
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12">
          {tools.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 24, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, type: 'spring', stiffness: 220, damping: 18 }}
              whileHover={{ y: -8, rotate: -4 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="grid size-16 place-items-center rounded-2xl bg-white p-3 shadow-lift sm:size-20">
                <img src={t.src} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
              </span>
              <span className="text-xs text-muted">{t.name}</span>
            </motion.li>
          ))}
        </ul>
        <Reveal delay={0.2}>
          <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
            {techStack.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/5 px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-ink">{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
