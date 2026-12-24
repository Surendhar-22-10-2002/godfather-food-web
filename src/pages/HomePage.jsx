import { usePageMeta } from '../hooks/usePageMeta';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Hero } from '../components/home/Hero';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { FeaturedDishes } from '../components/home/FeaturedDishes';
import { FoodShowcase } from '../components/home/FoodShowcase';
import { OffersPreview } from '../components/home/OffersPreview';
import { StoryStrip } from '../components/home/StoryStrip';
import { DeliveryStrip } from '../components/home/DeliveryStrip';
import { ReviewsPlaceholder } from '../components/home/ReviewsPlaceholder';
import { NewsletterSignup } from '../components/home/NewsletterSignup';
import { MobileHome } from '../components/home/MobileHome';

export default function HomePage() {
  usePageMeta({
    title: 'Pizzas, Kebabs, Burgers & Indian Kitchen — Driffield',
    description:
      'The Godfather Food, Driffield — hand-stretched pizzas, char-grilled kebabs, stacked burgers and a proper Indian kitchen. Browse all 213 dishes and order online for delivery or collection.',
    path: '/',
  });

  // Render only one home so phones/tablets never download the hidden desktop
  // editorial imagery and desktops never download the hidden app-shell tiles.
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (!isDesktop) {
    // Phones & tablets (< 1024px): food-app home screen
    return <MobileHome />;
  }

  // Desktop (>= 1024px): editorial restaurant website home
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedDishes />
      <FoodShowcase />
      <OffersPreview />
      <StoryStrip />
      <DeliveryStrip />
      <ReviewsPlaceholder />
      <NewsletterSignup />
    </>
  );
}
