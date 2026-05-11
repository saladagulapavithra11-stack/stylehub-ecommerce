import { HeroSection } from "@/components/home/hero-section"
import { CategoryGrid } from "@/components/home/category-grid"
import { FeaturedProducts } from "@/components/home/featured-products"
import { PromoBanner } from "@/components/home/promo-banner"
import { FeaturesSection } from "@/components/home/features-section"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <FeaturedProducts
        title="New Arrivals"
        description="The latest additions to our collection"
        filter="new"
        limit={4}
        viewAllHref="/products?filter=new"
      />
      <CategoryGrid />
      <FeaturedProducts
        title="Best Sellers"
        description="Our most popular styles loved by customers"
        filter="featured"
        limit={4}
        viewAllHref="/products?filter=featured"
      />
      <PromoBanner />
      <FeaturedProducts
        title="On Sale"
        description="Great styles at even better prices"
        filter="sale"
        limit={4}
        viewAllHref="/products?sale=true"
      />
      <NewsletterSection />
    </>
  )
}
