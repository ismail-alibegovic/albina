import type { Metadata, Viewport } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";
import Catalog from "@/components/products/Catalog";

/** Status bar matches the colour at the top of this page. */
export const viewport: Viewport = { themeColor: "#FFF7E8" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.products" });
  return pageMeta({ locale: locale as Locale, href: "/products", title: t("title"), description: t("lead") });
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.products");
  return (
    <section data-nav="dark" className="bg-paper px-[var(--gutter)] pb-[clamp(64px,8vw,120px)] pt-[calc(104px+var(--safe-top))] md:pt-[calc(128px+var(--safe-top))]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 md:mb-7">
        <h1 className="display text-[clamp(3rem,7vw,6rem)]">{t("title")}</h1>
        <p className="max-w-xl text-base md:pb-2 md:text-lg">{t("lead")}</p>
      </div>
      <Catalog />
    </section>
  );
}
