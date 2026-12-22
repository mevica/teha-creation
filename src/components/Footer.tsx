import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { Blobs } from './Effects';
import { navLinks, site } from '../data/site';
import { services } from '../data/services';

export function Footer() {
  return (
    <footer className="dark relative isolate mt-auto overflow-hidden bg-navy text-ink">
      <Blobs className="-z-10 opacity-50" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo showTagline />
          <p className="mt-6 max-w-sm leading-relaxed text-muted">{site.description}</p>
          <SocialLinks className="mt-8" />
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold tracking-wider uppercase">Explore</h3>
          <ul className="mt-5 space-y-3 text-muted">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold tracking-wider uppercase">Services</h3>
          <ul className="mt-5 space-y-3 text-muted">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="transition-colors hover:text-ink">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold tracking-wider uppercase">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-muted">
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-ink"><Mail className="size-4 shrink-0 text-accent-2" />{site.email}</a></li>
            <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-ink"><Phone className="size-4 shrink-0 text-accent-2" />{site.phone}</a></li>
            <li className="flex items-center gap-3"><MapPin className="size-4 shrink-0 text-accent-2" />{site.location}</li>
            <li className="pt-2 text-sm">
              Facebook <a href={site.facebook.href} target="_blank" rel="noreferrer" className="text-ink hover:underline">{site.facebook.handle}</a>
              <br />
              Instagram <a href={site.instagram.href} target="_blank" rel="noreferrer" className="text-ink hover:underline">{site.instagram.handle}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.tagline}.</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p aria-hidden="true" className="pointer-events-none -mb-[2.5vw] bg-gradient-to-b from-white/[0.09] to-transparent bg-clip-text text-center text-[15.5vw] leading-none font-extrabold tracking-[-0.06em] text-transparent select-none">
        Teha Creation
      </p>
    </footer>
  );
}
