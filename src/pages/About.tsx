import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Intro } from '../sections/Intro';
import { WhyUs } from '../sections/WhyUs';
import { Testimonials } from '../sections/Testimonials';
import { Tools } from '../sections/Tools';
import { CallToAction } from '../sections/CallToAction';
import { site } from '../data/site';

const pillars = [
  {
    title: 'Our mission',
    text: 'To help businesses and creators innovate their world with digital products and brands that are beautiful, useful and built to last.',
  },
  {
    title: 'Our vision',
    text: 'To be the studio growing brands across Africa and beyond turn to when they want design and technology that truly moves people.',
  },
  {
    title: 'Our promise',
    text: 'Meticulous attention to detail, honest communication and work we would proudly put our own name on — every single time.',
  },
];

export default function About() {
  usePageMeta('About Us', `Learn about ${site.name}, a creative studio for web development, UI/UX and graphic design in ${site.location}.`);
  return (
    <>
      <PageBanner
        image="/images/brand/teha-office.webp"
        imagePosition="center 40%"
        crumb="About"
        eyebrow="About Teha Creation"
        title={<>We exist to <span className="text-gradient">innovate your world.</span></>}
        text="Teha Creation is a creative studio based in Nairobi. We combine user-centred design, modern web development and bold graphic design to help brands look exceptional and perform even better."
      />


      <Intro />

      <section className="bg-surface-2/60 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="What drives us"
            title={<>Purpose behind every <span className="text-gradient">pixel.</span></>}
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <article className="card group h-full p-9 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                  <span className="text-5xl font-extrabold tracking-tighter text-gradient">0{i + 1}</span>
                  <h3 className="mt-6 text-h3">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <Testimonials />
      <Tools />
      <CallToAction />
    </>
  );
}
