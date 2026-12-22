import type { LucideIcon } from 'lucide-react';
import {
  Accessibility,
  BookOpen,
  Brush,
  ClipboardList,
  Code2,
  Component,
  CreditCard,
  Database,
  Eye,
  FileText,
  Film,
  Gauge,
  Globe,
  Image,
  Layers,
  LayoutGrid,
  LineChart,
  Map,
  Megaphone,
  MessagesSquare,
  Monitor,
  MousePointerClick,
  Newspaper,
  Package,
  Palette,
  PenTool,
  Presentation,
  Printer,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Shirt,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Tag,
  Type,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { Category } from './projects';

export interface Offering {
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface Service {
  id: string;
  category: Category;
  number: string;
  title: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  highlights: string[];
  offerings: Offering[];
  deliverables: string[];
  tools: string[];
}

export const services: Service[] = [
  {
    id: 'ui-ux-design',
    category: 'uiux',
    number: '01',
    title: 'UI/UX Design',
    short: 'Research-led interfaces for web and mobile products that feel effortless to use.',
    intro:
      'Great products start with understanding people. We research your users, map how they think and move, then design interfaces that look beautiful and work intuitively — from the first sketch to a developer-ready prototype.',
    icon: PenTool,
    highlights: ['User research', 'Wireframes & prototypes', 'Mobile app design', 'Design systems', 'Usability testing'],
    offerings: [
      { title: 'User Research & Interviews', text: 'Interviews, surveys and competitor analysis that reveal what your users truly need.', icon: Users },
      { title: 'Personas & Journey Maps', text: 'Clear portraits of your audience and the steps they take to reach their goals.', icon: Map },
      { title: 'Information Architecture', text: 'Logical navigation, sitemaps and content structure so nothing feels hard to find.', icon: Workflow },
      { title: 'User Flows & Wireframes', text: 'Low-fidelity blueprints that define layout and behaviour before visual design.', icon: LayoutGrid },
      { title: 'Interactive Prototypes', text: 'Clickable Figma prototypes to test ideas and pitch to stakeholders early.', icon: MousePointerClick },
      { title: 'High-Fidelity UI Design', text: 'Polished, on-brand screens with thoughtful typography, colour and spacing.', icon: Monitor },
      { title: 'Mobile App Design', text: 'Native-feeling iOS and Android interfaces designed around thumbs and context.', icon: Smartphone },
      { title: 'Web App & Dashboard Design', text: 'Data-rich SaaS products and admin dashboards made simple and scannable.', icon: LineChart },
      { title: 'Design Systems & UI Kits', text: 'Reusable components, tokens and guidelines that keep products consistent as they grow.', icon: Component },
      { title: 'Usability Testing', text: 'Watching real users with your product and iterating on what we learn.', icon: Eye },
      { title: 'UX Audits & Redesigns', text: 'A thorough review of your existing product with prioritised, practical fixes.', icon: ClipboardList },
      { title: 'Accessibility Review', text: 'Inclusive design that meets WCAG contrast, sizing and interaction standards.', icon: Accessibility },
    ],
    deliverables: [
      'Research summary & personas',
      'User flows and sitemap',
      'Wireframes',
      'Interactive Figma prototype',
      'High-fidelity UI for every screen',
      'Component library / design system',
      'Developer hand-off files & specs',
    ],
    tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
  },
  {
    id: 'web-development',
    category: 'web',
    number: '02',
    title: 'Web Development',
    short: 'Fast, responsive, search-friendly websites and web apps built with modern technology.',
    intro:
      'Your website is your hardest-working salesperson. We build fast, secure and responsive websites and web applications with modern frameworks — pixel-perfect from design, optimised for search and easy for you to manage.',
    icon: Code2,
    highlights: ['Business websites', 'E-commerce', 'Web apps (React / Next.js)', 'SEO & performance', 'Maintenance & support'],
    offerings: [
      { title: 'Business & Corporate Websites', text: 'Professional multi-page sites that build trust and turn visitors into clients.', icon: Globe },
      { title: 'Landing Pages', text: 'Focused, high-converting pages for launches, campaigns and lead generation.', icon: Rocket },
      { title: 'E-commerce Stores', text: 'Online shops with product catalogues, carts, checkout and mobile-money friendly payments.', icon: ShoppingCart },
      { title: 'Custom Web Applications', text: 'Portals, booking systems and dashboards built with React, Next.js and TypeScript.', icon: Layers },
      { title: 'Portfolio & Personal Sites', text: 'Elegant showcases for creatives, consultants and personal brands.', icon: Image },
      { title: 'CMS & Content Management', text: 'Edit your own content easily with WordPress or a modern headless CMS.', icon: Newspaper },
      { title: 'Responsive, Mobile-First Build', text: 'Layouts that look and work perfectly on phones, tablets and desktops.', icon: Smartphone },
      { title: 'SEO Foundations', text: 'Semantic markup, metadata, sitemaps and speed so customers can find you.', icon: Search },
      { title: 'Performance Optimisation', text: 'Lazy loading, code splitting and image optimisation for lightning-fast pages.', icon: Gauge },
      { title: 'API & Third-Party Integrations', text: 'Payments, maps, forms, analytics, CRMs and REST APIs connected seamlessly.', icon: Database },
      { title: 'Hosting, Domains & Deployment', text: 'We set up your domain, hosting, SSL and business email so you launch stress-free.', icon: Server },
      { title: 'Website Redesign', text: 'Breathe new life into an outdated site while protecting your search rankings.', icon: RefreshCw },
      { title: 'Maintenance & Support', text: 'Updates, backups, security checks and content changes after launch.', icon: Wrench },
      { title: 'Security & Accessibility', text: 'HTTPS, best-practice security and cross-browser, accessible code.', icon: ShieldCheck },
    ],
    deliverables: [
      'Fully responsive website or web app',
      'Contact forms & integrations',
      'On-page SEO setup',
      'Analytics setup',
      'Deployment to your domain',
      'Training on updating your content',
      'Post-launch support period',
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5 & CSS3', 'Git & GitHub', 'REST APIs'],
  },
  {
    id: 'graphic-design',
    category: 'graphic',
    number: '03',
    title: 'Graphic Design',
    short: 'Logos, brand identities and marketing visuals that make people remember you.',
    intro:
      'Imagination takes form through captivating visuals. From the logo that defines your business to the flyer that fills your event, we craft graphics that communicate your unique identity and leave a lasting impression.',
    icon: Palette,
    highlights: ['Logo design', 'Brand identity & guidelines', 'Print & marketing', 'Social media graphics', 'Packaging'],
    offerings: [
      { title: 'Logo Design', text: 'Distinctive, versatile logos that capture who you are — in every size and colour.', icon: PenTool },
      { title: 'Brand Identity Systems', text: 'Colour palettes, typography, patterns and visual language that work together.', icon: Palette },
      { title: 'Brand Guidelines', text: 'A clear brand book so your identity stays consistent wherever it appears.', icon: BookOpen },
      { title: 'Business Cards & Stationery', text: 'Letterheads, envelopes, invoices and cards that feel premium in hand.', icon: CreditCard },
      { title: 'Flyers & Posters', text: 'Eye-catching designs for events, promotions and announcements.', icon: Megaphone },
      { title: 'Brochures & Catalogues', text: 'Well-structured multi-page layouts that tell your story and sell your products.', icon: FileText },
      { title: 'Banners & Billboards', text: 'Roll-up banners, signage and large-format designs that command attention.', icon: Printer },
      { title: 'Social Media Graphics', text: 'Scroll-stopping post templates, stories, ads and profile branding.', icon: MessagesSquare },
      { title: 'Packaging & Labels', text: 'Product packaging and labels that stand out on the shelf.', icon: Package },
      { title: 'Merchandise & Apparel', text: 'Branded T-shirts, caps, mugs and corporate gifts.', icon: Shirt },
      { title: 'Presentations & Pitch Decks', text: 'Persuasive, beautifully designed decks for investors and clients.', icon: Presentation },
      { title: 'Infographics & Illustrations', text: 'Complex information turned into clear, engaging visuals.', icon: Brush },
      { title: 'Menus, Certificates & Event Materials', text: 'Restaurant menus, tickets, invitations, certificates and programmes.', icon: Tag },
      { title: 'Mockups & Motion Graphics', text: 'Realistic product mockups and simple animated graphics for digital use.', icon: Film },
      { title: 'Typography & Lettering', text: 'Custom type treatments that give your brand a unique voice.', icon: Type },
    ],
    deliverables: [
      'Logo in all formats (AI, SVG, PNG, PDF)',
      'Colour & typography palette',
      'Brand guidelines document',
      'Print-ready files with bleed',
      'Social-media-ready exports',
      'Editable source files on request',
    ],
    tools: ['Illustrator', 'Photoshop', 'InDesign', 'Figma'],
  },
];

export const process = [
  { step: '01', title: 'Discover', text: 'We listen first — your goals, audience, competitors and what success looks like.' },
  { step: '02', title: 'Design', text: 'Wireframes and concepts evolve into polished visuals, refined with your feedback.' },
  { step: '03', title: 'Develop', text: 'Designs become fast, responsive, tested products built with modern technology.' },
  { step: '04', title: 'Launch & Grow', text: 'We go live, hand over everything you need, and stay on hand to support your growth.' },
];

export const values = [
  { title: 'Design-led thinking', text: 'Every decision starts with your users and ends with a result that looks and feels exceptional.' },
  { title: 'Built to perform', text: 'Clean code, fast load times and SEO foundations — beauty that also delivers business results.' },
  { title: 'One consistent brand', text: 'From logo to website to flyer, your identity stays unmistakably yours across every touchpoint.' },
  { title: 'A true partnership', text: 'Clear communication, honest timelines and support long after launch day.' },
];

export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'Every project is different, so we quote individually. After a short discovery conversation we send a clear proposal with scope, timeline and price — no surprises.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on scope. A logo or landing page moves much faster than a full web application. You will receive a timeline with milestones before any work begins.',
  },
  {
    q: 'Can you handle design and development together?',
    a: 'Yes — that is our strength. We design the brand, craft the user experience and build the final product, so nothing gets lost between teams.',
  },
  {
    q: 'Will I be able to update my website myself?',
    a: 'Absolutely. We can set up an easy-to-use content management system and show you how to edit text, images and pages on your own.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. We offer maintenance and support for updates, backups, fixes and new features whenever you need them.',
  },
  {
    q: 'Do you work with clients outside Nairobi?',
    a: 'Definitely. We are based in Nairobi and work with clients across Kenya and beyond, collaborating remotely with ease.',
  },
];
