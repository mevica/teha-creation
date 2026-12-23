import { usePageMeta } from '../hooks/usePageMeta';
import { ButtonLink } from '../components/Button';
import { LogoMark } from '../components/Logo';
import { Blobs } from '../components/Effects';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <section className="dark relative isolate flex min-h-[85vh] items-center overflow-hidden bg-navy pt-32 pb-20 text-ink lg:mx-3 lg:mt-3 lg:rounded-[2.25rem]">
      <img src="/images/brand/hero-network.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full animate-ken-burns object-cover opacity-60" />
      <Blobs className="-z-10" />
      <div className="container-x relative text-center">
        <LogoMark className="mx-auto size-20 animate-float drop-shadow-[0_10px_30px_rgba(230,57,70,0.35)]" />
        <p className="mt-8 text-[clamp(6rem,4rem+10vw,12rem)] leading-none font-extrabold tracking-[-0.06em]">
          4<span className="text-gradient">0</span>4
        </p>
        <h1 className="mt-4 text-h3">This page wandered off.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you are looking for does not exist or has been moved.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/">Back home</ButtonLink>
          <ButtonLink to="/work" variant="outline">See our work</ButtonLink>
        </div>
      </div>
    </section>
  );
}
