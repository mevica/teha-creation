import { usePageMeta } from '../hooks/usePageMeta';
import { Hero } from '../sections/Hero';
import { Marquee } from '../sections/Marquee';
import { Intro } from '../sections/Intro';
import { ServicesOverview } from '../sections/ServicesOverview';
import { FeaturedWork } from '../sections/FeaturedWork';
import { Showcase } from '../sections/Showcase';
import { Process } from '../sections/Process';
import { WhyUs } from '../sections/WhyUs';
import { Testimonials } from '../sections/Testimonials';
import { Tools } from '../sections/Tools';
import { CallToAction } from '../sections/CallToAction';

export default function Home() {
  usePageMeta('');
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <ServicesOverview />
      <Process />
      <FeaturedWork />
      <Showcase />
      <Testimonials />
      <WhyUs />
      <Tools />
      <CallToAction />
    </>
  );
}
