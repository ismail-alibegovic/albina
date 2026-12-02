import type { Metadata, Viewport } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMeta } from "@/lib/site";
import PageHero from "@/components/layout/PageHero";
import Distribution from "@/components/home/Distribution";

/** Status bar matches the colour at the top of this page. */
export const viewport: Viewport = { themeColor: "#C9D44A" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.partners" });
  return pageMeta({ locale: locale as Locale, href: "/partners", title: t("title"), description: t("lead") });
}

export default async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.partners");
  return (
    <>
      <PageHero title={t("title")} lead={t("lead")} color="#C9D44A" products={["pear-330ml", "apple-100-1l", "junior-peach-200ml"]} />
      <Distribution />
      <section data-nav="light" className="grid gap-6 bg-ink px-[var(--gutter)] py-16 text-cream md:grid-cols-12">
        <h2 className="display text-4xl md:col-span-5 md:text-5xl">{t("forumTitle")}</h2>
        <p className="prose-albina text-lg md:col-span-6 md:col-start-7">{t("forum")}</p>
      </section>
    </>
  );
}
