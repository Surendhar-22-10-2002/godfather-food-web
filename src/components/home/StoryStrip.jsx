import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Leaf, Timer } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';

const pillars = [
  {
    icon: Flame,
    title: 'Clay oven & charcoal grill',
    text: 'Tandoori and grilled dishes are charred to order with homemade marinades and served with fresh salad.',
  },
  {
    icon: Timer,
    title: 'Cooked fresh to order',
    text: 'Curries and biryanis are cooked fresh to order, alongside hand-stretched pizzas and griddled burgers.',
  },
  {
    icon: Leaf,
    title: 'Something for everyone',
    text: 'Vegetarian dishes are clearly marked with a V, and little ones have their own Kids Meals section.',
  },
];

export function StoryStrip() {
  return (
    <section
      data-edit-block='{"type":"PAGE_SECTION","pageCode":"HOME","sectionCode":"STORY_STRIP"}'
      className="story-signature relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24"
      aria-labelledby="our-kitchen-heading"
    >
      {/* Ambient light pools keep the cream canvas from reading flat */}
      <div className="ambient-gold pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
      <div className="ambient-forest pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />

      <div className="container-lux relative grid items-center gap-12 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal variant="scale" y={22} className="relative mx-auto w-full max-w-[330px] pb-6 pl-4 sm:max-w-md lg:mx-0">
          {/* Offset gold arc behind the arch adds a layered, dimensional frame */}
          <div
            className="pointer-events-none absolute left-0 top-7 hidden h-[72%] w-[74%] rounded-t-full border border-gold/45 sm:block"
            aria-hidden="true"
          />
          <div className="arch-frame media-frame relative aspect-[4/5] w-[76%] border border-gold/40 shadow-[var(--shadow-lux)]">
            <SmartImage
              src="/images/about/pizza.webp"
              alt="Freshly baked pizza on a wooden board"
              className="h-full w-full"
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 60vw, 72vw"
            />
          </div>

          {/* Floating crisp photo chip overlapping the arch corner */}
          <div className="absolute bottom-6 right-0 w-24 rounded-[1.15rem] border-[4px] border-cream-light bg-cream-light shadow-[0_24px_44px_-24px_rgba(7,81,61,0.6)] sm:bottom-9 sm:w-36">
            <div className="media-frame aspect-[4/5] w-full rounded-[0.9rem] bg-charcoal">
              <SmartImage
                src="/images/about/steak.webp"
                alt="Flame-grilled steak with rosemary"
                className="h-full w-full"
                imgClassName="origin-bottom scale-[1.9]"
                transparent
                sizes="(min-width: 640px) 144px, 96px"
              />
            </div>
          </div>

          <div className="glass-light absolute left-0 top-5 rounded-2xl px-3.5 py-2.5 sm:top-8 sm:px-4 sm:py-3">
            <p className="font-display text-2xl font-semibold leading-none text-forest sm:text-3xl">2010</p>
            <p className="mt-1 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-gold-deep sm:text-[0.6rem]">Established</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <SectionHeading
            eyebrow="Our kitchen"
            title={
              <span id="our-kitchen-heading">
                Pizza, grill and a proper
                <br className="hidden sm:inline" />{' '}
                <em className="font-display italic text-gold-deep">Indian kitchen</em> under one roof.
              </span>
            }
            lead="The Godfather Food has been part of Driffield since 2010. Our menu brings together Italian-inspired pizzas and pasta, char-grilled kebabs, stacked burgers and a full Indian kitchen — all from 25 Mill Street."
          />

          <Stagger className="mt-7 space-y-3 sm:mt-8" stagger={0.09} amount={0.2}>
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="pillar-row pillar-step" y={12}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_18px_-12px_rgba(7,81,61,0.8)]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-forest sm:text-[1.5rem]">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{pillar.text}</p>
                  </div>
                  <span className="pillar-step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Link to="/about" className="btn btn-primary mt-7 w-full sm:mt-8 sm:w-auto">
            More about The Godfather
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
