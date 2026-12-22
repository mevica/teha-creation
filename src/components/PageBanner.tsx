import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';

interface Props {
  image: string;
  imagePosition?: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  crumb?: string;
  children?: ReactNode;
}

/** Full-width photo banner at the top of inner pages. Always dark for strong contrast. */
export function PageBanner({ image, imagePosition = 'center', eyebrow, title, text, crumb, children }: Props) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);
  const fade = useTransform(scrollY, [0, 450], [1, 0.25]);

  return (
    <section className="dark relative isolate overflow-hidden bg-navy text-ink lg:mx-3 lg:mt-3 lg:rounded-[2.25rem]">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img src={image} alt="" aria-hidden="true" style={{ objectPosition: imagePosition }} className="size-full animate-ken-burns object-cover" />
      </motion.div>
      {/* Overlays: brand-tinted gradient for legible text */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/60" />
      <div className="glow absolute inset-0 -z-10 opacity-80" />
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-40" />

      <motion.div style={{ opacity: fade }} className="container-x pt-28 pb-14 sm:pt-36 sm:pb-20 short:pt-28 short:pb-12">
        {crumb && (
          <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-muted short:mb-4">
            <Link to="/" className="transition-colors hover:text-ink">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-ink">{crumb}</span>
          </motion.nav>
        )}
        <motion.span initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="eyebrow">
          <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-blue-light to-brand-red-light" />
          {eyebrow}
        </motion.span>
        <h1 className="mt-5 max-w-4xl text-h1 short:mt-3">
          <AnimatedText onMount delay={0.15}>{title}</AnimatedText>
        </h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-5 max-w-2xl text-lead text-muted short:mt-3"
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }}>
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
