import { Gauge, Handshake, Layers, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { values } from '../data/services';
import { site } from '../data/site';

const icons = [Lightbulb, Gauge, Layers, Handshake];

export function WhyUs() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-brand-blue to-brand-red opacity-90" />
          <div className="overflow-hidden rounded-[2rem] border-4 border-surface shadow-lift">
            <img
              src="/images/brand/teha-office.webp"
              alt={`The ${site.name} logo on the studio's glass wall`}
              loading="lazy"
              className="aspect-[4/3.4] w-full object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute -bottom-8 left-4 max-w-[16rem] animate-float rounded-2xl border border-line bg-surface p-6 shadow-lift sm:-left-8"
          >
            <p className="text-lg font-bold tracking-tight whitespace-nowrap text-gradient">Design · Build · Brand</p>
            <p className="mt-1 text-sm text-muted">Everything your business needs online, under one roof.</p>
          </motion.div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="Why Teha Creation" title={<>Beautiful work that <span className="text-gradient">works hard</span> for your business.</>} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={v.title} delay={i * 0.08} className="h-full">
                  <li className="card group h-full p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-blue text-white transition-colors duration-500 group-hover:bg-brand-red">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
