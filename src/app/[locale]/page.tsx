import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";
import Hero from "@/components/home/Hero";
import RangeNav from "@/components/home/RangeNav";
import CartonsChapter from "@/components/home/CartonsChapter";
import CansChapter from "@/components/home/CansChapter";
import JuniorChapter from "@/components/home/JuniorChapter";
import SodaChapter from "@/components/home/SodaChapter";
import BrandStory from "@/components/home/BrandStory";
import BusinessCta from "@/components/home/BusinessCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta({ locale: locale as Locale, href: "/" });
}

/**
 * Homepage: mixed-range hero → early range navigation → one chapter per
 * family (1 L, 330 ml, Junior, Bitter Soda) → brand note → business.
 * No section is pinned; every chapter animates within its own scroll range.
 */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <RangeNav />
      <CartonsChapter />
      <CansChapter />
      <JuniorChapter />
      <SodaChapter />
      <BrandStory />
      <BusinessCta />
    </>
  );
}
