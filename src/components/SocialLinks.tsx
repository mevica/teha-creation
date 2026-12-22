import { Mail } from 'lucide-react';
import { BehanceIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';
import { site } from '../data/site';

export const socials = [
  { label: `Facebook ${site.facebook.handle}`, href: site.facebook.href, icon: FacebookIcon, hover: 'hover:bg-[#1877F2] hover:border-[#1877F2]' },
  { label: `Instagram ${site.instagram.handle}`, href: site.instagram.href, icon: InstagramIcon, hover: 'hover:bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)] hover:border-transparent' },
  { label: 'WhatsApp', href: site.whatsappHref, icon: WhatsAppIcon, hover: 'hover:bg-[#25D366] hover:border-[#25D366]' },
  { label: 'Behance', href: site.behance, icon: BehanceIcon, hover: 'hover:bg-[#1769FF] hover:border-[#1769FF]' },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail, hover: 'hover:bg-brand-red hover:border-brand-red' },
];

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map(({ label, href, icon: Icon, hover }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className={`grid size-11 place-items-center rounded-full border border-line text-ink transition-all duration-300 hover:-translate-y-1 hover:text-white hover:shadow-lift ${hover}`}
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
