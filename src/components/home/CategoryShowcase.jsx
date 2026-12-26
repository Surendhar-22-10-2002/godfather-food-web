import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { TiltCard } from '../ui/TiltCard';
import { categoryMap } from '../../features/menu/data/categories';
import { menuItems } from '../../features/menu/data/menuData';
import { selectStorefrontSection } from '../../features/storefront/storefrontSlice';

const showcaseIds = ['pizzas', 'kebabs', 'burgers', 'grill', 'south-indian-curry', 'desserts'];

export function CategoryShowcase() {
  const sec = useSelector((s) => selectStorefrontSection(s, 'HOME', 'CATEGORY_SHOWCASE'));
  const showcase = showcaseIds.map((id) => categoryMap[id]).filter(Boolean);
  const counts = menuItems.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <section
      data-edit-block='{"type":"PAGE_SECTION","pageCode":"HOME","sectionCode":"CATEGORY_SHOWCASE"}'
      className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24"
      aria-labelledby="menu-categories-heading"
    >
      <div className="ambient-gold pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
      <div className="ambient-forest pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full opacity-50 blur-2xl" aria-hidden="true" />

      <div className="container-lux relative">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <SectionHeading
              eyebrow={sec?.eyebrow || 'The menu'}
              title={
                sec?.title ? (
                  <span id="menu-categories-heading">{sec.title}</span>
                ) : (
                  <span id="menu-categories-heading">
                    One kitchen,
                    <br className="hidden sm:inline" />{' '}
                    <em className="font-display italic text-gold-deep">twenty-three ways</em> to feast.
                  </span>
                )
              }
              lead={sec?.description || 'From the pizza oven and charcoal grill to curries and biryanis cooked fresh to order — explore every corner of The Godfather menu.'}
            />
            <Link to="/menu" className="btn btn-outline w-full shrink-0 sm:w-auto">
              View all 23 categories
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Stagger
          className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:auto-rows-[228px] lg:grid-cols-4"
          stagger={0.065}
          amount={0.08}
        >
          {showcase.map((category, index) => {
            const isLead = index === 0;
            const count = counts[category.id] || 0;
            return (
              <StaggerItem
                key={category.id}
                className={`h-full ${isLead ? 'sm:col-span-2 lg:row-span-2' : ''}`}
                y={16}
              >
                <TiltCard
                  as={Link}
                  to={`/menu?category=${category.id}`}
                  max={isLead ? 4 : 5.5}
                  perspective={1200}
                  className={`icon-hover group relative flex h-full flex-col rounded-[1.45rem] border border-forest/10 bg-cream-light p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_40px_-30px_rgba(7,81,61,0.55)] transition-[border-color,box-shadow] duration-500 ease-[var(--ease-lux)] hover:border-gold/55 hover:shadow-[0_38px_66px_-32px_rgba(7,81,61,0.65)] active:scale-[0.985] sm:rounded-[1.6rem] sm:p-2.5 ${
                    isLead ? '' : ''
                  }`}
                >
                  {/* Clipped flat media layer keeps the rounded crop while the content pops in Z */}
                  <div
                    className={`media-frame relative w-full shrink-0 rounded-[1.1rem] sm:rounded-[1.2rem] lg:flex-1 ${
                      isLead ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-0' : 'aspect-[16/9] lg:aspect-auto lg:min-h-0'
                    }`}
                    aria-hidden="true"
                  >
                    <SmartImage
                      src={category.image}
                      alt=""
                      className="absolute inset-0 h-full w-full"
                      imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
                      sizes={isLead ? '(min-width: 1024px) 620px, (min-width: 640px) 100vw, 100vw' : '(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw'}
                    />
                    <div className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 z-[3] rounded-full border border-white/25 bg-forest-deep/55 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                      #{category.range[0]}
                      {category.range[1] !== category.range[0] ? `–${category.range[1]}` : ''}
                    </span>
                  </div>

                  {/* Editorial footer: dimensional text block that sits above the media plane */}
                  <div className="depth-1 flex shrink-0 items-end justify-between gap-3 px-2 pb-2 pt-3 sm:px-2.5 sm:pb-2.5 sm:pt-3.5">
                    <div className="min-w-0">
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold-deep">
                        {count} {count === 1 ? 'dish' : 'dishes'}
                      </p>
                      <h3
                        className={`mt-1 font-display font-semibold leading-[0.95] text-forest ${
                          isLead ? 'text-[2.1rem] sm:text-[2.6rem] lg:text-[2.9rem]' : 'text-[1.7rem] sm:text-[1.8rem]'
                        }`}
                      >
                        {category.name}
                      </h3>
                      <span className="cat-accent" aria-hidden="true" />
                      {isLead && (
                        <p className="mt-2.5 hidden max-w-md text-sm leading-relaxed text-charcoal/65 sm:block">
                          {category.description}
                        </p>
                      )}
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white/80 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_16px_-12px_rgba(7,81,61,0.6)] transition duration-300 ease-[var(--ease-lux)] group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-charcoal">
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </div>
                  {/* Gold rim highlight blooms on hover */}
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-transparent transition duration-500 group-hover:ring-gold/30"
                    aria-hidden="true"
                  />
                </TiltCard>
              </StaggerItem>
            );
          })}

          {/* Closing tile completes the mosaic and routes to the full menu */}
          <StaggerItem className="h-full sm:col-span-2 lg:col-span-3" y={16}>
            <Link
              to="/menu"
              className="icon-hover group relative flex h-full min-h-[168px] items-center justify-between gap-5 overflow-hidden rounded-[1.45rem] border border-gold/35 bg-gradient-to-br from-forest-soft via-forest to-forest-deep p-6 text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_50px_-30px_rgba(4,57,43,0.8)] transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-lux)] hover:border-gold-light/70 hover:shadow-[0_38px_66px_-30px_rgba(4,57,43,0.9)] active:scale-[0.99] sm:col-span-2 sm:rounded-[1.6rem] sm:p-7 lg:min-h-0 lg:col-span-3"
            >
              <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
              <div className="app-promo-glow pointer-events-none absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-gold/20" aria-hidden="true" />
              <div className="pointer-events-none absolute right-10 -bottom-20 h-44 w-44 rounded-full border border-gold/10" aria-hidden="true" />
              <div className="relative min-w-0">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-light">The full menu</p>
                <h3 className="mt-2 font-display text-[1.8rem] font-semibold leading-[0.98] text-cream-light sm:text-[2.1rem]">
                  Every dish,
                  <em className="font-display italic text-gold-light"> one place.</em>
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/70">
                  Browse all {Object.keys(categoryMap).length} categories and {menuItems.length} dishes — from the pizza oven to desserts.
                </p>
              </div>
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-gold-light to-gold text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_14px_26px_-14px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-[var(--ease-lux)] group-hover:scale-105 sm:h-14 sm:w-14">
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
