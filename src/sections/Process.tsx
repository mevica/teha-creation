import { motion } from 'motion/react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { process } from '../data/services';

export function Process() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title={<>A clear process from <span className="text-gradient">idea to launch.</span></>}
          text="No guesswork, no surprises. You always know what is happening, what comes next and when it will be ready."
        />
        <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line that draws itself on scroll */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[3.5rem] right-[12%] left-[12%] hidden h-0.5 origin-left bg-gradient-to-r from-brand-blue via-[#8b3fd9] to-brand-red lg:block"
          />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={0.2 + i * 0.15} className="h-full">
              <li className="card group relative h-full p-7 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand-blue to-brand-red text-lg font-bold text-white shadow-glow-red transition-transform duration-500 group-hover:scale-110">
                  {p.step}
                </span>
                <h3 className="mt-6 text-h3">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
