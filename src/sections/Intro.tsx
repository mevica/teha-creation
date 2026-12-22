import { Compass, Gem, LifeBuoy, Smartphone } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/Button';
import { AnimatedText } from '../components/AnimatedText';
import { highlights } from '../data/site';

const icons = [Compass, Gem, Smartphone, LifeBuoy];

export function Intro() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="eyebrow">
              <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-blue to-brand-red" />
              Who we are
            </span>
          </Reveal>
          <h2 className="mt-6 text-h2">
            <AnimatedText>
              A creative studio where <span className="text-gradient">strategy, design</span> and <span className="text-gradient">code</span> meet to build brands people remember.
            </AnimatedText>
          </h2>
        </div>
        <Reveal delay={0.15} className="flex flex-col justify-end lg:col-span-5">
          <p className="text-lead text-muted">
            We are a results-driven team of designers and developers with a problem-solving mindset and a meticulous eye for
            detail. From your first logo to a full-scale web application, we take ideas from concept to launch — and make sure
            every pixel earns its place.
          </p>
          <ButtonLink to="/about" variant="outline" className="mt-8 self-start">
            More about us
          </ButtonLink>
        </Reveal>
      </div>

      <div className="container-x mt-16 sm:mt-20">
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {highlights.map((h, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={h.title} delay={i * 0.08} className="h-full">
                <li className="card group relative h-full overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:p-7">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-red transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-red text-white shadow-glow-red transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
