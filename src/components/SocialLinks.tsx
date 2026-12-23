import { Mail } from 'lucide-react';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { site } from '../data/site';

export const socials = [
  { label: 'Facebook', href: site.facebook.href, icon: FacebookIcon, hover: 'hover:bg-[#1877F2] hover:border-[#1877F2]' },
  { label: 'Instagram', href: site.instagram.href, icon: InstagramIcon, hover: 'hover:bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)] hover:border-transparent' },
  { label: 'WhatsApp', href: site.whatsappHref, icon: WhatsAppIcon, hover: 'hover:bg-[#25D366] hover:border-[#25D366]' },
  { label: 'TikTok', href: site.tiktok.href, icon: TikTokIcon, hover: 'hover:bg-[#010101] hover:border-[#010101]' },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail, hover: 'hover:bg-brand-red hover:border-brand-red' },
];

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map(({ label, href, icon: Icon, hover }) => {
        const cls = `grid size-11 place-items-center rounded-full border border-line text-ink transition-all duration-300 hover:-translate-y-1 hover:text-white hover:shadow-lift ${hover}`;
        return (
          <li key={label}>
            {href ? (
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} title={label} className={cls}>
                <Icon className="size-[18px]" />
              </a>
            ) : (
              // No link yet (e.g. TikTok): show the icon without making it clickable.
              <span role="img" aria-label={label} title={label} className={cls}>
                <Icon className="size-[18px]" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
