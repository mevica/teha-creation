import { useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageBanner } from '../components/PageBanner';
import { SocialLinks } from '../components/SocialLinks';
import { Reveal } from '../components/Reveal';
import { BehanceIcon, WhatsAppIcon } from '../components/BrandIcons';
import { services } from '../data/services';
import { site } from '../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-2xl border border-line bg-bg px-5 py-4 text-ink placeholder:text-muted/70 transition-colors outline-none focus:border-accent focus:ring-4 focus:ring-accent/10';

function Field({ label, htmlFor, children, optional }: { label: string; htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

const contactCards = [
  { icon: Mail, label: 'Email us', value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: 'Call us', value: site.phone, href: site.phoneHref },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat with us instantly', href: site.whatsappHref },
  { icon: MapPin, label: 'Studio', value: site.location },
  { icon: BehanceIcon, label: 'Behance', value: 'See more of our work', href: site.behance },
];

export default function Contact() {
  usePageMeta('Contact', `Start a project with ${site.name}. Tell us about your website, app or brand.`);
  const [params] = useSearchParams();
  const preselected = services.find((s) => s.id === params.get('service'))?.title ?? '';
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a Formspree ID (see .env.example), fall back to the visitor's email app.
    if (!site.formspreeId) {
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || '-'}`,
        `Company: ${data.get('company') || '-'}`,
        `Service: ${data.get('service') || '-'}`,
        '',
        String(data.get('message') ?? ''),
      ].join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project enquiry')}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <PageBanner
        image="/images/work/print/brochure.webp"
        imagePosition="center 45%"
        crumb="Contact"
        eyebrow="Contact"
        title={<>Let’s build something <span className="text-gradient">extraordinary.</span></>}
        text="Tell us about your project — a new website, a mobile app, or a brand that needs a fresh look. We would love to hear your ideas."
      />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <ul className="space-y-4">
              {contactCards.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-accent transition-colors group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{label}</span>
                      <span className="mt-0.5 block font-medium break-all">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group card flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift">
                        {inner}
                      </a>
                    ) : (
                      <div className="group card flex items-center gap-4 p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="card mt-4 p-6">
              <h2 className="text-sm font-semibold tracking-wider uppercase">Follow us</h2>
              <p className="mt-2 text-sm text-muted">
                Facebook <a href={site.facebook.href} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent-2">{site.facebook.handle}</a>
                {' · '}Instagram <a href={site.instagram.href} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent-2">{site.instagram.handle}</a>
              </p>
              <SocialLinks className="mt-5" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="card relative overflow-hidden p-6 shadow-lift sm:p-12">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-blue via-[#8b3fd9] to-brand-red" />
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="size-16 text-brand-blue dark:text-brand-blue-light" />
                    <h2 className="mt-6 text-h2">Thank you!</h2>
                    <p className="mt-3 max-w-md text-muted">Your message is on its way. We will review your project details and get back to you soon.</p>
                    <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm font-semibold text-accent-2 hover:underline">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div>
                      <h2 className="text-h2">Start a project</h2>
                      <p className="mt-2 text-muted">Fill in the form and we will be in touch.</p>
                    </div>

                    <input type="hidden" name="_subject" value="New project enquiry — Teha Creation website" />
                    {/* Honeypot field: hidden from people, catches spam bots */}
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Your name" htmlFor="name">
                        <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" className={inputClass} />
                      </Field>
                      <Field label="Email address" htmlFor="email">
                        <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={inputClass} />
                      </Field>
                      <Field label="Phone number" htmlFor="phone" optional>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+254 7XX XXX XXX" className={inputClass} />
                      </Field>
                      <Field label="Company / brand" htmlFor="company" optional>
                        <input id="company" name="company" autoComplete="organization" placeholder="Your business name" className={inputClass} />
                      </Field>
                    </div>

                    <fieldset>
                      <legend className="mb-3 text-sm font-semibold">What can we help with?</legend>
                      <div className="flex flex-wrap gap-3">
                        {[...services.map((s) => s.title), 'Not sure yet'].map((option) => (
                          <label key={option} className="cursor-pointer">
                            <input type="radio" name="service" value={option} defaultChecked={option === preselected} className="peer sr-only" />
                            <span className="inline-block rounded-full border border-line px-5 py-2.5 text-sm transition-colors peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-accent/30 hover:border-accent">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Tell us about your project" htmlFor="message">
                      <textarea id="message" name="message" required rows={6} placeholder="Your goals, timeline, and anything else we should know…" className={`${inputClass} resize-y`} />
                    </Field>

                    {status === 'error' && (
                      <p role="alert" className="rounded-2xl border border-brand-red/30 bg-brand-red/10 px-5 py-4 text-sm">
                        Something went wrong sending your message. Please try again, or email us at{' '}
                        <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-8 py-4 font-semibold text-white shadow-lg shadow-brand-red/25 transition-all hover:bg-brand-red-deep disabled:opacity-70 sm:w-auto"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="size-4 animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <Send className="size-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
