import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/Button';
import { AnimatedText } from '../components/AnimatedText';

/** Wide banner spotlighting the Chaka Fast Foods app. */
export function Showcase() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[2rem] bg-navy shadow-lift">
            <img
              src="/images/brand/showcase-banner.webp"
              alt="Chaka Fast Foods mobile app designs"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-right transition-transform duration-[2s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent max-lg:via-navy/90" />
            <div className="relative flex min-h-[480px] items-center lg:min-h-[540px]">
              <div className="max-w-xl px-7 py-16 sm:px-14">
                <span className="text-xs font-semibold tracking-[0.2em] text-brand-red-light uppercase">Featured case study</span>
                <h2 className="mt-4 text-h2 text-white">
                  <AnimatedText>
                    From craving to checkout — <span className="text-brand-red-light">one</span> delicious experience.
                  </AnimatedText>
                </h2>
                <p className="mt-5 text-white/75">
                  For Chaka Fast Foods we designed a mobile app that lets customers browse the menu, discover new dishes and order
                  in a few taps, wherever they are.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink to="/work/chaka-mobile-app" variant="light">View the app</ButtonLink>
                  <ButtonLink to="/work" variant="glass">See all work</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
