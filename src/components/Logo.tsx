import { Link } from 'react-router-dom';
import { site } from '../data/site';

const LOGO_ASPECT = 2756 / 578;

/** The "TC" mark on its own, cut from the official Teha Creation logo. */
export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return <img src="/images/brand/logo-mark.webp" alt={`${site.name} logo`} width={256} height={256} className={`object-contain ${className}`} />;
}

/**
 * The full Teha Creation logo. Two official versions are used:
 * white "Teha" on dark surfaces, red "Teha Creation" on light ones.
 * The right one is picked by the nearest `.dark` ancestor.
 */
export function LogoImage({ className = 'h-10', tone = 'auto' }: { className?: string; tone?: 'auto' | 'dark' | 'light' }) {
  const img = (src: string, extra: string) => (
    <img
      src={src}
      alt={`${site.name}, ${site.tagline}`}
      width={Math.round(160 * LOGO_ASPECT)}
      height={160}
      className={`w-auto max-w-none object-contain ${className} ${extra}`}
    />
  );
  if (tone === 'dark') return img('/images/brand/logo-on-dark.webp', '');
  if (tone === 'light') return img('/images/brand/logo-on-light.webp', '');
  return (
    <>
      {img('/images/brand/logo-on-light.webp', 'dark:hidden')}
      {img('/images/brand/logo-on-dark.webp', 'hidden dark:block')}
    </>
  );
}

export function Logo({ className = '', imageClassName = 'h-9 sm:h-10' }: { className?: string; imageClassName?: string }) {
  return (
    <Link to="/" className={`group inline-flex shrink-0 items-center ${className}`} aria-label={`${site.name} home`}>
      <span className="transition-transform duration-500 group-hover:scale-[1.03]">
        <LogoImage className={imageClassName} />
      </span>
    </Link>
  );
}
