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

/** A titled group of images on a project page, e.g. "Logo" or "Packaging". */
export interface GallerySection {
  title: string;
  images: string[];
}

export interface ProjectVideo {
  src: string;
  poster: string;
  title: string;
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
  /** Images shown on the project page. Projects with sections leave this empty. */
  gallery: string[];
  sections?: GallerySection[];
  videos?: ProjectVideo[];
  /** Live website, shown as an interactive preview with a "View website" button. */
  liveUrl?: string;
  /** Google Play listing for Android apps. */
  playStoreUrl?: string;
  links?: ProjectLink[];
  featured?: boolean;
}

const img = (path: string) => `/images/work/${path}`;
/** Images from one folder. Names without an extension are .webp files. */
const files = (folder: string, names: string[]) => names.map((n) => img(`${folder}/${/\.[a-z]+$/.test(n) ? n : `${n}.webp`}`));
const video = (name: string, title: string): ProjectVideo => ({ src: img(`videos/${name}.mp4`), poster: img(`videos/${name}-poster.webp`), title });

const kleptarSocial = files('brand-identity/kleptar', [
  'social-01-our-vision',
  'social-02-our-mission',
  'social-03-jump-on-kleptar',
  'social-04-easiest-fastest-most-reliable',
  'social-05-easiest-fastest-most-reliable-alt',
  'social-06-lot-to-love-more-to-save',
  'social-07-lot-to-love-more-to-save-alt',
  'social-08-lot-to-love-less-to-spend',
  'social-09-delightfully-capable',
  'social-10-renting-made-easy',
  'social-11-selling-made-easy',
  'social-12-buying-made-easy',
  'social-13-hundred-percent-affordable',
  'social-14-high-quality-housing',
  'social-15-list-your-property-for-rent',
  'social-16-list-your-property-for-sale',
  'social-17-sell-like-a-pro',
  'social-18-sell-anywhere',
  'social-19-stress-free-buying',
  'social-20-stress-free-renting',
  'social-21-stress-free-selling',
  'social-22-your-pass-to-luxury',
  'social-23-campaign-overview',
]);

const lotionFlyers = files('brand-identity/lotion-x', [
  'flyer-refreshen-your-natural-glow',
  'flyer-go-with-lotion-x',
  'flyer-organic-and-effective',
]);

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
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.carenuity.home',
    links: [{ label: 'Full case study on Behance', href: 'https://www.behance.net/gallery/208387457/Highfidelity-design' }],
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
    cover: img('carenuity-web/home.webp'),
    summary: 'A responsive landing page that introduces a smart home monitoring system and drives app downloads.',
    description: [
      'The Carenuity website introduces the smart home monitoring system, showing how the app and sensor let people track air quality, temperature, humidity and presence from anywhere — keeping loved ones healthy, comfortable and connected.',
      'We designed and developed a clean, responsive landing page that explains the product in seconds and guides visitors towards downloading the app.',
    ],
    scope: ['Web design', 'Front-end development', 'Responsive build', 'Deployment'],
    tools: ['Figma', 'React', 'Tailwind CSS'],
    gallery: [img('carenuity-web/home.webp')],
    liveUrl: 'https://carenuity-v2.netlify.app/',
    featured: true,
  },
  {
    slug: 'electronics-tech-website',
    title: 'ChipGlobe',
    subtitle: 'Corporate website for a chip design company',
    category: 'web',
    type: 'Website',
    cover: img('tech-web/home.webp'),
    summary: 'A modern, bilingual corporate website presenting chip design, verification and embedded systems services.',
    description: [
      'This corporate website presents a semiconductor company’s chip design, verification and embedded system services. We designed and built a clean, responsive interface that presents the brand’s services, customers and references in a modern, accessible layout.',
      'Built with a component-based architecture, the site is fast, easy to extend and looks sharp on every screen size.',
    ],
    scope: ['UI design', 'Front-end development', 'Performance optimisation', 'Responsive build'],
    tools: ['Next.js', 'React', 'Tailwind CSS'],
    gallery: [img('tech-web/home.webp')],
    liveUrl: 'https://chipglobe.netlify.app/',
  },
  {
    slug: 'solution-builder',
    title: 'Solution Builder',
    subtitle: 'IoT solutions web platform',
    category: 'web',
    type: 'Web Application',
    cover: img('solution-builder/home.webp'),
    summary: 'A web platform for finding and installing ready-made IoT applications for popular microcontroller boards.',
    description: [
      'Solution Builder helps makers, schools and companies find IoT applications that run on their hardware. Visitors browse by microcontroller, from the C3-Mini and D1-Mini to the ESP32 range, and install an application straight to their device.',
      'An IoT triple selector narrows results to solutions that work with an exact sensor, board and output combination, and advanced filters sort by what the app does, ecosystem, school or company. We designed and built a clean, responsive interface that keeps a large catalogue easy to explore.',
    ],
    scope: ['Web app UI design', 'Front-end development', 'Search & filtering', 'Responsive build'],
    tools: ['Figma', 'React', 'Tailwind CSS'],
    gallery: [img('solution-builder/home.webp')],
    liveUrl: 'https://sb-v2-dot-solution-builder-421307.ew.r.appspot.com/microcontrollers/c3-mini',
  },
  {
    slug: 'le-scent-website',
    title: 'Le Scent Web',
    subtitle: 'Perfume e-commerce website design',
    category: 'uiux',
    type: 'E-commerce Web Design',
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
    slug: 'setcat-brand-identity',
    title: 'Setcat Trading Company',
    subtitle: 'Brand identity & company profile',
    category: 'graphic',
    type: 'Brand Identity',
    cover: img('brand-identity/setcat/logo-wall-mockup.gif'),
    summary: 'A confident identity and a 14-page company profile for a trading and supplies company.',
    description: [
      'Setcat Trading Company supplies everything from hospital equipment and construction materials to food, uniforms and corporate gifts. They needed a brand that felt dependable across all of it. We designed the logo, colour palette and stationery, then carried the identity into business cards and signage.',
      'We also wrote and designed the company profile: a 14-page document that introduces the company, its vision and mission, every service line and its partners, ready for print and for sharing as a PDF.',
    ],
    scope: ['Logo design', 'Brand identity', 'Stationery', 'Business cards', 'Company profile', 'Mockups'],
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    gallery: [],
    sections: [
      {
        title: 'Logo & stationery',
        images: [
          ...files('brand-identity/setcat', ['logo-wall-mockup.gif', 'logo-paper-mockup.gif', 'stationery-mockup.gif', 'business-card-mockup']),
          img('business-cards/setcat-business-cards.webp'),
        ],
      },
      {
        title: 'Company profile',
        images: files('brand-identity/setcat', [
          'company-profile-cover-mockup.gif',
          'company-profile-mockup',
          'company-profile-spread-mockup.gif',
          'company-profile-01-cover',
          'company-profile-02-vision-and-mission',
          'company-profile-03-who-we-are',
          'company-profile-04-marketing',
          'company-profile-05-consultancy',
          'company-profile-06-distribution',
          'company-profile-07-hospital-equipment',
          'company-profile-08-construction-materials',
          'company-profile-09-food-supply',
          'company-profile-10-corporate-uniforms',
          'company-profile-11-books-and-school-supplies',
          'company-profile-12-corporate-gifts',
          'company-profile-13-our-partners',
          'company-profile-14-back-cover',
        ]),
      },
    ],
    featured: true,
  },
  {
    slug: 'kleptar-brand-identity',
    title: 'Kleptar',
    subtitle: 'Real estate brand identity & social campaign',
    category: 'graphic',
    type: 'Brand Identity',
    cover: img('brand-identity/kleptar/brand-guide-mockup.webp'),
    summary: 'A full brand for an online real estate platform: logo, brand guide, a 22-post social campaign and video ads.',
    description: [
      'Kleptar is an online platform where people buy, sell and rent property. We built the brand from the ground up: a logo that joins the letter K with a rooftop, a navy and yellow palette, typography and a brand guide that keeps everything consistent.',
      'We then launched the brand with a social media campaign of more than twenty posts and two animated video ads, each speaking to buyers, sellers and renters in a clear, confident voice.',
    ],
    scope: ['Logo design', 'Brand guidelines', 'Business cards', 'Social media campaign', 'Video ads'],
    tools: ['Illustrator', 'Photoshop', 'Premiere Pro'],
    gallery: [],
    sections: [
      {
        title: 'Logo & brand guide',
        images: [
          img('brand-identity/kleptar/brand-guide-mockup.webp'),
          img('logos/kleptar-logo.gif'),
          img('business-cards/kleptar-business-cards.webp'),
          ...files('brand-identity/kleptar', [
            'brand-guide-01-cover',
            'brand-guide-02-logo',
            'brand-guide-03-logo-on-backgrounds',
            'brand-guide-04-inspiration',
            'brand-guide-05-typeface',
            'brand-guide-06-colour-palette',
            'brand-guide-07-vision',
            'brand-guide-08-mission',
            'brand-guide-09-stationery-mockup',
          ]),
        ],
      },
      {
        title: 'Social media campaign',
        images: [img('brand-identity/kleptar/social-media-mockup.gif'), ...kleptarSocial],
      },
    ],
    videos: [video('kleptar-ad-1', 'Kleptar video ad 1'), video('kleptar-ad-2', 'Kleptar video ad 2')],
    featured: true,
  },
  {
    slug: 'lotion-x-brand-identity',
    title: 'Lotion X',
    subtitle: 'Body lotion branding, packaging & launch',
    category: 'graphic',
    type: 'Brand Identity & Packaging',
    cover: img('brand-identity/lotion-x/packaging-bottle-and-box-studio.webp'),
    summary: 'Logo, brand guide, bottle and box packaging, launch flyers and motion graphics for an organic body lotion.',
    description: [
      'Lotion X is an organic, environmentally friendly body lotion. The logo blends a lotion drop, a woman’s profile and fresh leaves into one mark, supported by a palette of rich and fresh greens.',
      'We designed the packaging for the 100 ml and 50 ml bottles and boxes, the label artwork, product mockups, launch flyers for social media and short motion graphics that introduce the product.',
    ],
    scope: ['Logo design', 'Brand guidelines', 'Packaging & labels', 'Product mockups', 'Launch flyers', 'Motion graphics'],
    tools: ['Illustrator', 'Photoshop', 'After Effects'],
    gallery: [],
    sections: [
      {
        title: 'Logo',
        images: files('brand-identity/lotion-x', [
          'logo-green-on-white',
          'logo-white-on-green',
          'logo-white-on-black',
          'logo-green-on-black',
          'logo-icon-face',
          'logo-icon-leaf',
        ]),
      },
      {
        title: 'Packaging',
        images: files('brand-identity/lotion-x', [
          'packaging-bottle-and-box-studio',
          'packaging-100ml-bottle-and-box-dark',
          'packaging-100ml-bottle-light',
          'packaging-100ml-bottle-dark',
          'packaging-50ml-bottle-and-box-light',
          'packaging-50ml-bottle-and-box-dark',
          'packaging-50ml-bottle-light',
          'packaging-50ml-bottle-dark',
          'packaging-bottle-tilted-mockup',
          'packaging-label-design',
        ]),
      },
      { title: 'Launch flyers', images: lotionFlyers },
      {
        title: 'Brand guide',
        images: files('brand-identity/lotion-x', [
          'brand-guide-01-cover',
          'brand-guide-02-logo',
          'brand-guide-03-inspiration',
          'brand-guide-04-logo-on-backgrounds',
          'brand-guide-05-100ml-packaging',
          'brand-guide-06-100ml-packaging-mockup',
          'brand-guide-07-50ml-packaging',
          'brand-guide-08-50ml-packaging-mockup',
          'brand-guide-09-launch-poster',
          'brand-guide-10-social-media-artworks',
          'brand-guide-11-typeface',
          'brand-guide-12-typeface-script',
          'brand-guide-13-colour-palette',
        ]),
      },
    ],
    videos: [
      video('lotion-x-motion-graphics-1', 'Lotion X motion graphics 1'),
      video('lotion-x-motion-graphics-2', 'Lotion X motion graphics 2'),
      video('lotion-x-motion-graphics-3', 'Lotion X motion graphics 3'),
    ],
    featured: true,
  },
  {
    slug: 'le-scent-brand-identity',
    title: 'Le Scent',
    subtitle: 'Perfume brand identity',
    category: 'graphic',
    type: 'Brand Identity',
    cover: img('brand-identity/le-scent/brand-guide-mockup.webp'),
    summary: 'A sensual, modern identity for a perfume brand: primary and secondary logos, brand guide and bottle design.',
    description: [
      'Le Scent’s logo turns the letters L and S into a heart-shaped perfume bottle, wrapped in a palette of purple and pink. A circular secondary logo works on labels, packaging and social media.',
      'The brand guide sets out the logos, colours and typography, and we carried the identity onto perfume bottle labels and business cards.',
    ],
    scope: ['Logo design', 'Secondary logo', 'Brand guidelines', 'Bottle labels', 'Business cards'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [],
    sections: [
      {
        title: 'Logo & products',
        images: [
          img('brand-identity/le-scent/brand-guide-mockup.webp'),
          img('logos/le-scent-logo.webp'),
          img('brand-identity/le-scent/perfume-bottle-black-label.webp'),
          img('brand-identity/le-scent/perfume-bottle-white-label.webp'),
          img('business-cards/le-scent-business-cards.webp'),
        ],
      },
      {
        title: 'Brand guide',
        images: files('brand-identity/le-scent', [
          'brand-guide-01-cover',
          'brand-guide-02-primary-logo',
          'brand-guide-03-secondary-logo',
          'brand-guide-04-logo-on-backgrounds',
          'brand-guide-05-inspiration',
          'brand-guide-06-typeface',
          'brand-guide-07-colour-palette',
          'brand-guide-08-product-mockup',
        ]),
      },
    ],
  },
  {
    slug: 'medstar-brand-identity',
    title: 'Medstar Hospital Center',
    subtitle: 'Healthcare logo & brand presentation',
    category: 'graphic',
    type: 'Brand Identity',
    cover: img('brand-identity/medstar/presentation-02-logo-cover.webp'),
    summary: 'A caring, trustworthy healthcare identity built around a human figure, a cross and a capsule.',
    description: [
      'Medstar’s mark combines three ideas: a person, the medical cross and a capsule of medicine, joined into a single friendly symbol. Calm blues, a clear typeface pairing and a repeatable pattern make the brand feel professional and reassuring.',
      'The brand presentation walks through the concept, colours and typography, and shows the identity on signage, stationery and staff uniforms.',
    ],
    scope: ['Logo design', 'Design concept', 'Colour & typography', 'Brand pattern', 'Merchandise mockups'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      ...files('brand-identity/medstar', [
        'presentation-02-logo-cover',
        'presentation-03-design-concept',
        'presentation-04-colours',
        'presentation-05-typography',
        'presentation-06-merchandise-mockups',
        'brand-board-overview',
      ]),
      img('logos/medstar-hospital-center-logo.webp'),
    ],
  },
  {
    slug: 'sherehee-events-brand-identity',
    title: 'Sherehee Events',
    subtitle: 'Events & photography brand identity',
    category: 'graphic',
    type: 'Brand Identity',
    cover: img('brand-identity/sherehee-events/presentation-01-primary-logo.webp'),
    summary: 'A joyful, colourful identity for an events and photography company that makes every moment beautiful.',
    description: [
      'Sherehee Events plans and captures weddings, birthdays, graduations and other celebrations. The identity brings together the two sides of the business: confetti-like shapes for the celebration, and a lens and camera for the photography.',
      'The brand presentation explains the concept behind the mark, shows the primary and photography versions of the logo, and sets out the typography and colour codes. We carried the identity onto business cards that list the company’s services.',
    ],
    scope: ['Logo design', 'Logo variations', 'Design concept', 'Colour & typography', 'Business cards'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      ...files('brand-identity/sherehee-events', [
        'presentation-01-primary-logo',
        'presentation-02-photography-logo',
        'presentation-03-logo-concept',
        'presentation-04-typography',
        'presentation-05-colour-codes',
      ]),
      img('business-cards/sherehee-events-business-cards.webp'),
    ],
  },
  {
    slug: 'logo-design-collection',
    title: 'Logo Collection',
    subtitle: 'Logo design for growing brands',
    category: 'graphic',
    type: 'Logo Design',
    cover: img('logos/cate-infinity-logo.webp'),
    summary: 'More than twenty logos crafted to give businesses a memorable, distinctive identity.',
    description: [
      'A logo plays a big role in shaping a brand’s identity. These marks were designed for businesses of every kind, from hotels, funeral services and drilling companies to events, media, honey and fashion brands. Each one is built to be simple, memorable and versatile across digital and print.',
    ],
    scope: ['Brand discovery', 'Concept sketches', 'Logo design', 'Logo presentations', 'Mockups'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: [],
    sections: [
      {
        title: 'Logos',
        images: files('logos', [
          'cate-infinity-logo',
          'chaka-fast-food-logo',
          'dawn-drilling-logo',
          'dj-klins-logo',
          'esteem-collection-logo',
          'fun-valley-estates-logo',
          'hotel-dore-logo',
          'irenex-media-production-logo',
          'kleptar-logo.gif',
          'le-scent-logo',
          'lotion-x-logo',
          'makeduro-creations-logo',
          'medstar-hospital-center-logo',
          'memojowin-de-five-logo.gif',
          'mevizz-honey-logo',
          'rockport-geoworks-logo',
          'setcat-trading-logo',
          'sherehee-events-logo',
          'techbridge-logo',
          'teha-creation-logo',
          'toshleen-funeral-services-logo',
          'zionblaze-group-logo',
        ]),
      },
    ],
    featured: true,
  },
  {
    slug: 'posters-and-flyers',
    title: 'Posters & Flyers',
    subtitle: 'Business, church, event and social media design',
    category: 'graphic',
    type: 'Posters & Flyers',
    cover: img('posters-and-flyers/church/pastors-and-leaders-seminar-kitui.webp'),
    summary: 'Eye-catching posters, flyers, price lists and invitations for businesses, churches and personal events.',
    description: [
      'From product launches and price lists to church conferences, seminars and wedding invitations, we design posters that stop the scroll and get the message across at a glance.',
      'Each design is delivered sized for social media, WhatsApp status and print, so one artwork works everywhere a client needs it.',
    ],
    scope: ['Business flyers', 'Price lists', 'Social media posts', 'Church & event posters', 'Invitations & cards'],
    tools: ['Photoshop', 'Illustrator', 'Canva'],
    gallery: [],
    sections: [
      {
        title: 'Business & product flyers',
        images: [
          ...files('posters-and-flyers/business', [
            'teha-creation-services-poster',
            'glam-by-tatu-price-list',
            'trecial-nails-and-beauty-price-list',
            'sweet-honey-from-kitui-poster',
            'mevizz-honey-banner',
            'summer-trip-travel-poster',
            'lets-travel-poster',
            'lets-hike-travel-poster',
            'toshleen-funeral-services-poster',
            'watoria-enterprises-flyer',
          ]),
          ...lotionFlyers,
        ],
      },
      {
        title: 'Church & event posters',
        images: files('posters-and-flyers/church', [
          'pastors-and-leaders-seminar-kitui',
          'leaders-seminar-mutomo',
          'breakthrough-conference-17th-poster',
          'breakthrough-conference-18th-poster',
          'breakthrough-conference-19th-poster',
          'breakthrough-convention-20th-poster',
          'youth-conference-poster',
          'compassion-youth-camp-poster',
          'revivals-poster',
          'youth-chair-project-poster',
          'youth-chair-project-invitation-card',
        ]),
      },
      {
        title: 'Cards & invitations',
        images: files('posters-and-flyers/cards', [
          'esther-and-sammy-pre-wedding-invitation',
          'esther-and-sammy-invitation-card',
          'sifa-parents-visit-invitation',
          'sifa-thank-you-card',
          'mercy-graduation-card',
          'exam-good-luck-card',
        ]),
      },
      { title: 'Social media campaign: Kleptar', images: kleptarSocial },
    ],
    featured: true,
  },
  {
    slug: 'business-card-design',
    title: 'Business Cards',
    subtitle: 'Business card design & mockups',
    category: 'graphic',
    type: 'Print Design',
    cover: img('business-cards/hotel-dore-business-cards-black.webp'),
    summary: 'Professional business cards that make a strong first impression, from minimal to luxurious.',
    description: [
      'A business card is often the first piece of a brand people hold in their hands. We design cards that match each brand’s personality, from bold and colourful to black-and-gold luxury, and deliver print-ready files with bleed and crop marks.',
    ],
    scope: ['Business card design', 'Print-ready artwork', 'Photorealistic mockups'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: files('business-cards', [
      'hotel-dore-business-cards-black',
      'hotel-dore-business-cards',
      'hotel-dore-card-holder-mockup',
      'techbridge-business-cards',
      'toshleen-business-cards',
      'kleptar-business-cards',
      'le-scent-business-cards',
      'chaka-fast-food-business-cards',
      'setcat-business-cards',
      'sherehee-events-business-cards',
      'faith-muema-business-cards',
      'faith-muema-business-cards-wood',
    ]),
  },
  {
    slug: 'banner-design',
    title: 'Banners & Signage',
    subtitle: 'Shop banners, billboards & church banners',
    category: 'graphic',
    type: 'Print Design',
    cover: img('banners/goshen-boutique-billboard-mockup.webp'),
    summary: 'Large-format banners and signage that are readable from across the street.',
    description: [
      'Banners have seconds to get noticed. We design shop banners, billboards and church banners with strong hierarchy, bold colour and contact details that are easy to read from a distance, and prepare them for large-format printing.',
    ],
    scope: ['Shop banners', 'Billboards', 'Church banners', 'Large-format print files'],
    tools: ['Photoshop', 'Illustrator'],
    gallery: files('banners', [
      'goshen-boutique-billboard-mockup',
      'goshen-boutique-banner',
      'teha-creation-services-banner',
      'toshleen-funeral-services-banner',
      'mj-gifts-and-treasures-banner',
      'church-year-of-growth-banner',
    ]),
  },
  {
    slug: 'roll-up-banner-design',
    title: 'Roll-up Banners',
    subtitle: 'Pull-up banners for churches, schools, businesses & memorials',
    category: 'graphic',
    type: 'Print Design',
    cover: img('roll-up-banners/jcc-mutomo-year-of-the-word-roll-up-banner.webp'),
    summary: 'Tall, eye-catching roll-up banners for church services, school events, businesses and memorials.',
    description: [
      'A roll-up banner has to work from across a room. We design pull-up banners with a clear message at eye level, strong photography and bold colour, for church themes and services, school graduations, business profiles and memorial services.',
      'Each banner is set up at full size for large-format printing, with bleed and safe areas so nothing important is lost in the stand.',
    ],
    scope: ['Roll-up banners', 'Church & event banners', 'Memorial banners', 'Business banners', 'Large-format print files'],
    tools: ['Photoshop', 'Illustrator'],
    gallery: files('roll-up-banners', [
      'jcc-mutomo-year-of-the-word-roll-up-banner',
      'jcc-mutomo-five-pillars-roll-up-banner',
      'jcc-mutomo-vision-and-mission-roll-up-banner',
      'jcc-mutomo-family-service-roll-up-banner',
      'jcc-mutomo-family-service-roll-up-banner-2',
      'adonai-springs-graduation-roll-up-banner',
      'fikisha-roll-up-banner',
      'james-maundu-memorial-roll-up-banner',
      'moses-ogola-abuya-memorial-roll-up-banner',
    ]),
  },
  {
    slug: 'letterhead-design',
    title: 'Letterheads',
    subtitle: 'Branded letterheads for businesses & churches',
    category: 'graphic',
    type: 'Stationery Design',
    cover: img('letterheads/quad-nova-group-letterhead-and-business-cards-mockup.webp'),
    summary: 'Professional letterheads that make every letter, quote and invoice look on-brand.',
    description: [
      'A letterhead is often the first printed thing a client receives from a business. We design letterheads that carry the logo, colours and contact details neatly, leaving plenty of room for the letter itself.',
      'Each one is delivered as a print-ready file, ready for the team to use for letters, quotes and invoices.',
    ],
    scope: ['Letterhead design', 'Stationery', 'Print-ready files'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: files('letterheads', [
      'quad-nova-group-letterhead-and-business-cards-mockup',
      'baked-by-barat-letterhead-mockup',
      'prime-choice-supermarket-letterhead-mockup',
      'jcc-mutha-letterhead-mockup',
    ]),
  },
  {
    slug: 'brochure-design',
    title: 'Brochures',
    subtitle: 'Tri-fold brochure design',
    category: 'graphic',
    type: 'Print Design',
    cover: img('brochures/rockport-geoworks-brochure-mockup.webp'),
    summary: 'Clear, well-structured brochures for a geology consultancy and a college.',
    description: [
      'Brochures need to tell a complete story in a few folds. We designed tri-fold brochures for Rockport Geoworks, a drilling and geology consultancy, and for a college presenting its faculties and courses, with clear sections, strong imagery and easy-to-find contact details.',
    ],
    scope: ['Content layout', 'Tri-fold brochures', 'Print-ready artwork', 'Mockups'],
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    gallery: files('brochures', [
      'rockport-geoworks-brochure-mockup',
      'rockport-geoworks-brochure-outside',
      'rockport-geoworks-brochure-inside',
      'institution-brochure-mockup',
      'institution-brochure-outside',
      'institution-brochure-inside',
    ]),
  },
  {
    slug: 'merchandise-design',
    title: 'Merchandise & Branded Items',
    subtitle: 'T-shirts, mugs, hoodies & notebooks',
    category: 'graphic',
    type: 'Merchandise',
    cover: img('merchandise/christmas-t-shirt-tote-bag-and-mug-red.webp'),
    summary: 'Branded merchandise and seasonal designs on t-shirts, tote bags, mugs, hoodies and notebooks.',
    description: [
      'Merchandise keeps a brand in people’s hands long after an event. We design artwork for t-shirts, tote bags, mugs, hoodies, diaries and notebooks, including seasonal collections, and present them in realistic mockups before printing.',
    ],
    scope: ['Merchandise artwork', 'Seasonal designs', 'Branded stationery', 'Product mockups'],
    tools: ['Illustrator', 'Photoshop'],
    gallery: files('merchandise', [
      'christmas-t-shirt-tote-bag-and-mug-red',
      'christmas-t-shirt-tote-bag-and-mug-dark',
      'christmas-hoodie',
      'christmas-mugs',
      'teha-creation-branded-notebook',
      'johns-diary-notebook-leather',
      'johns-diary-notebook-dark',
    ]),
  },
  {
    slug: 'video-ads-motion-graphics',
    title: 'Video Ads & Motion Graphics',
    subtitle: 'Short animated ads for social media',
    category: 'graphic',
    type: 'Motion Graphics',
    cover: img('videos/kleptar-ad-2-poster.webp'),
    summary: 'Short, animated video ads that bring brands to life on social media.',
    description: [
      'Movement grabs attention. We turn brand assets into short animated ads and product videos, sized for Instagram, Facebook, TikTok and WhatsApp status.',
    ],
    scope: ['Motion graphics', 'Video ads', 'Product animation', 'Social media formats'],
    tools: ['After Effects', 'Premiere Pro', 'Photoshop'],
    gallery: [],
    videos: [
      video('kleptar-ad-1', 'Kleptar video ad 1'),
      video('kleptar-ad-2', 'Kleptar video ad 2'),
      video('lotion-x-motion-graphics-1', 'Lotion X motion graphics 1'),
      video('lotion-x-motion-graphics-2', 'Lotion X motion graphics 2'),
      video('lotion-x-motion-graphics-3', 'Lotion X motion graphics 3'),
    ],
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);

/** Every image of a project, in display order. */
export const allImages = (p: Project) => (p.sections ? p.sections.flatMap((s) => s.images) : p.gallery);

/** The small version of an image, used in grids. The full image opens in the lightbox. */
export const thumb = (src: string) => (src.startsWith('/images/work/') && !src.includes('/videos/') ? src.replace(/\.[a-z]+$/i, '.thumb.webp') : src);

/** A readable description of an image, taken from its file name. */
export const imageLabel = (src: string) =>
  (src.split('/').pop() ?? '')
    .replace(/\.[a-z]+$/i, '')
    .replace(/^(\d+|[a-z-]+?-\d+)-/, '')
    .replace(/-/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
