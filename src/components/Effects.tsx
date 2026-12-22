import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';

/** Thin brand-gradient bar at the top showing how far the page has been read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-blue via-[#8b3fd9] to-brand-red"
    />
  );
}

/** Floating button that appears after scrolling down. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full bg-brand-red text-white shadow-glow-red sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/** Card with a soft light that follows the cursor. */
export function Spotlight({ children, className = '', color = 'rgb(129 153 255 / 0.16)' }: { children: ReactNode; className?: string; color?: string }) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  return (
    <div onMouseMove={onMove} onMouseLeave={() => { x.set(-400); y.set(-400); }} className={`group relative overflow-hidden ${className}`}>
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background }} />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/** Slowly drifting colour blobs for animated backgrounds. */
export function Blobs({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-1/4 -left-1/6 size-[38rem] animate-blob rounded-full bg-brand-blue/35 blur-[110px]" />
      <div className="absolute top-1/3 -right-1/6 size-[32rem] animate-blob rounded-full bg-brand-red/25 blur-[110px] [animation-delay:-6s]" />
      <div className="absolute -bottom-1/4 left-1/3 size-[28rem] animate-blob rounded-full bg-[#7b3fe4]/25 blur-[110px] [animation-delay:-12s]" />
    </div>
  );
}
