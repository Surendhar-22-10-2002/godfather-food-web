import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, CalendarClock, Flame, HeartHandshake, Leaf, MapPin, Phone, Timer } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SmartImage } from '../components/ui/SmartImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import {
  selectStorefrontMedia,
  selectStorefrontSection,
  selectStorefrontSite,
} from '../features/storefront/storefrontSlice';

const values = [
  {
    icon: Timer,
    title: 'Cooked fresh to order',
    text: 'Pizzas are hand-stretched, grills are fired to order and our Indian curries and biryanis are prepared fresh when you order — never sitting under a lamp.',
  },
  {
    icon: Flame,
    title: 'Pizza, grill and Indian kitchen',
    text: 'One kitchen, three crafts. From stone-baked pizza and charcoal kebabs to clay-oven tandoori and slow-sealed Dum Biryani, there is something for every appetite at the table.',
  },
  {
    icon: HeartHandshake,
    title: 'Part of Driffield since 2010',
    text: 'We have been feeding Driffield and the surrounding villages from 25 Mill Street since 2010 — for family dinners, match nights, celebrations and everything in between.',
  },
  {
    icon: Leaf,
    title: 'Clear about what is in your food',
    text: 'Vegetarian dishes are marked with a V exactly as on our printed menu. Full allergen information is available on request — just ask our team when ordering.',
  },
];

const gallery = [
  { src: '/images/about/feast.webp', alt: 'A shared feast of pizzas, grills and sides', title: 'Made for sharing' },
  { src: '/images/about/pizza.webp', alt: 'Freshly baked pizza on a wooden board', title: 'Hand-stretched pizza' },
  {
    src: '/images/about/steak.webp',
    alt: 'Flame-grilled steak with rosemary',
    title: 'Charcoal grill',
    frameClass: 'bg-charcoal',
    imgClassName: 'object-bottom',
  },
];

export default function AboutPage() {
  const site = useSelector(selectStorefrontSite);
  const galleryMedia = useSelector((s) => selectStorefrontMedia(s, 'ABOUT', 'KITCHEN_GALLERY'));
  const value1 = useSelector((s) => selectStorefrontSection(s, 'ABOUT', 'VALUE_1'));
  const value2 = useSelector((s) => selectStorefrontSection(s, 'ABOUT', 'VALUE_2'));
  const value3 = useSelector((s) => selectStorefrontSection(s, 'ABOUT', 'VALUE_3'));
  const value4 = useSelector((s) => selectStorefrontSection(s, 'ABOUT', 'VALUE_4'));

  const resolvedValues = [value1, value2, value3, value4].map((sec, idx) =>
    sec?.title ? { ...values[idx], title: sec.title, text: sec.description || values[idx].text } : values[idx],
  );
  const resolvedGallery =
    galleryMedia.length > 0
      ? galleryMedia.map((m) => ({ src: m.imageUrl, alt: m.altText || m.title, title: m.title }))
      : gallery;

  usePageMeta({
    title: 'About Us',
    description:
      'The Godfather Food has served Driffield from 25 Mill Street since 2010 — hand-stretched pizzas, char-grilled kebabs, burgers and a proper Indian kitchen, cooked fresh to order.',
    path: '/about',
  });

  return (
    <div className="bg-cream">
      <section
        data-edit-block='{"type":"PAGE_SECTION","pageCode":"ABOUT","sectionCode":"HERO"}'
        className="surface-forest relative overflow-hidden"
      >
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-10 h-[360px] w-[360px] rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full border border-gold/10" aria-hidden="true" />
        <span className="edge-serial edge-serial-light" aria-hidden="true">
          Our story · Driffield · Since 2010
        </span>
        <div className="container-lux relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="animate-fade-up">
            <span className="eyebrow eyebrow-light">Our story</span>
            <h1 className="mt-4 text-balance text-[clamp(2.625rem,11.2vw,3.375rem)] leading-[0.95] text-cream-light sm:mt-5 sm:text-6xl sm:leading-[0.94] lg:text-7xl">
              Fresh food.
              <em className="block font-display italic text-gold-light">Happy people.</em>
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-cream/75 sm:mt-6 sm:text-base">
              The Godfather Food is an independent kitchen in the heart of Driffield. Since 2010 we have brought together
              artisan pizzas, steaming kebabs, stacked burgers, Italian-inspired specialities and a proper Indian kitchen —
              all cooked fresh to order for delivery or collection.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link to="/menu" className="btn btn-gold btn-lg">
                Explore the menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg">
                Find us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[320px] animate-fade-up pb-6 delay-2 sm:max-w-[440px]">
            <div
              className="pointer-events-none absolute left-0 top-8 hidden h-[70%] w-[72%] rounded-t-full border border-gold/35 sm:block"
              aria-hidden="true"
            />
            <div className="arch-frame media-frame relative aspect-[4/5] w-[78%] border border-gold/40 shadow-[0_44px_84px_-38px_rgba(0,0,0,0.75)]">
              <SmartImage
                src="/images/about/feast.webp"
                alt="A generous spread of dishes from The Godfather Food kitchen"
                className="h-full w-full"
                eager
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 60vw, 74vw"
              />
            </div>
            {/* Floating cutout card: transparent wrap art sits on a cream tile */}
            <div className="absolute bottom-6 right-0 w-28 rotate-3 rounded-[1.25rem] border border-gold/30 bg-gradient-to-b from-cream-light to-cream-deep p-2 shadow-[0_26px_48px_-22px_rgba(0,0,0,0.7)] sm:bottom-9 sm:w-40 sm:p-2.5">
              <div className="media-frame aspect-square w-full rounded-[0.95rem] bg-forest-deep/90">
                <SmartImage
                  src="/images/hero/hero-wrap.webp"
                  alt="Toasted wrap sliced and ready to serve"
                  className="h-full w-full p-2"
                  transparent
                  fit="contain"
                  sizes="(min-width: 640px) 152px, 104px"
                />
              </div>
            </div>
            <div className="absolute left-0 top-6 rounded-2xl border border-gold/45 bg-forest-deep/92 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_22px_38px_-18px_rgba(0,0,0,0.75)] backdrop-blur-md sm:top-8 sm:px-4 sm:py-3">
              <p className="font-display text-2xl font-semibold leading-none text-gold-light sm:text-3xl">2010</p>
              <p className="mt-1 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-cream/85 sm:text-[0.6rem]">
                Serving Driffield since
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values — numbered atelier cards on a warm porcelain surface */}
      <section
        data-edit-block='{"type":"PAGE_SECTION","pageCode":"ABOUT","sectionCode":"VALUE_1"}'
        className="relative overflow-hidden bg-cream-light py-14 sm:py-20 lg:py-24"
        aria-labelledby="about-values-heading"
      >
        <div className="ambient-gold pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
        <div className="container-lux relative">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="What we care about"
              title={<span id="about-values-heading">A kitchen built on the details.</span>}
              lead="Good food is about more than the recipe. It is how it is cooked, how it is packed and how it reaches your table."
            />
          </Reveal>
          <Stagger className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5" stagger={0.075} amount={0.1}>
            {resolvedValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <StaggerItem
                  key={value.title}
                  as="article"
                  y={14}
                  className="about-value-card group flex flex-col p-5 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_24px_-14px_rgba(7,81,61,0.8)]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span
                      className="font-display text-[2.4rem] font-semibold italic leading-none text-gold/45 transition-colors duration-300 group-hover:text-gold/80"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.65rem] font-semibold leading-[1.05] text-forest sm:text-[1.9rem] sm:leading-none">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/65 sm:mt-3">{value.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Gallery — three framed prints with captions on card stock instead of full-bleed tiles */}
      <section
        data-edit-block='{"type":"MEDIA","pageCode":"ABOUT","sectionCode":"KITCHEN_GALLERY"}'
        className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24"
        aria-labelledby="about-gallery-heading"
      >
        <div className="ambient-forest pointer-events-none absolute -right-28 top-1/3 h-96 w-96 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
        <div className="container-lux relative">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <SectionHeading
                eyebrow="From our kitchen"
                title={<span id="about-gallery-heading">A look at what leaves our pass.</span>}
                lead="A small taste of the dishes we cook every day. Menu images are representative — your order is prepared fresh in our kitchen."
              />
              <Link to="/offers" className="btn btn-outline w-full shrink-0 sm:w-auto">
                View meal deals
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-5" stagger={0.09} amount={0.1}>
            {resolvedGallery.map((image, index) => (
              <StaggerItem
                key={image.src}
                as="figure"
                y={16}
                className="about-print group rounded-[1.5rem] border border-forest/10 bg-cream-light p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_40px_-30px_rgba(7,81,61,0.5)] hover:border-gold/55 hover:shadow-[0_34px_56px_-32px_rgba(7,81,61,0.5)]"
              >
                <div className={`media-frame relative aspect-[4/3] w-full rounded-[1.15rem] ${image.frameClass || ''}`}>
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    className="absolute inset-0 h-full w-full"
                    imgClassName={`transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05] ${image.imgClassName || ''}`}
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                  <span className="print-corners" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 z-[6] rounded-full border border-white/25 bg-forest-deep/55 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-3.5">
                  <span className="font-display text-[1.55rem] font-semibold leading-none text-forest">{image.title}</span>
                  <span className="cat-accent !mt-0 !w-10" aria-hidden="true" />
                </figcaption>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="surface-forest relative overflow-hidden py-14 sm:py-20" aria-labelledby="about-visit-heading">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 -top-16 h-64 w-64 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="container-lux relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow eyebrow-light">Come and see us</span>
            <h2 id="about-visit-heading" className="mt-4 text-balance text-[2.1rem] leading-[1] text-cream-light sm:text-5xl sm:leading-[0.98]">
              Find us on Mill Street,
              <em className="block font-display italic text-gold-light">or we will come to you.</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70">
              Collect from {site.address}, or order for delivery across Driffield and the surrounding villages. Delivery starts
              from £2.00 with a £7.00 minimum order.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap sm:mt-7">
              <Link to="/menu" className="btn btn-gold btn-lg">
                Start an order
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href={site.phoneHref} className="btn btn-outline-light btn-lg">
                <Phone size={15} aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="glass-dark rounded-[1.6rem] p-5 sm:p-6">
            <span className="about-letter-stamp" aria-hidden="true">
              <em>GF</em>
              <i>Est. 2010</i>
            </span>
            <p className="flex items-start gap-3 text-sm text-cream/80">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] border border-gold/35 bg-gold/15 text-gold-light">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-display text-[1.35rem] font-semibold leading-tight text-cream-light">{site.name}</strong>
                {site.addressLines.map((line) => (
                  <span key={line} className="block text-cream/70">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-cream/15 pt-5 text-sm text-cream/75">
              {site.hours.map((h) => (
                <li key={h.label} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2">
                    <CalendarClock size={15} className="shrink-0 text-gold" aria-hidden="true" />
                    {h.days}
                  </span>
                  <span className="shrink-0 font-semibold text-cream-light">
                    {h.opens} – {h.closes}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
