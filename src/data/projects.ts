export type Category = 'uiux' | 'web' | 'graphic';

export const categoryLabels: Record<Category, string> = {
  uiux: 'UI/UX Design',
  web: 'Web Development',
  graphic: 'Graphic Design',
};

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  type: string;
  cover: string;
  summary: string;
  description: string[];
  scope: string[];
  tools: string[];
  gallery: string[];
  links?: ProjectLink[];
  featured?: boolean;
}

const img = (path: string) => `/images/work/${path}`;

export const projects: Project[] = [
  {
    slug: 'carenuity-mobile-app',
    title: 'Carenuity',
    subtitle: 'Smart-home air quality monitoring app',
    category: 'uiux',
    type: 'Mobile App',
    cover: img('carenuity-app/cover.webp'),
    summary: 'A mobile app that lets families monitor air quality, comfort and presence in their homes from anywhere.',
    description: [
      'Carenuity helps people stay in touch with the spaces — and the loved ones — that matter most. Paired with a smart sensor, the app shows live readings for air quality, temperature, humidity, pressure, carbon dioxide, TVOC and presence, and sends notifications the moment values change.',
      'We led the experience from research to final UI: defining user goals, mapping journeys, wireframing the core flows and crafting a calm, trustworthy interface that makes environmental data simple to read at a glance.',
    ],
    scope: ['User research & goals', 'User flows', 'Wireframes', 'High-fidelity UI', 'Interactive prototype'],
    tools: ['Figma', 'Illustrator'],
    gallery: [
      img('carenuity-app/goal.webp'),
      img('carenuity-app/guide.webp'),
      img('carenuity-app/wireframes.webp'),
      img('carenuity-app/ui-1.webp'),
      img('carenuity-app/ui-2.webp'),
      img('carenuity-app/more.webp'),
    ],
    links: [
      { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.carenuity.home' },
      { label: 'Full case study on Behance', href: 'https://www.behance.net/gallery/208387457/Highfidelity-design' },
    ],
    featured: true,
  },
  {
    slug: 'medstar-mobile-app',
    title: 'MedStar',
    subtitle: 'Telehealth & appointment booking app',
    category: 'uiux',
    type: 'Mobile App',
    cover: img('medstar-app/cover.webp'),
    summary: 'Quality healthcare at your fingertips — chat, voice and video consultations plus in-person booking in one app.',
    description: [
      'MedStar brings certified doctors directly to patients. Users can consult through chat, voice or video for quick questions, follow-up care or a full virtual visit — anytime, anywhere — without needing to travel to a clinic.',
      'The app also makes booking in-person appointments effortless, from browsing available doctors to securing a time slot that fits. We designed every step around the patient, combining telehealth and traditional booking into one calm, reassuring experience.',
    ],
    scope: ['UX strategy', 'Information architecture', 'User flows', 'High-fidelity UI', 'Prototype'],
    tools: ['Figma'],
    gallery: ['2', '3', '4', '7', '8', '9', '10', '11', '12', '13', '14'].map((n) => img(`medstar-app/screen-${n}.webp`)),
    featured: true,
  },
  {
    slug: 'chaka-mobile-app',
    title: 'Chaka Fast Foods',
    subtitle: 'Food ordering mobile app',
    category: 'uiux',
    type: 'Mobile App',
    cover: img('chaka-app/cover.webp'),
    summary: 'An appetising mobile experience for browsing a menu and ordering food on the go.',
    description: [
      'Chaka Fast Foods redefines the way people enjoy food on the go. The app lets customers effortlessly browse an extensive menu, discover tempting dishes and place orders in a few taps — all from the palm of their hand.',
      'We focused on vivid food imagery, quick navigation and a frictionless checkout so that getting from craving to order takes seconds.',
    ],
    scope: ['User flows', 'Wireframes', 'UI design', 'Micro-interactions', 'Prototype'],
    tools: ['Figma', 'Photoshop'],
    gallery: [
      img('chaka-app/start.gif'),
      img('chaka-app/screen-1.webp'),
      img('chaka-app/screen-3.webp'),
      img('chaka-app/screen-4.webp'),
      img('chaka-app/screen-2.webp'),
    ],
  },
  {
    slug: 'carenuity-website',
    title: 'Carenuity Web',
    subtitle: 'Smart-home product landing page',
    category: 'web',
    type: 'Website',
    cover: img('carenuity-web/cover.webp'),
    summary: 'A responsive landing page that introduces a smart home monitoring system and drives app downloads.',
    description: [
      'The Carenuity website introduces the smart home monitoring system, showing how the app and sensor let people track air quality, temperature, humidity and presence from anywhere — keeping loved ones healthy, comfortable and connected.',
      'We designed and developed a clean, responsive landing page that explains the product in seconds and guides visitors towards downloading the app.',
    ],
    scope: ['Web design', 'Front-end development', 'Responsive build', 'Deployment'],
    tools: ['Figma', 'React', 'Tailwind CSS'],
    gallery: [img('carenuity-web/cover.webp')],
    links: [{ label: 'Visit live website', href: 'https://carenuity-v2.netlify.app/' }],
    featured: true,
  },
  {
    slug: 'electronics-tech-website',
    title: 'Electronics & Technology',
    subtitle: 'Corporate website for a tech solutions company',
    category: 'web',
    type: 'Website',
    cover: img('tech-web/cover.webp'),
    summary: 'A modern, responsive website presenting electronics and technology products and services.',
    description: [
      'This corporate website showcases a company’s electronics and technology solutions. We designed and built a clean, responsive interface that presents the brand’s products and services in a modern, accessible layout.',
      'Built with a component-based architecture, the site is fast, easy to extend and looks sharp on every screen size.',
    ],
    scope: ['UI design', 'Front-end development', 'Performance optimisation', 'Responsive build'],
    tools: ['Next.js', 'React', 'Tailwind CSS'],
    gallery: [img('tech-web/cover.webp')],
  },
  {
    slug: 'le-scent-website',
    title: 'Le Scent',
    subtitle: 'Perfume e-commerce website',
    category: 'web',
    type: 'E-commerce Website',
    cover: img('lescent-web/cover.webp'),
    summary: 'An elegant online perfume store with seamless ordering and an immersive brand experience.',
    description: [
      'Le Scent’s website does more than sell perfume — it immerses shoppers in a rich, sensory brand experience. Curated collections, hot deals and best sellers make discovery easy, while a streamlined sign-up and payment flow makes ordering seamless.',
      'We crafted the full e-commerce journey from homepage to checkout, along with the Le Scent logo that ties the experience together.',
    ],
    scope: ['E-commerce UX', 'Web design', 'Checkout & payment flow', 'Logo design'],
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    gallery: [img('lescent-web/home.webp'), img('lescent-web/screen-2.webp'), img('lescent-web/signup.webp'), img('lescent-web/payment.gif')],
    links: [{ label: 'View prototype on Behance', href: 'https://www.behance.net/gallery/181343403/Le-Scent-website(prototype)' }],
    featured: true,
  },
  {
    slug: 'chaka-website',
    title: 'Chaka Fast Foods Web',
    subtitle: 'Restaurant ordering website',
    category: 'web',
    type: 'Website',
    cover: img('chaka-web/cover.webp'),
    summary: 'A mouth-watering restaurant website that guides customers from menu to order.',
    description: [
      'The Chaka website guides visitors through a seamless journey, letting them explore the full menu effortlessly — from savoury starters and hearty mains to indulgent desserts.',
      'Each dish is showcased with vivid imagery and clear descriptions, making it easier than ever to choose, and the site connects directly with the Chaka mobile app.',
    ],
    scope: ['Web design', 'UI/UX', 'Responsive layouts', 'Brand alignment with mobile app'],
    tools: ['Figma', 'Photoshop'],
    gallery: [img('chaka-web/flow-1.gif'), img('chaka-web/flow-2.gif')],
  },
  {
    slug: 'setcat-brand-identity',
    title: 'Setcat Trading',
    subtitle: 'Brand identity',
    category: 'graphic',
    type: 'Branding',
    cover: img('setcat/cover.gif'),
    summary: 'A confident brand identity for a trading company, from logo to real-world applications.',
    description: [
      'Setcat Trading needed an identity that felt dependable and professional. We developed the logo, colour palette and brand applications, then brought them to life across mockups that show how the brand lives in the real world.',
    ],
    scope: ['Logo design', 'Brand identity', 'Mockups', 'Brand applications'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [img('setcat/logo.gif'), img('setcat/logo-2.gif'), img('setcat/mockup-1.gif'), img('setcat/mockup-2.gif')],
    featured: true,
  },
  {
    slug: 'logo-design-collection',
    title: 'Logo Collection',
    subtitle: 'Logo design for growing brands',
    category: 'graphic',
    type: 'Logo Design',
    cover: img('logos/cover.webp'),
    summary: 'A selection of logos crafted to give businesses a memorable, distinctive identity.',
    description: [
      'A logo plays a big role in shaping a brand’s identity. These marks were designed for businesses of different kinds and sizes — each one built to be simple, memorable and versatile across digital and print.',
    ],
    scope: ['Brand discovery', 'Concept sketches', 'Logo design', 'Presentation mockups'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [img('logos/cover.webp'), img('logos/lescent.webp'), img('logos/kleptar.gif'), img('logos/memojowin.gif'), img('logos/zion.webp'), img('logos/fun.webp')],
    featured: true,
  },
  {
    slug: 'print-marketing-design',
    title: 'Print & Marketing',
    subtitle: 'Flyers, brochures, banners & brand guides',
    category: 'graphic',
    type: 'Print & Marketing',
    cover: img('print/cover.gif'),
    summary: 'Marketing collateral that grabs attention and communicates clearly — online and in print.',
    description: [
      'From flyers and brochures to banners, business cards and brand guidelines, we design marketing materials that carry a brand consistently across every touchpoint.',
      'Every piece is crafted to communicate a clear message, delivered print-ready or optimised for digital sharing.',
    ],
    scope: ['Flyers', 'Brochures', 'Banners', 'Business cards', 'Brand guidelines'],
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    gallery: [
      img('print/fikisha.gif'),
      img('print/banner.webp'),
      img('print/brochure.webp'),
      img('print/business-card.webp'),
      img('print/brand-guide-1.webp'),
      img('print/brand-guide-2.webp'),
      img('print/brand-guide-3.webp'),
    ],
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
