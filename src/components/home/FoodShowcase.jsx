import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { ArrowRight, Leaf, SlidersHorizontal } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import { Reveal } from '../ui/Reveal';
import { TiltCard } from '../ui/TiltCard';
import { EASE_SMOOTH } from '../ui/motionPresets';
import { menuItemMap } from '../../features/menu/data/menuData';
import { formatPrice, getVariantLabel } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';

// Four real, featured dishes with transparent food renders in /public/images.
const showcaseIds = [25, 64, 102, 175];

const badgeClass = {
  NEW: 'badge-new',
  HOUSE: 'badge-house',
  BIGGEST: 'badge-biggest',
  'WEEKEND SPECIAL': 'badge-weekend',
  'TO SHARE': 'badge-share',
};

const stageMotion = {
  initial: { opacity: 0, scale: 0.9, rotateY: -12, y: 18 },
  animate: { opacity: 1, scale: 1, rotateY: 0, y: 0, transition: { duration: 0.5, ease: EASE_SMOOTH } },
  exit: { opacity: 0, scale: 0.93, rotateY: 10, y: -12, transition: { duration: 0.24, ease: 'easeIn' } },
};

const panelMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_SMOOTH } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease: 'easeIn' } },
};

export function FoodShowcase() {
  const items = showcaseIds.map((id) => menuItemMap[id]).filter(Boolean);
  const [activeId, setActiveId] = useState(items[0]?.id);
  const openQuickView = useUIStore((s) => s.openQuickView);
  const active = items.find((item) => item.id === activeId) || items[0];

  if (!active) return null;

  return (
    <section
      id="food-showcase"
      data-edit-block='{"type":"PAGE_SECTION","pageCode":"HOME","sectionCode":"SIGNATURE_SHOWCASE"}'
      className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24"
      aria-labelledby="showcase-heading"
    >
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full border border-gold/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-0 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(200,166,107,0.18)_0%,rgba(200,166,107,0)_68%)]"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <Reveal>
          <SectionHeading
            eyebrow="Signature showcase"
            title={
              <span id="showcase-heading">
                Give your favourites
                <br className="hidden sm:inline" />{' '}
                <em className="font-display italic text-gold-deep">a closer look.</em>
              </span>
            }
            lead="Four dishes our regulars reach for first. Pick one to bring it forward, then open it to choose your size, extras and quantity."
          />
        </Reveal>

        <div className="mt-8 grid items-stretch gap-5 sm:mt-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-7 xl:gap-9">
          {/* 3D stage */}
          <Reveal variant="scale" y={20} amount={0.12}>
            <TiltCard
              max={6}
              perspective={1400}
              className="surface-forest showcase-stage relative h-full min-h-[440px] rounded-[1.8rem] border border-gold/25 shadow-[0_44px_80px_-44px_rgba(7,81,61,0.75)] sm:rounded-[2rem] lg:min-h-[560px]"
            >
              {/* Viewfinder bracket signature framing the stage */}
              <span className="vf-corner vf-tl" aria-hidden="true" />
              <span className="vf-corner vf-tr" aria-hidden="true" />
              <span className="vf-corner vf-bl" aria-hidden="true" />
              <span className="vf-corner vf-br" aria-hidden="true" />

              {/* Clipped lighting / plate layer stays flat behind the 3D content */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
                <div className="grain-overlay absolute inset-0 opacity-25" />
                <div className="showcase-glow absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
                <div className="absolute left-1/2 top-1/2 aspect-square h-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />
                <div className="absolute left-1/2 top-1/2 aspect-square h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/15" />
                <div className="showcase-plate absolute left-1/2 top-1/2 aspect-square h-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-deep/70 to-transparent" />
              </div>

              {/* Top row chips */}
              <div className="depth-1 pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-5 sm:p-8">
                <LazyAnimatePresence mode="wait" initial={false}>
                  <LazyMotionTag as="div" key={active.id} {...panelMotion} className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/40 bg-forest-deep/70 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                      #{active.id} · {active.categoryName}
                    </span>
                    {active.badges.map((badge) => (
                      <span key={badge} className={`badge ${badgeClass[badge] || 'badge-soft'}`}>
                        {badge}
                      </span>
                    ))}
                    {active.vegetarian && (
                      <span className="badge badge-veg">
                        <Leaf size={10} aria-hidden="true" />V
                      </span>
                    )}
                  </LazyMotionTag>
                </LazyAnimatePresence>
                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-cream/20 bg-cream/10 px-3 py-1.5 text-[0.56rem] font-bold uppercase tracking-[0.16em] text-cream/75 backdrop-blur-sm sm:inline-flex">
                  Freshly made to order
                </span>
              </div>

              {/* Rotating product visual (transitions only on selection) */}
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-8 pb-10 pt-16 sm:px-14 sm:pb-14 sm:pt-20">
                <div className="depth-2 relative aspect-square w-full max-w-[400px]">
                  <LazyAnimatePresence mode="wait" initial={false}>
                    <LazyMotionTag
                      as="div"
                      key={active.id}
                      {...stageMotion}
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ transformPerspective: 900 }}
                    >
                      <SmartImage
                        src={active.image}
                        alt={active.name}
                        className="h-full w-full"
                        imgClassName="showcase-cutout"
                        transparent
                        fit="contain"
                        sizes="(min-width: 1280px) 440px, (min-width: 1024px) 38vw, 360px"
                      />
                    </LazyMotionTag>
                  </LazyAnimatePresence>
                </div>
              </div>

              {/* Floating price + quick view */}
              <div className="depth-3 absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5 sm:p-8">
                <Link
                  to={`/menu?category=${active.category}`}
                  className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 rounded-full border border-cream/20 bg-forest-deep/60 px-4 py-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-cream-light backdrop-blur-md transition hover:border-gold/60 hover:text-gold-light"
                >
                  More {active.categoryName}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <LazyMotionTag
                  as="span"
                  key={active.id}
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                  className="flex items-baseline gap-1.5 rounded-full bg-gold px-5 py-3 font-display font-semibold leading-none text-charcoal shadow-[0_24px_40px_-18px_rgba(0,0,0,0.75)] ring-1 ring-gold-light/70"
                >
                  {active.variants.length > 1 && (
                    <span className="font-sans text-[0.58rem] font-extrabold uppercase tracking-[0.14em] text-charcoal/65">from</span>
                  )}
                  <span className="text-[1.75rem] sm:text-[2rem]">{formatPrice(active.price)}</span>
                </LazyMotionTag>
              </div>
            </TiltCard>
          </Reveal>

          {/* Selector + real menu details */}
          <Reveal delay={0.08} y={20} amount={0.12} className="flex h-full flex-col gap-4">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="Choose a dish to preview">
              {items.map((item) => {
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={selected}
                    className={`group flex min-h-[72px] w-full items-center gap-3.5 rounded-[1.2rem] border p-2.5 pr-4 text-left transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[var(--ease-lux)] active:scale-[0.985] sm:min-h-[84px] ${
                      selected
                        ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_22px_38px_-22px_rgba(7,81,61,0.9)]'
                        : 'border-forest/10 bg-cream-light/85 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_26px_-22px_rgba(37,37,31,0.55)] hover:border-gold/55 hover:bg-cream-light hover:shadow-[0_20px_34px_-24px_rgba(7,81,61,0.5)]'
                    }`}
                  >
                    <span
                      className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-full border sm:h-[62px] sm:w-[62px] ${
                        selected ? 'border-gold/50 bg-cream-light' : 'border-forest/10 bg-cream'
                      }`}
                    >
                      <SmartImage
                        src={item.image}
                        alt=""
                        className="h-full w-full"
                        imgClassName={`p-1 transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-[1.08] ${item.id === 175 ? 'scale-[1.35]' : ''}`}
                        transparent
                        fit="contain"
                        sizes="64px"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[0.56rem] font-bold uppercase tracking-[0.16em] ${
                          selected ? 'text-gold-light' : 'text-gold-deep'
                        }`}
                      >
                        #{item.id} · {item.categoryName}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-[1.3rem] font-semibold leading-tight">
                        {item.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block font-display text-[1.3rem] font-semibold leading-none">{formatPrice(item.price)}</span>
                      {item.variants.length > 1 && (
                        <span className={`mt-1 block text-[0.52rem] font-bold uppercase tracking-[0.12em] ${selected ? 'text-cream/55' : 'text-charcoal/40'}`}>
                          from
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="glass-light relative flex flex-1 flex-col overflow-hidden rounded-[1.6rem] p-5 sm:p-6">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(200,166,107,0.22)_0%,rgba(200,166,107,0)_70%)]"
                aria-hidden="true"
              />
              <LazyAnimatePresence mode="wait" initial={false}>
                <LazyMotionTag as="div" key={active.id} {...panelMotion} className="relative flex flex-1 flex-col" aria-live="polite">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-deep">On the pass tonight</p>
                  <h3 className="mt-1.5 font-display text-[2.05rem] font-semibold leading-[0.98] text-forest sm:text-[2.35rem]">{active.name}</h3>
                  <div className="rule-gold mt-3" aria-hidden="true" />
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{active.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {active.variants.map((variant) => (
                      <span
                        key={variant.label ?? 'single'}
                        className="inline-flex items-baseline gap-1.5 rounded-full border border-forest/12 bg-white/70 px-3 py-1.5 text-[0.7rem] font-bold text-forest"
                      >
                        {variant.label ? getVariantLabel(active, variant) : 'Standard'}
                        <span className="font-display text-[0.95rem] font-semibold text-gold-deep">{formatPrice(variant.price)}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 border-t border-forest/10 pt-4 min-[420px]:flex-row min-[420px]:items-center">
                    <button
                      type="button"
                      onClick={() => openQuickView(active.id)}
                      className="btn btn-primary btn-sm w-full min-[420px]:w-auto"
                    >
                      <SlidersHorizontal size={14} aria-hidden="true" />
                      View &amp; customise
                    </button>
                    <p className="text-[0.68rem] leading-snug text-charcoal/50">
                      Choose size, extras and quantity in the quick view.
                    </p>
                  </div>
                </LazyMotionTag>
              </LazyAnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
