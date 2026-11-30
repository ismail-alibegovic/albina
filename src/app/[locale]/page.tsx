import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/home/Hero";
import FlavourExperience from "@/components/home/FlavourExperience";
import BrandWall from "@/components/home/BrandWall";
import BrandStory from "@/components/home/BrandStory";
import ProductFamilies from "@/components/home/ProductFamilies";
import ProductExplorer from "@/components/home/ProductExplorer";
import BitterSoda from "@/components/home/BitterSoda";
import Distribution from "@/components/home/Distribution";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <FlavourExperience />
      <BrandWall />
      <BrandStory />
      <ProductFamilies />
      <ProductExplorer />
      <BitterSoda />
      <Distribution />
    </>
  );
}
