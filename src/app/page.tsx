
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ValueProposition from "@/components/home/ValueProposition";
import CallToAction from "@/components/home/CallToAction";
import Hero from "@/components/home/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <ValueProposition />
      <CallToAction />
    </>
  );
}
