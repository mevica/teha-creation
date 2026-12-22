import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/Button';
import { WhatsAppIcon } from '../components/BrandIcons';
import { AnimatedText } from '../components/AnimatedText';
import { site } from '../data/site';

export function CallToAction() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="bg-brand-gradient relative isolate overflow-hidden rounded-[2rem] px-6 py-20 text-center text-white shadow-lift sm:px-16 sm:py-24">
            <img src="/images/brand/hero-network.webp" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-30 mix-blend-screen" />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-40 -right-40 -z-10 size-96 rounded-full border-[40px] border-white/5"
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-32 -left-24 -z-10 size-80 rounded-full bg-white/10 blur-2xl"
            />
            <div className="relative mx-auto max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">Let’s work together</p>
              <h2 className="mt-5 text-h2 font-bold">
                <AnimatedText>Have a project in mind? Let’s create something remarkable.</AnimatedText>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lead text-white/80">
                Tell us about your idea — a new website, an app, or a brand refresh. We would love to hear from you.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <ButtonLink to="/contact" variant="light">Start a project</ButtonLink>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <WhatsAppIcon className="size-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
