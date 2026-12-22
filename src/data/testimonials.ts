// PLACEHOLDER TESTIMONIALS — these quotes and names are sample text.
// Replace them with real client feedback (with the client's permission) before the site goes live.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  service: 'UI/UX Design' | 'Web Development' | 'Graphic Design';
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Teha Creation took our rough idea and turned it into a website our customers love. The design is clean, it loads fast, and it finally reflects the quality of our brand.',
    name: 'Amina Wanjiru',
    role: 'Founder, Fashion Boutique',
    service: 'Web Development',
  },
  {
    quote:
      'They designed our mobile app from research to final screens. Every decision was explained clearly, and the prototype made it easy to get our whole team on board.',
    name: 'Brian Otieno',
    role: 'Product Lead, Health-tech Startup',
    service: 'UI/UX Design',
  },
  {
    quote:
      'Our new logo and brand guidelines gave the business a completely fresh, professional look. We are proud every time we hand out our business cards.',
    name: 'Grace Mutua',
    role: 'Director, Trading Company',
    service: 'Graphic Design',
  },
  {
    quote:
      'Communication was excellent from start to finish. Feedback was always welcomed, timelines were respected, and the online store exceeded our expectations.',
    name: 'David Kamau',
    role: 'Owner, Online Retail Store',
    service: 'Web Development',
  },
  {
    quote:
      'The flyers and social media graphics they created for our events were eye-catching and on-brand. Creative, quick and genuinely easy to work with.',
    name: 'Faith Njeri',
    role: 'Events Coordinator',
    service: 'Graphic Design',
  },
  {
    quote:
      'From the landing page to the app screens, everything feels consistent and polished. It is rare to find design and development done this well by one team.',
    name: 'Kevin Mwangi',
    role: 'Co-founder, Tech Startup',
    service: 'UI/UX Design',
  },
];
