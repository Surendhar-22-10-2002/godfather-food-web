import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { ItemCard } from '../menu/ItemCard';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { featuredItemIds, menuItemMap } from '../../features/menu/data/menuData';
import { selectStorefrontSection } from '../../features/storefront/storefrontSlice';

export function FeaturedDishes() {
  const sec = useSelector((s) => selectStorefrontSection(s, 'HOME', 'HOUSE_FAVOURITES'));
  const featured = featuredItemIds.map((id) => menuItemMap[id]).filter(Boolean);

  return (
    <section
      data-edit-block='{"type":"FEATURED","pageCode":"HOME","sectionCode":"HOUSE_FAVOURITES"}'
      className="featured-pass relative overflow-hidden bg-cream-light py-14 sm:py-20 lg:py-24"
      aria-labelledby="house-favourites-heading"
    >
      <div className="ambient-gold pointer-events-none absolute -right-28 top-6 h-96 w-96 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
      <div className="ambient-forest pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
      <div className="container-lux relative">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <SectionHeading
              eyebrow={sec?.eyebrow || 'House favourites'}
              title={
                sec?.title ? (
                  <span id="house-favourites-heading">{sec.title}</span>
                ) : (
                  <span id="house-favourites-heading">
                    The dishes people
                    <br className="hidden sm:inline" />{' '}
                    <em className="font-display italic text-gold-deep">come back for.</em>
                  </span>
                )
              }
              lead={sec?.description || 'A few of the plates our regulars reach for first — from the Godfather Special pizza to our clay-oven grills and Dum Biryani.'}
            />
            <Link to="/menu" className="btn btn-outline w-full shrink-0 sm:w-auto">
              See all {Object.keys(menuItemMap).length} dishes
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="pass-divider" aria-hidden="true" />

        <Stagger className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" stagger={0.07} amount={0.06}>
          {featured.map((item) => (
            <StaggerItem key={item.id} className="pass-slot h-full" y={16}>
              <ItemCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
