import { motion, type Variants } from 'motion/react';
import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react';

const word: Variants = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Reveals a heading word by word (blur + lift). Plain text is split into words;
 * inline elements such as a gradient <span> animate as single units.
 * The whole heading triggers once, then its words follow in sequence.
 */
export function AnimatedText({ children, delay = 0, onMount = false }: { children: ReactNode; delay?: number; onMount?: boolean }) {
  const parts: ReactNode[] = [];
  const collect = (node: ReactNode) =>
    Children.forEach(node, (child) => {
      if (typeof child === 'string') child.split(/(\s+)/).forEach((w) => w && parts.push(w));
      else if (isValidElement(child) && child.type === Fragment) collect((child as ReactElement<{ children?: ReactNode }>).props.children);
      else if (isValidElement(child)) parts.push(child);
    });
  collect(children);

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } };
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.2 } };

  return (
    <motion.span className="inline" variants={container} initial="hidden" {...trigger}>
      {parts.map((part, idx) =>
        typeof part === 'string' && /^\s+$/.test(part) ? (
          ' '
        ) : (
          <motion.span key={idx} className="inline-block" variants={word}>
            {part}
          </motion.span>
        ),
      )}
    </motion.span>
  );
}
