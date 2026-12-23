// Central place for company details. Update here and the whole site follows.
export const site = {
  name: 'Teha Creation',
  tagline: 'Innovates your world',
  description:
    'A creative studio designing and building websites, digital products and brand identities that help businesses grow.',
  email: 'tehac667@gmail.com',
  phone: '+254 706 449 999',
  phoneHref: 'tel:+254706449999',
  whatsappHref: 'https://wa.me/254706449999',
  location: 'Nairobi, Kenya',
  facebook: { handle: '@tehacreatios', href: 'https://www.facebook.com/tehacreatios/' },
  instagram: { handle: '@tehacreatios', href: 'https://www.instagram.com/tehacreatios' },
  // TikTok: add the profile link here when it is ready; until then the icon shows without a link.
  tiktok: { href: '' },
  formspreeId: import.meta.env.VITE_FORMSPREE_ID as string | undefined,
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

// Short highlights shown in the "Who we are" section (no numbers on purpose)
export const highlights = [
  { title: 'Strategy first', text: 'Every project starts with your goals and your customers.' },
  { title: 'Pixel-perfect craft', text: 'Thoughtful detail in every screen, logo and layout.' },
  { title: 'Mobile-first builds', text: 'Fast, responsive experiences on every device.' },
  { title: 'Support after launch', text: 'We stay on hand as your brand and business grow.' },
];

export const tools = [
  { name: 'Figma', src: '/images/tools/figma.webp' },
  { name: 'Photoshop', src: '/images/tools/photoshop.webp' },
  { name: 'Illustrator', src: '/images/tools/illustrator.webp' },
  { name: 'Adobe XD', src: '/images/tools/xd.webp' },
  { name: 'InDesign', src: '/images/tools/indesign.webp' },
  { name: 'JavaScript', src: '/images/tools/javascript.webp' },
  { name: 'CSS3', src: '/images/tools/css.webp' },
];

export const techStack = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Git & GitHub'];
