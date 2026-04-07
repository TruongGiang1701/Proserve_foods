import About from "@/components/sections/About";
import Awards from "@/components/sections/Awards";
import CTA from "@/components/sections/CTA";
import FeaturedSupply from "@/components/sections/FeaturedSupply";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import ProductCategories from "@/components/sections/ProductCategories";
import Stats from "@/components/sections/Stats";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <ProductCategories />
      <FeaturedSupply />
      <HowItWorks />
      <Awards />
      <CTA />
    </main>
  );
}

