import type { LucideIcon } from 'lucide-react';
import {
  Component,
  FileText,
  Globe,
  Layers,
  MessagesSquare,
  Package,
  Palette,
  PenTool,
  Rocket,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

const items: { label: string; icon: LucideIcon }[] = [
  { label: 'Websites', icon: Globe },
  { label: 'UI/UX Design', icon: PenTool },
  { label: 'Mobile Apps', icon: Smartphone },
  { label: 'Logo Design', icon: Sparkles },
  { label: 'Brand Identity', icon: Palette },
  { label: 'E-commerce', icon: ShoppingCart },
  { label: 'Web Applications', icon: Layers },
  { label: 'Landing Pages', icon: Rocket },
  { label: 'Design Systems', icon: Component },
  { label: 'Flyers & Brochures', icon: FileText },
  { label: 'Social Media Graphics', icon: MessagesSquare },
  { label: 'Packaging', icon: Package },
];

/** A calm, straight strip of capabilities that scrolls slowly and pauses on hover. */
export function Marquee() {
  const row = [...items, ...items];
  return (
    <section aria-label="What we do" className="relative z-10 -mt-8 sm:-mt-10">
      <div className="container-x">
        <Reveal>
          <div className="card flex items-stretch overflow-hidden shadow-lift">
            <div className="hidden shrink-0 items-center gap-3 border-r border-line bg-surface-2/60 px-7 md:flex">
              <span className="h-8 w-1 rounded-full bg-gradient-to-b from-brand-blue to-brand-red" />
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent-2 uppercase">What we do</p>
                <p className="mt-0.5 text-sm font-semibold whitespace-nowrap">Design · Build · Brand</p>
              </div>
            </div>

            <div className="group relative flex-1 overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
                {row.map(({ label, icon: Icon }, i) => (
                  <li
                    key={i}
                    aria-hidden={i >= items.length}
                    className="flex items-center gap-3 border-r border-line px-7 text-[clamp(0.95rem,0.9rem+0.25vw,1.1rem)] font-medium whitespace-nowrap text-muted transition-colors hover:text-ink"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-brand-blue/10 text-accent">
                      <Icon className="size-[18px]" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
