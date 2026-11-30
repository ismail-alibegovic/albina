import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";
import Hero from "@/components/home/Hero";
import FlavourExperience from "@/components/home/FlavourExperience";
import ProductGroups from "@/components/home/ProductGroups";
import BrandStory from "@/components/home/BrandStory";
import BusinessCta from "@/components/home/BusinessCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta({ locale: locale as Locale, href: "/" });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <FlavourExperience />
      <ProductGroups />
      <BrandStory />
      <BusinessCta />
    </>
  );
}
