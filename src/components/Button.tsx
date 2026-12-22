import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'outline' | 'ghost' | 'light' | 'glass';

const styles: Record<Variant, string> = {
  primary: 'shine bg-brand-red text-white shadow-glow-red hover:bg-brand-red-deep hover:-translate-y-0.5',
  outline: 'border border-line bg-surface text-ink shadow-soft hover:-translate-y-0.5 hover:shadow-lift',
  ghost: 'text-ink hover:text-accent-2',
  light: 'shine bg-white text-navy shadow-lift hover:-translate-y-0.5',
  glass: 'border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:-translate-y-0.5',
};

interface Props {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
}

/** A link styled as a button. External URLs open in a new tab. */
export function ButtonLink({ to, children, variant = 'primary', icon = true, className = '' }: Props) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon && (
        <span className="grid size-5 place-items-center overflow-hidden">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </>
  );
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}
