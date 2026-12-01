import HomeBenefitsBar from "@/components/home/HomeBenefitsBar";
import HomeCarousel from "@/components/home/HomeCarousel";
import CategorySection from "@/components/home/CategorySection";
import DealsSection from "@/components/home/DealsSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import SubscribtionSection from "@/components/home/SubscribtionSection";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <HomeCarousel />
      <HomeBenefitsBar />
      <CategorySection />
      <DealsSection />
      <FeaturedProducts />
      <SubscribtionSection />
    </main>
  );
}
